---
title: 'Guía CI/CD — @buildertechco/ui'
sidebar_label: 'Guía CI/CD'
---

# Guía CI/CD — `@buildertechco/ui`

Arquitectura del pipeline de GitHub Actions, qué ejecuta cada job y cómo
reproducir un fallo en local. La decisión de fondo está en
[ADR-011](../adrs/ci-cd-pipeline.md).

## Workflows versionados

| Archivo                         | Disparador                                | Qué hace                                                                           |
| :------------------------------ | :---------------------------------------- | :--------------------------------------------------------------------------------- |
| `.github/workflows/ci.yml`      | PR y push a `main`/`develop`              | 5 jobs: Quality Gates, Storybook Tests, Build & Size, Visual Smoke, Security Audit |
| `.github/workflows/release.yml` | Manual (`workflow_dispatch`, solo `main`) | 8 gates previos + `pnpm publish` a GitHub Packages (sin bump automático)           |
| `.github/dependabot.yml`        | Semanal (lunes 06:00)                     | PRs de actualización npm (límite 10, prefijo `chore(deps)`)                        |

Husky + commitlint corren solo en local (`.husky/pre-commit` sobre lo staged
—formato, lint, `check:design`, `typecheck`— y `.husky/commit-msg`); la
validación local obligatoria completa y CI siguen siendo la fuente de verdad.
No hay CodeQL ni workflow de baselines en este pipeline (CodeQL/SBOM/
provenance en #20; baselines según ADR-010).

## Jobs de `ci.yml`

Permisos mínimos (`contents: read`), concurrencia por rama con cancelación
de la corrida anterior e instalación siempre con `--frozen-lockfile`.

| Job             | Pasos (en orden)                                                                                                 | Timeout |
| :-------------- | :--------------------------------------------------------------------------------------------------------------- | :------ |
| Quality Gates   | `pnpm build` → `format:check` → `quality:verify` → `test:static` → `test:coverage` (80%) → `test:consumer`       | 20 min  |
| Storybook Tests | Instala Chromium → `pnpm test:storybook` (Vitest browser)                                                        | 20 min  |
| Build & Size    | `pnpm build:analyze` → `pnpm size-limit` (budgets de `performance-budgets.md`); sube `dist/stats.html` (30 días) | 20 min  |
| Visual Smoke    | `pnpm build:storybook` → spec `iframe` en `light-laptop`/`dark-desktop`; artifact si falla                       | 20 min  |
| Security Audit  | `pnpm audit --audit-level=high`                                                                                  | 10 min  |

Notas que explican el orden:

- **`build` interno en `check:contract`**: el script construye `dist/` antes
  de validar (`pnpm run build && node …/check-component-contract.ts`), así
  que funciona suelto y dentro de `test:static`/`prepublishOnly` sin depender
  del orden del job.
- **Visual Smoke sin snapshots**: las baselines son locales (ADR-010); CI
  solo comprueba que el iframe de Storybook arranca y carga una story (sonda
  sin aserciones, ver ADR-010), no compara píxeles. El render real lo cubren
  `test:storybook` (axe + play) y la suite visual local completa.
- **Sin job agregador**: la protección de rama en GitHub Settings es la que
  convierte estos checks en obligatorios; es configuración manual, no
  versionable.

## Publicación (`release.yml`)

- Solo manual desde Actions → _Release_ → _Run workflow_.
- Permisos: `contents: read` + `packages: write` (solo este job publica).
- Ejecuta, en orden, `format:check`, `quality:verify`, `test:static`,
  `test:storybook`, smoke visual (`iframe.visual.spec.ts`), `test:consumer`,
  `build` y `size-limit` antes de `pnpm publish` contra
  `https://npm.pkg.github.com`; con `dry-run: true` valida sin publicar.
- Solo desde `main` (guard por ref); el tag `vX.Y.Z` y la GitHub Release son
  pasos humanos manuales posteriores a un publish exitoso, no del workflow.
- **No** hace bump ni commit: la versión y el CHANGELOG se resuelven en la PR
  de cada issue según `docs/gobernanza/versionado.md` y ADR-004.

## Reproducir un fallo de CI en local

Los jobs corren los mismos scripts de `package.json`; reproduce con el
comando exacto del job:

```bash
# Quality Gates
pnpm install --frozen-lockfile
pnpm build
pnpm format:check
pnpm quality:verify
pnpm test:static
pnpm test:coverage
pnpm test:consumer

# Storybook Tests
pnpm exec playwright install chromium
pnpm test:storybook

# Visual Smoke (build estático + spec iframe)
pnpm build:storybook
pnpm exec playwright test e2e/visual/iframe.visual.spec.ts \
  --project=light-laptop --project=dark-desktop

# Security Audit
pnpm audit --audit-level=high
```

> `test:static` y `prepublishOnly` ya incluyen el `build` interno, así que
> en local no necesitas construir a mano antes; el paso explícito de arriba
> replica el orden del job.

Problemas frecuentes:

| Síntoma en CI                                  | Causa habitual                                             | Acción                                                                                                         |
| :--------------------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| `check:contract` con cientos de `missing-file` | `build` falló o se ejecutó el checker suelto sin el script | Debe pasar con `pnpm check:contract` (construye `dist/`); si persiste, revisa la salida de `pnpm build` previa |
| `pnpm audit` falla con high/critical           | Transitiva vulnerable nueva                                | Override fijado en `pnpm-workspace.yaml` (nunca `latest`) + regenerar lockfile                                 |
| Storybook Tests no encuentra Chromium          | Browser no instalado o caché                               | `pnpm exec playwright install chromium` (el job lo hace con `--with-deps`)                                     |
| Visual Smoke sin reporte útil                  | El job solo sube artifact en fallo                         | Revisa `playwright-report/` del run fallido                                                                    |
