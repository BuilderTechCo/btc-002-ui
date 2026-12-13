---
title: 'Índice de Decisiones Arquitectónicas (ADRs) — @buildertechco/ui'
sidebar_label: 'Índice de Decisiones Arquitectónicas (ADRs) — @buildertechco/ui'
---

# Índice de Decisiones Arquitectónicas (ADRs) — @buildertechco/ui

> **Versión**: 0.5.1 (borrador, no publicado) | **Fecha**: 2026-12-10

---

## Índice de ADRs

| ID                                                     | Título                                         | Estado              | Fecha      |
| :----------------------------------------------------- | :--------------------------------------------- | :------------------ | :--------- |
| [ADR-001](./001-paquete-workspace-solo-fuente.md)      | Paquete workspace solo código fuente           | Aceptado            | 2026-11-01 |
| [ADR-002](./002-distribucion-css-tema-inline.md)       | Distribución CSS vía `@theme inline`           | Aceptado            | 2026-11-01 |
| [ADR-003](./003-librerias-ui-externas-eliminadas.md)   | Librerías UI externas eliminadas               | Aceptado            | 2026-11-02 |
| [ADR-004](./004-versionado-independiente.md)           | Versionado independiente `0.x`                 | Aceptado            | 2026-11-02 |
| [ADR-005](./005-pruebas-sin-dom.md)                    | Tests sin DOM (ampliado con integración jsdom) | Aceptado / ampliado | 2026-11-03 |
| [ADR-006](./006-playwright-regresion-visual.md)        | Playwright visual regression 4×2               | Aceptado            | 2026-11-03 |
| [ADR-007](./007-check-design-multiples-directorios.md) | `check:design` multi-directorio + guardarraíl  | Aceptado            | 2026-11-04 |
| [ADR-008](./008-reorganizacion-estructura-base.md)     | Reorganización scaffold single-package root    | Aceptado            | 2026-11-07 |
| [ADR-009](./009-storybook-validacion-visual.md)        | Storybook 8 + a11y + component tests           | Aceptado            | 2026-11-09 |
| [ADR-010](./visual-regression-baselines.md)            | Estrategia de baselines de regresión visual    | Aceptado            | 2026-12-10 |
| [ADR-011](./ci-cd-pipeline.md)                         | Arquitectura del pipeline CI/CD                | Aceptado            | 2026-12-10 |
| [ADR-012](./dependency-upgrades-2026.md)               | Actualización masiva de dependencias mayores   | Aceptado            | 2026-12-01 |
| [ADR-013](./supply-chain-hardening.md)                 | Hardening de supply chain (SAST/SCA/SBOM)      | Aceptado            | 2026-12-12 |

---

## Resumen de decisiones clave

### ADR-001: Paquete publicado `dist`-only

El artefacto publicado contiene solo `dist/` (JS, `.d.ts`, CSS). El repositorio incluye además tests, e2e, Storybook y scripts. No se publican configs de apps, builds de apps ni documentación de consumidores.

### ADR-002: Distribución CSS vía `@theme inline`

Tailwind v4 `@theme inline` en `globals.css` mapea variables CSS `--btc-*` → utilidades `btc-*`.

```css
@theme inline {
  --color-btc-brand: var(--btc-bg-brand);
  --shadow-btc-1: var(--btc-elevation-1);
  --spacing-btc-4: var(--btc-space-4);
}
```

El consumidor importa `@buildertechco/ui/styles/globals.css` y declara `@source` para que Tailwind detecte las clases del paquete publicado.

### ADR-003: Librerías UI externas eliminadas

Siete dependencias `@librerias-ui-externas/*` fueron reemplazadas por implementaciones nativas: Dialog, Select, DropdownMenu, Toast, Label, Separator y Slot. También se eliminó `class-variance-authority`; el estilo se compone con `clsx` + `tailwind-merge`.

### ADR-004: Versionado independiente

`1.0.0` es el objetivo de congelación de API. La publicación es manual en GitHub Packages (sin Changesets); el pipeline CI/CD vigente está en ADR-011.

### ADR-005: Tests sin DOM (ampliado)

La estrategia original usaba `renderToStaticMarkup` sin DOM. Hoy convive con tests de integración en jsdom para comportamiento (eventos, foco, teclado, ARIA) y con tests de stories en Chromium.

### ADR-006: Playwright visual regression 4×2

8 proyectos (4 viewports × 2 temas), 54 specs y 10208 snapshots locales no versionados. Un checkout limpio carece de baselines; `test:visual` queda fuera de `quality:verify`, pero es un gate obligatorio antes de cada commit según `AGENTS.md`. _Actualización 0.4.0: baselines regeneradas con aprobación del DS Owner (2026-11-27), sin diferencias de píxeles._

### ADR-007: `check:design`

Validador de 12 reglas visuales + guardarraíl anti-lógica-de-negocio. Escanea `src/` por defecto; los directorios se configuran en `package.json` (`checkDesign.scanDirs`), no por CLI.

### ADR-008: Reorganización scaffold

`packages/ui/` → raíz del repo; `src/scripts/` → `scripts/`; `tests/visual/` → `e2e/visual/`; `test/` → `src/test/`. Se añadieron `tsconfig` separados y proyectos Vitest. No hay en el historial disponible una copia del scaffold previo para demostrar equivalencia funcional o comparar exports antes/después.

### ADR-009: Storybook 8 + a11y + component tests

Storybook 10.6.9 con links, a11y, docs y addon-vitest. Vitest browser mode con Chromium/Playwright. Catálogo de 53 archivos de stories; **658 tests pasaron el 2026-11-27** (255 en 21 archivos el 2026-11-10, con el catálogo anterior). La regresión visual Playwright mantiene una deuda independiente por falta de baselines versionadas; ver ADR-006.

### ADR-010: Estrategia de baselines de regresión visual

Las baselines Playwright (10208 PNGs) se mantienen **locales e ignoradas** (decisión del DS Owner), regenerables con `pnpm test:visual --update-snapshots`; CI solo hace smoke de arranque sin aserciones (`Visual Smoke`; ver ADR-010). Versionarlas con LFS queda como criterio de revisión futuro, con aprobación explícita.

### ADR-011: Arquitectura del pipeline CI/CD

GitHub Actions con 6 jobs (`Quality Gates`, `Storybook Tests`, `Build & Size`, `Visual Smoke`, `Security Audit`, `OSV Vulnerability Scan`) en `ci.yml`, workflow `codeql.yml` (SAST semanal + PR/push), publicación manual atestada en `release.yml` y Dependabot semanal. Sin job agregador ni runners self-hosted; la protección de rama se configura en Settings.

### ADR-012: Actualización masiva de dependencias mayores 2026

Actualización coordinada de dependencias mayores (Vite 8.4.0/Rolldown, Vitest 5, Playwright 1.65.1/Chromium 1255, lucide-react 1.82.0, ESLint 9.39.5, Prettier 3.10.1) con overrides de seguridad; TypeScript 7 evaluado y rechazado (se mantiene 5.9.3).

### ADR-013: Hardening de supply chain

CodeQL avanzado (`@v4`, semanal + PR/push), OSV-Scanner reusable workflow `v2.7.1` sobre `pnpm-lock.yaml`, `pnpm audit` con artifact JSON, SBOM CycloneDX (90 días) y atestación de procedencia del tarball en `release.yml` — sin binarios de escaneo como devDependencies. `npm publish --provenance` no aplica a GitHub Packages `restricted`.
