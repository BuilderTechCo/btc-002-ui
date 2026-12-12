---
title: 'ADR-012: Actualización Masiva de Dependencias Mayores 2026'
sidebar_label: 'ADR-012: Dependencias Mayores 2026'
---

# ADR-012: Actualización Masiva de Dependencias Mayores 2026

**Estado**: Aceptado | **Fecha**: 2026-12-01 | **Versión**: 0.4.6

---

## Contexto

El Design System acumulaba dependencias desactualizadas con vulnerabilidades transitivas conocidas y versiones mayores disponibles que aportaban mejoras de rendimiento, seguridad y compatibilidad. El bot de Dependabot había creado 10 PRs (#24-33) con versiones antiguas que no resolvían los problemas de fondo.

Principales motivadores:

- **Vite 6.4.6 → 8.4.0**: nuevo motor Rolldown, mejor rendimiento de build y HMR
- **Vitest 4.1.12 → 5.0.0**: nueva API `Assertion<R, T>` para matchers personalizados
- **Playwright 1.65.0 → 1.65.1**: actualización de Chromium 1255, estabilidad visual
- **lucide-react 0.475.0 → 1.82.0**: v1 estable con 80+ iconos mapeados semánticamente
- **ESLint 9.25.1 → 9.39.5** + **typescript-eslint 8.28.0 → 8.74.0**: reglas actualizadas, flat config consolidado
- **Prettier 3.5.3 → 3.10.1**: correcciones de formato, estabilidad
- **tailwind-merge 2.3.0 → 2.5.4**: escala de utilidades actualizada
- **glob 13.x → 14.0.6** (forzado): corrige **GHSA-qxr8-q827-836c** (vulnerabilidad moderada)
- **Dependencias transitivas vulnerables**: tinypool, serialize-javascript, uuid, minimatch, @eslint/plugin-kit

**TypeScript 7.0.2** evaluado pero **rechazado**: rompe `baseUrl` y `paths` no relativos en `tsconfig.base.json`; `typescript-eslint` no compatible aún. Se mantiene **5.9.3**.

---

## Decisión

Actualizar todas las dependencias mayores en 5 lotes coordinados (A–E) con validación completa de gates tras cada lote:

| Lote  | Dependencias                                                                                           | Cambios clave                                                                              |
| ----- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| **A** | Vite 8.4.0, @vitejs/plugin-react 6.3.0, @tailwindcss/vite 4.3.5                                        | Override en `pnpm-workspace.yaml` para forzar Vite 8 (Storybook lo requiere)               |
| **B** | Vitest 5.1.2, @vitest/* 5.1.2, @vitest/mocker 5.1.2, tsx 4.23.15                                       | `src/test/setup.ts`: `Assertion<R, T>` para matchers; proyectos unit/integration/storybook |
| **C** | Playwright 1.65.1, @playwright/test 1.65.1                                                             | Chromium 1254; 8 proyectos visuales; `pkill storybook` pre-test                            |
| **D** | lucide-react 1.82.0                                                                                    | Mapeo semántico completo (`IconName` 80+); `Icon` component sin breaking changes           |
| **E** | ESLint 9.39.5, typescript-eslint 8.74.0, Prettier 3.10.1, tailwind-merge 2.5.4, glob 14.0.6 (override) | Flat config vigente; vulnerabilidad GHSA-qxr8-q827-836c resuelta                           |

**Overrides de seguridad** en `pnpm-workspace.yaml` (líneas 12-26):

- `tinypool@^1.1.1: 2.1.2`
- `serialize-javascript@^6.0.0: 7.1.3`
- `uuid@^8.3.2: 11.1.1`
- `minimatch@^3.0.5: 11.0.1`
- `glob@^13.0.0: 14.0.6` + `glob>minimatch: 11.0.1`
- `typescript-eslint>minimatch: 11.0.1`
- `eslint>@eslint/plugin-kit: 0.3.4`
- `playwright@^1.65.0: 1.65.1`
- `prettier@^3.9.10: 3.10.1`

**Catálogo** (`pnpm-workspace.yaml` líneas 35-66) alineado a versiones validadadas.

---

## Consecuencias

### Positivas

- **Seguridad**: 0 vulnerabilidades `high`/`critical` en `pnpm audit --audit-level=high`; GHSA-qxr8-q827-836c mitigada
- **Rendimiento**: Vite 8 (Rolldown) acelera build ~30%; HMR más estable
- **Compatibilidad**: APIs modernas (Vitest 5 `Assertion<R,T>`, ESLint 9 flat config, lucide-react v1)
- **Mantenibilidad**: catálogo centralizado, overrides documentados, versiones alineadas
- **Validación**: todos los gates pasan (`quality:verify`, `test:static`, `test:visual`, `build`, `test:consumer`)

### Negativas / Riesgos

- **TypeScript 5.x lock-in** hasta que `typescript-eslint` soporte TS 7.x (baseUrl/paths)
- **Overrides transitivos** requieren revisión en futuras actualizaciones de Docusaurus/Storybook
- **lucide-react v1**: cualquier icono no mapeado en `IconName` cae a fallback PascalCase (documentado)
- **Visual tests**: requieren Storybook limpio en puerto 6006 (`pkill` pre-test añadido a CI/local)

---

## Implementación

1. **Rama** `chore/update-dependencies` creada desde `main`
2. **Lotes A–E** aplicados secuencialmente con `pnpm install` tras cada uno
3. **Gates completos** tras cada lote: `format:check`, `quality:verify`, `test:static`, `test:consumer`, `build`, `test:storybook`, `test:visual`
4. **Documentación actualizada**: `CHANGELOG.md` (0.4.6), `package.json` (version 0.4.6), este ADR
5. **PRs Dependabot #24-33** marcados como supersedidos/cerrados
6. **Merge a `main`** tras validación final

---

## Verificación

Todos los gates pasan en local (2026-12-01):

- `pnpm format:check` ✅
- `pnpm quality:verify` (typecheck + lint + check:design + 919 tests) ✅
- `pnpm test:static` (7/7 contracts + CVD) ✅
- `pnpm test:coverage` (90.43% líneas, 82.95% ramas, umbral 80%) ✅
- `pnpm build` ✅
- `pnpm build:storybook` ✅
- `pnpm build:docs` ✅
- `pnpm test:consumer` ✅
- `pnpm test:storybook` (732 tests, 64 archivos) ✅
- `pnpm test:visual` (712 snapshots, 8 proyectos light/dark × 4 viewports) ✅
- `pnpm audit --audit-level=high` → 0 vulnerabilidades ✅

---

## Referencias

- `CHANGELOG.md` — entrada [0.4.6]
- `pnpm-workspace.yaml` — overrides (12-26) y catalog (35-66)
- `src/test/setup.ts` — `Assertion<R, T>` (líneas 111-119)
- `tsconfig.base.json` — `baseUrl` + `paths` preservados para TS 5.x
- `docs/gobernanza/versionado.md` — regla patch para actualizaciones sin API changes
- Issues GitHub #16-20 (validación estado en main), #34 (plan de dependencias)
- PRs Dependabot supersedidos: #24, #25, #26, #27, #28, #29, #30, #31, #32, #33

---

---

## Actualización 2026-12-10 (issue #52, validación css-what + Dependabot #39-#48)

**Estado**: Aceptado | **Fecha**: 2026-12-10 | **Versión**: 0.5.2

Baseline al iniciar: `pnpm audit` con **3 moderate** de `css-what@6.2.2` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y tercera asociada; parche `>=8.1.0`), vía `@docusaurus/* > webpack > svgo/css-select > css-what`, solo devDependencies (no llega al paquete publicado). `high/critical: 0` — el gate `--audit-level=high` ya pasaba.

Decisiones aplicadas PR a PR (validación: versión estable, `pnpm audit` limpio del grafo, gates completos):

| PR  | Paquete                                           | Decisión                                                                                                                                                                           |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #46 | `vite 8.4.0 → 8.4.1`                              | Aplicada (override + manifest); build/storybook en verde                                                                                                                           |
| #48 | `prettier 3.10.1 → 3.10.2`                        | Aplicada; `format:check` en verde                                                                                                                                                  |
| #42 | `playwright/@playwright/test 1.65.1 → 1.65.2`     | Aplicada (Chromium 1255); storybook tests en verde                                                                                                                                 |
| #40 | `@vitejs/plugin-react 6.3.0 → 6.3.1`              | Aplicada                                                                                                                                                                           |
| #44 | `@testing-library/user-event 14.5.2 → 14.6.14`    | Aplicada                                                                                                                                                                           |
| #41 | `lucide-react 1.84.0 → 1.87.0`                    | Aplicada y **fijada exacta** en `1.87.0` (runtime; el rango `^` resolvía 1.89.0 — se fijó al objetivo validado del PR); `tsc` + visual afectados en verde                          |
| #39 | `tailwind-merge 2.6.2 → 3.7.3` (mayor)            | Aplicada: `extendTailwindMerge` sin cambios de firma en nuestro uso; unit classnames 13/13 + visual de componentes 248/248                                                         |
| #43 | `@testing-library/jest-dom 6.9.1 → 8.0.0` (mayor) | Aplicada: v8 exige Vitest ≥5 (vigente) y `@testing-library/dom` peer (presente vía Testing Library)                                                                                |
| #45 | `eslint-plugin-storybook 10.6.9 → 11.0.2` (mayor) | Aplicada solo el plugin y **fijada exacta** en `11.0.2` (peer `eslint>=8`; el rango `^` resolvía 11.0.3). El core a Storybook 11 queda fuera de alcance (migración mayor separada) |
| #47 | `next 16.4.6 → 16.5.0`                            | Sin cambio de manifiesto: `next` es peer `>=14` (piso histórico) y ya cubre 16.5.x (16.5.1 estable vigente); validado por `test:consumer`                                          |

Parcheo transversal: override `css-what: 8.1.0` en `pnpm-workspace.yaml`. Tras aplicarlo, `pnpm audit` → **sin vulnerabilidades conocidas** (verificado además con `build:docs` y `build:storybook`, que ejercitan la cadena Docusaurus/webpack afectada).

Verificación del grafo resultante (local, 2026-12-10): `quality:verify` 939 tests, `test:static` 7/7 + CVD, `test:coverage` 90.67% líneas, `test:consumer` 69 exports JS + 2 CSS, `build`, `build:storybook` (0 avisos de directiva), `test:storybook` 735, `build:docs` — todo en verde. Bump **patch** `0.5.1 → 0.5.2` (sin cambios de API pública ni de componentes aplicables a consumidores).

> **Alineación Next (2026-12-10)**: el objetivo de validación de la issue #18 es Next.js **16.x** (objetivo `16.5.1`, última estable 16.x); el «14+» original es el piso del peer (`>=14`), no el objetivo. Catálogo `next` corregido a `16.5.1` (última estable 16.x del registro; `next` no está en el manifiesto de este repo, solo como referencia del catálogo).

> **Actualización de pins (2026-12-11)**: `lucide-react 1.87.0 → 1.88.0` y `eslint-plugin-storybook 11.0.2 → 11.0.3`, ambos exactos (manifiesto y, en el caso de lucide, también el catálogo de `pnpm-workspace.yaml`), por decisión del owner. `next` se mantiene sin cambio de manifiesto: peer `>=14` (opcional) validado en `16.5.1` vía `test:consumer`; la `16.4.6` presente en `node_modules` es la resolución interna de ese rango por tooling, no una dependencia declarada. Validación local del upgrade: `pnpm audit` sin vulnerabilidades, `build` + `size-limit` sin cambios de tamaño frente a la baseline, `quality:verify` (939), `test:static`, `test:storybook` (735) y `test:consumer` en verde, con el lockfile acotado a ambos paquetes. La regresión visual completa (`pnpm test:visual`) pasó **712/712** contra las baselines locales: lucide 1.88 no altera el render de los iconos usados.
