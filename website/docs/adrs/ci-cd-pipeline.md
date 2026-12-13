---
title: 'ADR-011: Arquitectura del pipeline CI/CD'
sidebar_label: 'ADR-011: Arquitectura CI/CD'
---

# ADR-011: Arquitectura del pipeline CI/CD

**Estado**: Aceptado | **Fecha**: 2026-12-10

---

## Contexto

Los gates obligatorios (formato, tipos, lint, diseño, contratos, tests,
cobertura, consumo, auditoría) se ejecutaban solo en local: no había
enforcement en PR ni escaneo de dependencias en CI. El pipeline debía
cubrir lo que ya era obligatorio según `AGENTS.md`/`CLAUDE.md` sin bloquear el trabajo por
dependencias que no pueden correr en CI (baselines visuales locales,
ver ADR-010).

## Decisión

**GitHub Actions con cinco jobs independientes** en
`.github/workflows/ci.yml` (PRs y pushes a `main`/`develop`), publicación
manual separada en `.github/workflows/release.yml` y Dependabot semanal.

| Job              | Qué ejecuta                                                                                                                                              | Disparador |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------- |
| Quality Gates    | `build` → `format:check` → `quality:verify` → `test:static` → `test:coverage` (80%) → `test:consumer`                                                    | PR + push  |
| Storybook Tests  | `test:storybook` en Chromium (Vitest browser)                                                                                                            | PR + push  |
| Visual Smoke     | `build:storybook` + spec `iframe` en `light-laptop`/`dark-desktop` (sonda sin aserciones, sin snapshots)                                                 | PR + push  |
| Build & Size     | `build:analyze` (`dist/stats.html`) → `pnpm size-limit` (budgets de `performance-budgets.md`, issue #18)                                                 | PR + push  |
| Security Audit   | `pnpm audit --audit-level=high --json` (artifact + summary) → SBOM CycloneDX (90 días)                                                                   | PR + push  |
| OSV Scan         | Reusable workflow `google/osv-scanner-action@v2.7.1` sobre `pnpm-lock.yaml` (SARIF)                                                                      | PR + push  |
| Publish (manual) | 8 gates (`format:check` → … → `size-limit`) + `pnpm publish` a GitHub Packages (`workflow_dispatch` solo en `main`, `dry-run` opcional, sin bump/commit) | Manual     |

Principios aplicados:

- **Permisos mínimos por job**: `contents: read` declarado en cada job de CI;
  `packages: write` solo en el job de publicación de `release.yml`.
- **Concurrencia por rama** (`ci-${{ github.ref }}`, `cancel-in-progress: true`):
  una corrida nueva cancela la anterior de la misma ref.
- **Cache de pnpm** (`actions/setup-node` con `cache: pnpm`); instalación
  siempre con `--frozen-lockfile`.
- **Caché de navegadores Playwright** (`~/.cache/ms-playwright`, clave por hash
  de `pnpm-lock.yaml`) solo en los jobs que instalan Chromium; si hay hit se
  omite la descarga. Artifacts: JUnit y `dist` en Quality Gates, `stats.html`
  en Build & Size y reporte Playwright si Visual Smoke falla.
- **Setup compartido**: acción compuesta local `.github/actions/setup`
  (pnpm + Node 26 + caché pnpm; Chromium y `registry-url` opcionales por
  input). Cada job hace `actions/checkout` antes de usarla: las acciones
  locales se resuelven desde el workspace.
- **Sin `paths-ignore`**: los cambios solo de documentación también ejecutan
  CI (`test:static`/`test:docs-contract` validan la documentación).
- **`check:contract` construye `dist/` internamente** (`build` embebido en el
  script), así que es autosuficiente tanto suelto como dentro de
  `test:static`/`prepublishOnly` sin depender del orden del job.
- **Sin job agregador ni matriz de 11 jobs**: cinco jobs independientes,
  cada uno con su propio timeout (10–20 min). La protección de rama
  (checks obligatorios, aprobaciones) es configuración de GitHub Settings,
  no versionable en el repositorio.
- **Husky + commitlint en local**: `pre-commit` corre fast checks sobre lo
  staged (formato `--ignore-unknown`, lint de archivos staged, `check:design`
  y `typecheck`; ~18 s medidos frente a ~90 s de los comandos completos) y
  `commit-msg` valida Conventional Commits (incluido el tipo `security`). Son
  complemento veloz: los gates completos siguen obligatorios y CI los refuerza.

### Seguridad y dependencias

- `pnpm audit --audit-level=high` bloquea el merge ante vulnerabilidades
  high/critical; las transitivas se parchean con overrides fijados en
  `pnpm-workspace.yaml` (nunca `latest`).
- Dependabot (`/.github/dependabot.yml`): semanal, límite de 10 PRs,
  labels `dependencies`/`automated`, prefijo `chore(deps)`.
- CodeQL/SAST, OSV, SBOM y provenance se implementaron después en la
  issue de seguridad (#20) bajo [ADR-013](./supply-chain-hardening.md),
  que amplía este pipeline con el job `osv-scan` y el workflow `codeql.yml`.

## Alternativas consideradas

### Matriz de 11 jobs + job agregador `ci-gate`

- **Pros**: fallos aislados por gate y `needs` explícitos.
- **Cons**: once instalaciones de dependencias por run; más superficie de
  configuración para el mismo resultado.
- **Por qué no**: cinco jobs cubren los mismos gates con menos coste; la
  agregación la hace la protección de rama de GitHub.

### Runner propio o plataforma externa (GitLab, runners self-hosted)

- **Pros**: control del entorno (útil para baselines visuales).
- **Cons**: mantenimiento de infraestructura ajeno al alcance del DS.
- **Por qué no**: GitHub-hosted basta para los gates actuales; si se
  versionan baselines (ADR-010), se reevalúa entonces.

### Husky + commitlint como primer enforcement

- **Pros**: feedback pre-commit inmediato.
- **Cons**: no sustituye la validación en PR ni el historial de CI.
- **Por qué no**: se priorizó el enforcement en servidor; los hooks locales
  se implementaron después como complemento (2026-12-11, issue #19),
  nunca como único enforcement.

## Consecuencias

### Positivas

- Todo PR ejecuta los gates obligatorios sin depender de la memoria del autor.
- Historial de CI biseccionable; onboarding: los checks visibles definen qué correr.
- Seguridad de dependencias bloqueante (`audit --audit-level=high`).

### Negativas

- La regresión visual completa no corre en CI (ADR-010): CI solo hace smoke.
- Sin job agregador: un job caído obliga a leer los cuatro estados (mitigado
  por la protección de rama en Settings).

### Riesgos

- **Checks no obligatorios si no se configuran en Settings**: la protección
  de rama es manual; hasta aplicarla, un merge puede saltarse un job rojo.
- **Deriva local/CI**: mitigada ejecutando los mismos scripts de
  `package.json` en ambos entornos.

## Referencias

- `.github/workflows/ci.yml`, `.github/workflows/release.yml`
- `.github/dependabot.yml`
- `guias/ci-cd.md`
- `adrs/versionado-independiente.md` (ADR-004), `adrs/visual-regression-baselines.md` (ADR-010)
- Issue #19 (CI/CD) e issue #20 (seguridad: CodeQL, SBOM, provenance)
