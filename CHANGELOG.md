# Changelog — @buildertechco/ui

Todos los cambios notables de este paquete se documentan aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y el proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

---

## [0.6.0] — Borrador (sin publicar)

> `0.5.9` → `0.6.0` (**minor**, según `docs/gobernanza/versionado.md`): incorpora comportamiento accesible compatible nuevo en Toast, Table y 11 widgets (issue #77, R-019/R-033).

### Corregido

- **Toast**: usa solo `role="status"` (anuncio polite implícito; sin `role="alert"` ni `aria-live` redundante). Pausa el auto-cierre al pasar el puntero o mientras el foco está dentro y reanuda con el tiempo restante, sin extender la duración.
- **Widgets de dominio**: los estados de carga de ProspectCard, ProspectingFunnel, ResearchQueue, ToQualify, TopProspects, RecentActivity, DiscoverySources, DataQuality, QualificationDistribution, NoFollowUp y ActiveOrganization usan una región `role="status"` del patrón compartido.
- **Table**: la rama loading establece `aria-busy="true"`, conserva el `caption` accesible y anuncia «Cargando datos» mediante una región polite.

### Verificación

- `pnpm format:check` ✅; `pnpm quality:verify` ✅ (990 tests unit/integration, typecheck, lint, `check:design` 0 violaciones); `pnpm test:coverage` ✅ (92.57% líneas, 85.36% ramas).
- `pnpm test:static` ✅ (contratos/build, CVD 4/4, docs 7/7, security-hardening 10/10); `pnpm test:storybook` ✅ (735 tests en 65 archivos, axe); `pnpm test:consumer` ✅ (69 exports JS + 2 CSS, Next.js 16.5.1); `pnpm build`, `pnpm build:storybook`, `pnpm build:docs` y `pnpm size-limit` ✅ (componentes 111.76/130 kB, JS total 122.59/150 kB gzip).
- `pnpm test:visual` ✅ 728/728 en 8 proyectos; no se actualizaron snapshots.
- Prueba manual con lector de pantalla: **NO EVALUABLE**; no se probó un par navegador+AT en esta sesión. Axe/DOM verifican roles y estados, no el anuncio real de voz.

---

## [0.5.9] — Borrador (sin publicar)

> `0.5.8` → `0.5.9` (**patch**, según `docs/gobernanza/versionado.md`): corrección compatible de accesibilidad de teclado en DropdownMenu y Tooltip (issue #76, R-034).

### Corregido

- **DropdownMenu — patrón APG de menú completo**: roving tabindex (un solo `menuitem` habilitado tabbable; con el menú cerrado no quedan stops residuales), navegación con `ArrowUp`/`ArrowDown` con wrap saltando deshabilitados, `Home`/`End` y type-ahead por primera letra que cicla entre coincidencias, salta deshabilitados e ignora acentos. `ArrowUp` en el trigger abre con el foco en el último item y `ArrowDown` en el primero. `Escape` y activar un `Item` cierran el menú y restauran el foco al trigger; `Tab`/`Shift+Tab` cierran el menú y continúan la navegación desde el trigger. Los `CheckboxItem`/`RadioItem` conservan el foco y el roving tras alternar su estado.
- **Tooltip — contrato de trigger focuseable**: el trigger debe ser focuseable por teclado (`<button>`, `<a href>`, un campo o `tabIndex={0}`); si no lo es (p. ej. un `span` sin tabindex, un enlace sin `href`, texto suelto o un control deshabilitado), el componente emite un aviso `console.warn` en desarrollo y el tooltip no es alcanzable con Tab. Con un trigger focuseable, el comportamiento anterior se conserva (apertura con foco tras `delayMs`, cierre con blur/`Escape`, `aria-describedby` fusionado).

### Cambiado

- **Storybook 10.6.9 → 11.0.7** (solo dependencias de desarrollo; los 7 paquetes `@storybook/*` y `storybook` fijados exactos a `11.0.7`, alineados con `eslint-plugin-storybook@11.0.7` ya vigente): se retira `globalTypes.defaultValue` de `.storybook/preview.tsx` (API eliminada en SB 11; el valor inicial del tema ya vive en `initialGlobals`) y el flag `--no-open` del script `storybook` (retirado en SB 11, que ya no abre el navegador por defecto). Se incluye el nuevo `.storybook/storybook.lock` que genera Storybook 11. Sin cambios de API pública ni de componentes.
- **Dependencia transitiva `domutils`**: override fijado a `4.1.0` en `pnpm-workspace.yaml` ante las GHSA-42h4-gpjh-8xhf y GHSA-67qx-9g9r-35qr (severidad alta) y asociadas vía Docusaurus (`renderkid`/`htmlparser2` y `cheerio`/`css-select`); `pnpm audit --audit-level=high` y el escaneo OSV vuelven a 0 vulnerabilidades.

### Verificación

- `pnpm quality:verify` ✅ (976 tests unit/integration en 71 archivos, typecheck, lint y `check:design` sin violaciones); `pnpm test:static` ✅ (build, contratos de exports/componentes, CVD, docs 7/7 y security-hardening 10/10).
- `pnpm test:storybook` ✅ (735 tests en 65 archivos, con auditoría axe por story: trigger/menu conservan nombre y estado `aria-expanded`/`aria-checked`); `pnpm build:storybook` ✅ con Storybook 11.0.7; `pnpm test:coverage` ✅ (92.4% de líneas, 84.73% de ramas; umbral 80%).
- `pnpm test:consumer` ✅ (69 exports JS + 2 CSS y Next.js 16.5.1); `pnpm size-limit` ✅ (componentes 110.86/130 kB, JS total 121.57/150 kB gzip).
- `pnpm test:visual` ✅ 728/728 en 8 proyectos con Storybook 11.0.7 (corrida completa 720 + spec de ErrorState regenerado y reverificado 8/8: SB 11 ya no inyecta acciones `on*` por `argTypesRegex`, así que la story Default de ErrorState ya no muestra los botones «Reintentar/Descartar» que la baseline local de SB 10 incluía).

---

## [0.5.8] — Borrador (sin publicar)

> `0.5.7` → `0.5.8` (**patch**, según `docs/gobernanza/versionado.md`): corrección compatible de accesibilidad en Dialog/Drawer y actualización compatible del grupo de dependencias de desarrollo.

### Corregido

- **Focus trap y modalidad en Dialog/Drawer**: lifecycle compartido, foco inicial en el primer control disponible (o en el diálogo vacío), `Tab`/`Shift+Tab` permanecen dentro; se omiten controles deshabilitados u ocultos, el exterior se marca `inert` y el foco previo se restaura al cerrar.
- **Normalización de nombres Icon**: sustituye la regex global con cuantificador por un recorrido lineal, evitando backtracking polinómico con cadenas largas de separadores.

### Cambiado

- **Dependencias de desarrollo**: Playwright y `@playwright/test` 1.65.2 → 1.66.1, Vite 8.4.1 → 8.4.4, jsdom 31.0.1 → 31.3.0, `eslint-plugin-playwright` 2.12.2 → 2.12.3, `eslint-plugin-storybook` 11.0.3 → 11.0.7, `@testing-library/user-event` 14.6.14 → 14.6.15, `@types/node` 26.6.11 → 26.6.12, glob 15.0.8 → 15.0.9 y Prettier 3.10.2 → 3.10.3. Se mantiene la línea de major aprobada para TypeScript, ESLint y Storybook.

### Eliminado

- **`@radix-ui/react-slot`**: no tenía imports en el código; `Slot` tiene implementación local.

### Verificación

- `pnpm format:check` ✅; `pnpm install --frozen-lockfile` ✅; `pnpm audit --audit-level=high --json` ✅ (0 vulnerabilidades); `pnpm audit signatures` ✅ (1.713 paquetes); `pnpm quality:verify` ✅ (960 tests unit/integration, typecheck, lint y `check:design`); `pnpm test:coverage` ✅ (91.32% líneas, 84.24% ramas); `pnpm test:static` ✅ (build, contratos, CVD 4/4, docs 7/7 y security-hardening 10/10; `check:suppressions` pasa con aviso informativo 57/58).
- `pnpm test:storybook` ✅ (735 tests); `pnpm test:consumer` ✅ (69 exports JS + 2 CSS y Next.js 16.5.1); `pnpm build:storybook` ✅; `pnpm build:docs` ✅; `pnpm size-limit` ✅ (componentes 109.56/130 kB, lib 9.49/12 kB, JS total 120.26/150 kB gzip).
- `pnpm test:visual` ✅ (728/728 en 8 proyectos con Playwright 1.66.1/Chromium 1260; sin cambios de snapshots). axe-core CLI 4.13.0: 0 violaciones en cada story abierto; Pa11y 9.1.1 WCAG2AA: sin incidencias dentro de `[role="dialog"]`. Verificación manual en Chromium: Tab/Shift+Tab contenidos y fondo exterior `inert`.

---

## [0.5.7] — Borrador (sin publicar)

> `0.5.6` → `0.5.7` (**patch**, según `docs/gobernanza/versionado.md`): correcciones de accesibilidad de la issue #74 y actualizaciones de seguridad en Node.js 26.15.1 y la cadena transitiva de `parse5`.

### Corregido

- **Enlaces deshabilitados**: `LinkButton` y la rama `<a>` de `BackButton` salen del orden de Tab (`tabIndex=-1`), exponen `aria-disabled` y cancelan la activación con Enter/click sin invocar callbacks.
- **Runtime Node.js**: se fija Node 26.15.1 en `.nvmrc` y CI para incluir el fix de seguridad [CVE-2026-143945](https://github.com/nodejs/nodejs.org/blob/main/apps/site/pages/en/blog/vulnerability/december-2026-json-parse-vulnerability.md) (26.15.0 y anteriores de la línea 26 estaban afectados); `engines.node` se mantiene en `>=26` por compatibilidad.
- **Dependencia transitiva `parse5`**: se corrige `GHSA-wp8c-jm64-5g84` en la cadena de Docusaurus/Cheerio mediante `parse5@8.1.1` y `parse5-htmlparser2-tree-adapter@8.0.0`.
- **Contraste de borde en tema claro**: `--btc-border-default` usa `warm-500` (`#66736C`), con 4.44:1 sobre `surface-200` y 3.93:1 sobre `surface-300` (≥3:1 para los límites de control); dark conserva `warm-400`.
- **Targets de acciones compactas**: remove/close de Select (chip y clear), Badge, Alert, Toast y FileUpload quedan en ≥24×24 CSS px, manteniendo el tamaño del glifo. Una prueba Playwright mide los elementos renderizados.

### Verificación

- Node.js `26.15.1` verificado con `.nvmrc`, acción de CI y runtime local. `pnpm format:check` ✅; `pnpm quality:verify` ✅ (951 tests unit/integration, typecheck, lint y `check:design`); `pnpm test:static` ✅ (docs 7/7, security-hardening 10/10); `pnpm test:coverage` ✅ (90.68% líneas, 83.49% ramas); `pnpm test:docs-contract` ✅ (7/7); `pnpm audit --audit-level=high --json` ✅ (0 vulnerabilidades); `pnpm audit signatures` ✅ (1,711 paquetes verificados).
- `pnpm test:storybook` ✅ (735 tests); `pnpm test:consumer` ✅ (69 exports JS + 2 CSS y Next.js 16.5.1); `pnpm build` ✅; `pnpm size-limit` ✅ (barrel 1.21/8 kB, componentes 110.23/130 kB, lib 7.92/12 kB, CSS 71.84/100 kB, JS 119.36/150 kB gzip).
- `pnpm test:visual` ✅ 728/728 en 8 proyectos bajo Node.js 26.15.1 (712 regresiones visuales + 16 assertions de targets/teclado); una prueba flaky de EmptyState pasó al reintento y también en corrida aislada. Sin cambios de snapshots. El test de dimensiones espera a que termine la animación de entrada de Toast antes de medir.

---

## [0.5.6] — Publicado 2026-12-16

> `0.5.5` → `0.5.6` (**patch**, según `docs/gobernanza/versionado.md`): corrección de contraste de las variantes `strong` semánticas en tema oscuro (issue #73). Publicada el 2026-12-16.

### Corregido

- **Contraste AA en variantes `strong` (tema oscuro)**: Button, Badge y LinkButton en `strong` success/warning/danger/info usaban texto blanco (`--btc-text-on-brand`) sobre los tonos 400 brillantes del tema oscuro (1.67–2.77:1). Se añade el rol `--btc-text-on-strong` (blanco en tema claro, `forest-950` en oscuro), aplicado solo a esos `strong`; los roles de estado no cambian (siguen siendo el texto de `soft`/`outline`/`quiet` en ambos temas). Ratios resultantes en oscuro: 5.86–9.71:1 por tono en reposo y ≥4.96:1 en hover/active (fondo compuesto al 90%/80% sobre `--btc-bg-app`); en claro se mantienen 5.02–7.13:1 en reposo. Contrato nuevo en `src/lib/strong-contrast.test.ts` (7 tests: pares por tema, hover compuesto, cableado de estilos y `@theme`) y ratios documentados en `docs/tokens/paleta-visual.md` (+ espejo), con el rol también inventariado en `docs/TOKENS.md` y `fundamentos/color.md` (+ espejo). De paso, el hover/active de `warning` en tema claro —que con opacidad sobre el lienzo bajaba a 4.24/3.56:1— pasa a `brightness-95/90` (≥5.45:1 en claro, ≥7.84:1 en oscuro), y las stories `DarkMode` de Badge/LinkButton rinden `strong` como la de Button.

### Verificación

- `pnpm format:check`, `pnpm quality:verify` (946 tests unit/integration, incl. el contrato nuevo; typecheck, lint y `check:design` en verde), `pnpm test:static` (contratos, build, docs y seguridad en verde), `pnpm test:storybook` (735 tests), `pnpm test:consumer` (69 exports JS + 2 CSS con Vite/Tailwind y Next.js 16.5.1 con CSP estricta), `pnpm build` y `pnpm size-limit` (barrel 1.21/8 kB, componentes 109.91/130 kB, lib 7.82/12 kB, CSS 71.8/100 kB, JS total 118.94/150 kB gzip). `pnpm test:visual` completo (712): primera pasada con 704 en verde y los 8 fallos concentrados en `button-danger-dark` en los 8 proyectos —el cambio visual deliberado—; regeneradas las baselines locales ignoradas de ese spec y re-ejecutado en verde (8/8; el fichero completo `button.visual.spec.ts`, 216/216).

---

## [0.5.5] — Borrador (sin publicar)

> `0.5.4` → `0.5.5` (**patch**, según `docs/gobernanza/versionado.md`): hardening de supply chain (issue #20, ADR-013). Sin cambios de API pública ni de componentes. Esta versión **no está publicada**; la `0.5.4` (issue #19) sigue también sin publicar en `main`, así que el próximo publish será la `0.5.5` con ambas entradas.

### Agregado

- **SAST CodeQL**: workflow `.github/workflows/codeql.yml` (setup avanzado, `github/codeql-action@v4`, `javascript-typescript`, `build-mode: none`) con config `.github/codeql/codeql-config.yml` (ignora artefactos y `e2e/`); corre en PR/push a `main`/`develop` y semanal (lunes 06:30 UTC), con permisos mínimos (`security-events: write` solo para SARIF). Requiere el conmutador default→advanced en Settings (documentado en la guía de seguridad).
- **OSV-Scanner en CI**: job `osv-scan` con el reusable workflow oficial `google/osv-scanner-action@v2.7.1` sobre `pnpm-lock.yaml`, con SARIF a Code Scanning y fallo ante vulnerabilidades conocidas.
- **SBOM CycloneDX**: el job `Security Audit` genera `sbom.cdx.json` vía `anchore/sbom-action@v0` (Syft), artifact con retención de 90 días por corrida.
- **Procedencia del paquete**: `release.yml` empaqueta el tarball (`pnpm pack`) y lo atesta con `actions/attest@v4` antes de `pnpm publish` (solo con `dry-run=false`; permisos `id-token`/`attestations: write` acotados a ese job). `npm publish --provenance` no aplica a GitHub Packages `restricted` (solo npmjs público).
- **Auditoría con evidencia**: `pnpm audit --audit-level=high --json` guarda `audit-report.json` como artifact en CI y resume high/critical en el job summary; `pnpm audit signatures` verifica las firmas de registro de los paquetes instalados.
- **Licencia declarada**: campo `"license": "Unlicense"` en `package.json`, alineado con el texto `LICENSE` raíz (verificado por `scripts/security-hardening.test.mjs`, incluido en `test:static`).
- **Consumer CSP**: `pnpm test:consumer` amplía la app Next.js de ejemplo con header CSP estricto (`default-src 'self'` …) y verifica su llegada junto al markup del DS.
- **Gobernanza**: `docs/gobernanza/security.md` (+ espejo en el portal y sidebar) con SAST/SCA/SBOM/procedencia, 2FA de publishers, política de tokens y pasos manuales en Settings; ADR-013 y sincronización de ADR-011, guías CI/CD e índice de arquitectura.

### Verificación

- `scripts/security-hardening.test.mjs` 8/8 (rojo previo 0/8 al introducirlo); YAML de `ci.yml`/`codeql.yml`/`release.yml` válido; `pnpm format:check`, `pnpm quality:verify` (939 tests), `pnpm test:static` (incl. el contrato nuevo), `pnpm test:storybook` (735), `pnpm test:consumer` (69 exports JS + 2 CSS + Next.js 16.5.1 con header CSP estricto asertado), `pnpm build`, `pnpm size-limit` sin cambios, `pnpm build:docs` (rutas nuevas generadas) y smoke visual `iframe` (2 proyectos) en verde; `pnpm test:visual` completo no reejecutado (sin cambios en `src/`).
- Escáneres validados en local con binarios oficiales: OSV-Scanner 2.7.1 sobre `pnpm-lock.yaml` (1713 paquetes, 0 hallazgos, SARIF válido), Syft 1.57.2 (SBOM CycloneDX 1.7, 1781 componentes) y `pnpm audit signatures` (1713 paquetes con firma verificada); `pnpm pack` determinista (mismo SHA-256 en pasadas repetidas) y `license=Unlicense` en el `package.json` del tarball.

---

## [0.5.4] — Borrador (sin publicar)

> `0.5.3` → `0.5.4` (**patch**, según `docs/gobernanza/versionado.md`): pipeline CI/CD completo en GitHub Actions (issue #19). Sin cambios de API pública ni de componentes. Esta versión **no está publicada**.

### Cambiado

- **Setup compartido en CI**: acción compuesta local `.github/actions/setup` (pnpm + Node 26 + caché pnpm + `--frozen-lockfile`; Chromium y `registry-url` opcionales por input), con `actions/checkout` previo en cada job (las acciones locales se resuelven desde el workspace).
- **Release manual endurecido**: `release.yml` ejecuta los 8 gates previos (`format:check` → `quality:verify` → `test:static` → `test:storybook` → smoke visual → `test:consumer` → `build` → `size-limit`), instala Chromium, configura el registry de GitHub Packages, exige la rama `main` y acepta `dry-run` para validar sin publicar. Sin bump automático.
- **Hooks locales Husky + commitlint**: `prepare` activa `pre-commit` (fast checks staged: formato, lint, `check:design`, `typecheck`; ~18 s) y `commit-msg` (Conventional Commits con tipo `security`), fijados exactos (husky 9.1.7, commitlint 21.3.0).
- **CI**: caché de navegadores Playwright por lockfile, permisos mínimos por job, artifacts JUnit (`test-results`, 30 días) y `dist` (7 días), y groups de Dependabot (development + peer).
- **Dependencias fijadas actualizadas**: `lucide-react 1.87.0 → 1.88.0` (runtime; manifiesto + catálogo) y `eslint-plugin-storybook 11.0.2 → 11.0.3` (dev), ambas exactas. `next` se mantiene como peer `>=14` validado en 16.5.1 vía `test:consumer`, sin cambio de manifiesto.
- **Sin `paths-ignore` en CI**: los cambios solo de documentación también ejecutan el pipeline (`test:static`/`test:docs-contract` validan la documentación), alineado con los gates obligatorios de `AGENTS.md`/`CLAUDE.md`.

### Agregado

- **Guía de release**: `docs/guias/release.md` (+ espejo en el portal) con el flujo manual completo (bump por issue en su PR, dispatch en `main`, publish, y tag `vX.Y.Z` + GitHub Release como pasos humanos posteriores).
- **Badges** de CI y Release en `README.md`.

### Corregido

- **Flujo de release documentado**: corregida la descripción del mecanismo (no genera releases GitHub Packages de forma automática); tag y Release quedan como pasos manuales, como en el historial `v0.5.x` (ADR-004).

### Verificación

- YAML de workflows y acción compuesta válidos; `pnpm format:check`, `pnpm test:docs-contract` (7/7), `pnpm test:static`, `pnpm quality:verify` (939 tests), `pnpm test:storybook` (735), `pnpm test:consumer` (69 exports JS + 2 CSS + Next.js 16.5.1), smoke visual (`iframe.visual.spec.ts`, 2 proyectos) y `pnpm build:docs` (ruta `/docs/guias/release` generada) — todo en verde. El upgrade de dependencias se validó además con `pnpm audit` sin vulnerabilidades, `size-limit` sin cambios de tamaño y regresión visual completa `pnpm test:visual` **712/712** contra las baselines locales.

---

## [0.5.3] — Borrador (sin publicar)

> `0.5.2` → `0.5.3` (**patch**, según `docs/gobernanza/versionado.md`): observabilidad de bundle size y budgets automáticos (issue #18). Incluye corrección de compatibilidad RSC detectada al validar con Next.js. Esta versión **no está publicada**.

### Agregado

- **Bundle analyzer**: `pnpm build:analyze` genera `dist/stats.html` (treemap de `rollup-plugin-visualizer` con gzip/brotli) desde un bundle efímero del barrel; el build normal (`pnpm build`) no se ve afectado.
- **Size budgets**: campo `size-limit` en `package.json` (barrel 8 KB gzip, componentes 130 KB, lib 12 KB, CSS 100 KB, JS total 150 KB gzip) medidos con `@size-limit/file` sobre el artefacto `dist/`; `pnpm size-limit` falla si se exceden.
- **CI**: job `build-and-size` en `.github/workflows/ci.yml` (`build:analyze` → `size-limit`) con el reporte subido como artifact `bundle-report` (retención 30 días).
- **Consumer Next.js**: `pnpm test:consumer` suma una fase real de app Next.js **16.5.1** (App Router, `transpilePackages`) con build Turbopack y smoke de dev verificando el markup renderizado.
- **Gobernanza**: `docs/gobernanza/performance-budgets.md` (+ espejo en el portal) con tabla de budgets, baseline medida el 2026-12-10, proceso de excepción y registro de cambios.

### Corregido

- **Compatibilidad RSC (Next.js)**: `Card`, `CopyButton`, `Select` y `TextField` usaban hooks/contexto sin la directiva `'use client'`, por lo que Turbopack los evaluaba como código de servidor RSC (`createContext is not a function` al prerenderizar). Quedan marcados como client components (directiva tras el bloque de comentarios inicial, mismo patrón que los otros 18 componentes interactivos del DS).

### Verificación

- `pnpm size-limit` en verde sobre la baseline (JS total 118.9 KB gzip, CSS 71.47 KB); `pnpm build:analyze` genera el treemap.
- `quality:verify` (939 tests), `test:static` (7/7), `test:coverage`, `test:consumer` (69 exports JS + 2 CSS + fase Next 16.5.1 Turbopack), `build:storybook` (0 avisos), `test:storybook` (735) y `build:docs` — todo en verde tras el grafo resultante.

---

## [0.5.2] — Borrador (sin publicar)

> `0.5.1` → `0.5.2` (**patch**, según `docs/gobernanza/versionado.md`): validación de seguridad de dependencias (issue #52). Sin cambios de API pública ni de componentes. Esta versión **no está publicada**.

### Corregido

- **Vulnerabilidades `css-what`**: override fijado a `css-what@8.1.0` en `pnpm-workspace.yaml` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y tercera asociada vía Docusaurus/webpack, solo devDependencies). `pnpm audit` queda sin vulnerabilidades conocidas; verificado con `build:docs` y `build:storybook` completos.

### Cambiado

- **Dependabot validado PR a PR** (#39-#48) aplicando las versiones estables sin reporte de vulnerabilidades: `vite 8.4.1`, `prettier 3.10.2`, `playwright/@playwright/test 1.65.2` (Chromium 1255), `@vitejs/plugin-react 6.3.1`, `@testing-library/user-event 14.6.14`, `lucide-react 1.87.0` (fijada exacta; el rango `^` resolvía 1.89.0), `tailwind-merge 3.7.3` (mayor; `extendTailwindMerge` tipado sin cambios de uso, verificado con unit + visual afectados) y `@testing-library/jest-dom 8.0.0` (mayor; exige Vitest ≥5, ya vigente). `eslint-plugin-storybook 11.0.2` (fijada exacta; el rango `^` resolvía 11.0.3) validado solo (peer `eslint>=8`; el core Storybook 11 queda fuera de alcance) y `next` sin cambio de manifiesto (peer `>=14` ya cubre 16.5.0; validado por consumer smoke).
- **Referencias de versión** actualizadas a `0.5.2` en `package.json`, `README.md` y `pnpm-workspace.yaml` (catalog/overrides).

### Verificación

- `pnpm audit` sin vulnerabilidades; `pnpm install --frozen-lockfile` consistente.
- `quality:verify` (939 tests), `test:static` (7/7 + CVD), `test:coverage` (90.67% líneas), `test:consumer` (69 exports JS + 2 CSS), `build`, `build:storybook` (0 avisos de directiva), `test:storybook` (735) y `build:docs` — todo en verde tras el grafo resultante.

---

## [0.5.1] — Borrador (sin publicar)

> `0.5.0` → `0.5.1` (**patch**, según `docs/gobernanza/versionado.md`): documentación de arquitectura (issue #17). Sin cambios de API, componentes ni dependencias. Esta versión **no está publicada**.

### Agregado

- **ADR-010** (`docs/adrs/010-visual-regression-baselines.md` + espejo en el portal): estrategia vigente de baselines — locales e ignoradas por decisión del DS Owner, regenerables con aprobación; CI solo hace smoke de render (`Visual Smoke`). Git LFS y servicios externos quedan evaluados como alternativas con criterio de revisión, sin adoptarlos.
- **ADR-011** (`docs/adrs/011-ci-cd-pipeline.md` + espejo): arquitectura real del pipeline (4 jobs de `ci.yml`, `release.yml` manual sin bump/tag, Dependabot semanal, permisos mínimos, concurrencia y cache de pnpm).

### Cambiado

- **Guías operativas nuevas**: `docs/guias/visual-regression.md` (setup, ejecución local completa, smoke de CI, actualización con aprobación, tolerancias y problemas frecuentes) y `docs/guias/ci-cd.md` (jobs, orden build→contratos, publicación manual y reproducción local de fallos), con espejos en `website/docs/guias/`.
- **Índices enlazados**: ADR-010/011 en `docs/adrs/indice.md` y su espejo del portal, fila de `Pipeline CI/CD` en `docs/arquitectura/indice.md`, entradas en `website/sidebars.ts` y corrección de la nota obsoleta «No hay CI» en `CLAUDE.md`.
- **Referencias de versión** actualizadas a `0.5.1` en `package.json` y `README.md`.

---

## [0.5.0] — Borrador (sin publicar)

> `0.4.7` → `0.5.0` (**minor**, según `docs/gobernanza/versionado.md`): limpieza de deuda técnica (issue #16). En fase `0.x` los cambios incompatibles van en `minor`. Esta versión **no está publicada**.

### Agregado

- **`Spinner`** (`@buildertechco/ui/lib/spinner` y barrel raíz): spinner único del DS con `size` (token xs–xl o píxeles), `color` y `aria-label` (sin etiqueta es decorativo). Sustituye a los SVG inline duplicados de `Button` (estado `loading`), `Select` (`SelectSpinner`) y `LoadingState` (`spinner`/`full`), que renderizan ahora el mismo componente.
- **`CopyButton` — estado de error visible**: nuevas props `errorText` (default `'¡Error al copiar!'`), `errorIcon` (default `'close'`), `errorDuration` (default 3000 ms) y `onError(error)`. Si el portapapeles rechaza la copia, el botón muestra el texto/icono de error con estilos de error durante `errorDuration` y sigue operativo para reintentar; el nombre accesible permanece fijo y `onCopy(false)` se sigue emitiendo.

### Cambiado

- **`NavLink` al 100% del contenedor y sin subrayado**: la base pasa de `inline-flex` a `flex w-full` (ocupa todo el Sidebar o su padre; quien lo necesite contenido puede pasar `className='w-auto'`) y añade `no-underline`/`hover:no-underline`, pisando el `a:hover` global de `globals.css`. El badge numérico pasa a tener alto fijo `h-btc-5` con `min-w-btc-5` y `shrink-0`: con 1 dígito es un círculo exacto (20×20) y con 2+ dígitos crece en pill sin estrujarse (antes el alto lo mandaba el leading de caption y salía ovalado).
- **`getCardBleed(padding)`** (`card/card-bleed.ts`): el sangrado de `Card.Header`/`Card.Footer`/`Card.Actions` se calcula con una función por padding en lugar del objeto `sectionBleed` hardcodeado en `card.styles.ts` (eliminado). La función devuelve las mismas clases `btc-*` literales —equivalentes a `calc(-1 * var(--btc-space-{3|4|6}))`— para que el escáner de Tailwind las genere.
- **Presupuesto de supresiones**: `prod.as any` 1 → 0 y `prod.eslint-disable` 5 → 4 (`scripts/suppressions-budget.json`).

### Corregido

- **`lib/classnames`**: eliminado el cast `as any` de `extendTailwindMerge`; los grupos nuevos se tipan con el genérico `extendTailwindMerge<BtcClassGroupId>(…)` de tailwind-merge. `pnpm typecheck` pasa con 0 `any` en producción.
- **`src/test/setup.ts`**: eliminada la supresión global de warnings de React (`act()` y `<select multiple>`). Verificado: la suite de integración pasa sin ningún warning de esa clase; si un test concreto los genera, debe acotar el silenciamiento con `vi.spyOn` en ese caso.

### Eliminado (cambio incompatible en `0.x`)

- **`DropdownMenu` — prop `modal`**: retirada de `DropdownMenuProps` (declarada y nunca consumida) y de sus stories/documentación.
- **`ErrorPage` — `action.href` / `secondaryAction.href`**: retiradas del tipo (nunca renderizadas; las acciones son `<Button>` con `onClick`).
- **Exports compuestos por nombre `@deprecated`**: `CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter`/`CardActions`, `DialogHeader`/`DialogContent`/`DialogFooter`/`DialogClose`, `DropdownMenuTrigger`/`Content`/`Item`/`CheckboxItem`/`RadioItem`/`Separator`/`Label`, `TabsList`/`TabsTab`/`TabsPanel`, `AccordionItem`/`AccordionTrigger`/`AccordionContent`, `RadioGroup` y `RadioItem`. La API recomendada es la estática (`Card.Header`, `Dialog.Footer`, `DropdownMenu.Item`, `Tabs.List`, `Accordion.Item`, `Radio.Group`, `Radio`); los nombres se conservan por compatibilidad.

---

## [0.4.7] — Borrador (sin publicar)

> `0.4.6` → `0.4.7` (**patch**, según `docs/gobernanza/versionado.md`): corrección compatible del build Docker de Storybook, sin cambios de API pública. Esta versión **no está publicada**.

### Corregido

- **Build Docker de Storybook**: instala la versión de pnpm declarada en `packageManager` para leer el lockfile generado por pnpm 12 y ejecuta el script vigente `build:storybook`.

## [0.4.6] — Borrador (sin publicar)

> `0.4.5` → `0.4.6` (**patch**, según `docs/gobernanza/versionado.md`): actualización masiva de dependencias mayores (TypeScript, Vite, Vitest, Playwright, lucide-react, ESLint, Prettier, tailwind-merge, glob) con corrección de vulnerabilidades transitivas y migración a APIs modernas. Sin cambios de API pública ni de componentes. Esta versión **no está publicada**.

### Agregado

- **Vite 8.4.0** (Rolldown): migración desde 6.4.6 con nuevo motor de bundling nativo; `vite.config.js` compatible sin cambios; `build` y `build:storybook` validados.
- **Vitest 5.0.0** (4.1.12 → 5.0.0): nuevo tipo `Assertion<R, T>` en matchers personalizados; `src/test/setup.ts` actualizado a `interface Assertion<R, T>`; proyectos `unit`, `integration` y `storybook` funcionando.
- **Playwright 1.65.1** (1.65.0 → 1.65.1): Chromium 1254 actualizado; 8 proyectos visuales (4 viewports × 2 temas) estables.
- **lucide-react 1.82.0** (0.475.0 → 1.82.0): migración a v1 con mapeo semántico completo (`IconName` 80+ iconos); todos los iconos existentes presentes en la nueva versión; `Icon` component y types sin breaking changes.
- **ESLint 9.39.5** (9.25.1 → 9.39.5) + **typescript-eslint 8.74.0** (8.28.0 → 8.74.0): flat config vigente; reglas actualizadas; `lint` y `quality:verify` pasan.
- **Prettier 3.10.1** (3.5.3 → 3.10.1): formato reproducible mantenido; `format:check` pasa.
- **tailwind-merge 2.5.4** (2.3.0 → 2.5.4): escala de utilidades `btc-*` actualizada; `clsx` helper compatible.
- **glob 14.0.6** (forzado vía override): corrige vulnerabilidad moderada **GHSA-qxr8-q827-836c** en dependencia transitiva de `@joshwooding/vite-plugin-react-docgen-typescript`.
- **Overrides de seguridad transitivos** en `pnpm-workspace.yaml`: `tinypool@2.1.2`, `serialize-javascript@7.1.3`, `uuid@11.1.1`, `minimatch@11.0.1` (también para `typescript-eslint>minimatch`), `@eslint/plugin-kit@0.3.4`.

### Cambiado

- **TypeScript 5.9.3** (mantenido): TS 7.0.2 bloqueado por `typescript-eslint` (elimina `baseUrl` y requiere `paths` relativos); se conserva `tsconfig.base.json` con `baseUrl: "."` y `paths: { "@/*": ["src/*"] }` compatibles con TS 5.x.
- **Catálogo de dependencias** (`pnpm-workspace.yaml`): versiones alineadas a las instaladas y validadas.
- **Referencias de versión** actualizadas a `0.4.6` en `README.md`, `package.json`, `CHANGELOG.md` y documentación asociada.

### Corregido

- **Vulnerabilidad moderada GHSA-qxr8-q827-836c** (`glob@13`): resuelta forzando `glob@^13.0.0: 14.0.6` y `glob>minimatch: 11.0.1` en overrides.
- **Aviso DEP0205** acotado a scripts de Storybook (`storybook`, `test:storybook`, `build:storybook`).
- **Vulnerabilidades transitivas** (CI `security-audit`): overrides en `pnpm-workspace.yaml` para `websocket-driver@0.8.3` (GHSA-v36f-rjg3-3v46 y asociadas, vía Docusaurus/`webpack-dev-server`) y `minimatch@11.0.12` (GHSA-cf2h-pxjq-68xw y GHSA-3924-r96c-gp9w, vía ESLint/`typescript-estree`); `pnpm audit` queda sin vulnerabilidades conocidas.
- **Visual tests**: puerto 6006 liberado antes de cada ejecución (`pkill -f storybook`); suite estable (712 snapshots).

### Verificación

- `format:check` ✅
- `quality:verify` (typecheck + lint + `check:design` + tests) ✅
- `test:static` (7/7 contracts + CVD) ✅
- `test:coverage` (90.43% líneas, 82.95% ramas, umbral 80%) ✅
- `build` ✅
- `build:storybook` ✅
- `build:docs` ✅
- `test:consumer` ✅
- `test:storybook` (732 tests, 64 archivos) ✅
- `test:visual` (712 snapshots, 8 proyectos) ✅

---

## [0.4.5] — Borrador (sin publicar)

> `0.4.4` → `0.4.5` (**patch**, según `docs/gobernanza/versionado.md`): limpieza de advertencias del build estático de Storybook. Sin cambios de API ni de componentes. Esta versión **no está publicada**.

### Corregido

- **`build:storybook`**: el aviso `DEP0205` de Node queda acotado también a este script (antes solo `storybook` y `test:storybook`).
- **Avisos de Vite**: se filtran únicamente `MODULE_LEVEL_DIRECTIVE` (directivas `'use client'` ignoradas, necesarias en `dist/` para Next.js App Router pero irrelevantes en Storybook, que es cliente puro) y `SOURCEMAP_ERROR`, su aviso asociado. Cualquier otro aviso sigue usando el handler por defecto. El umbral de tamaño de chunks del build estático se ajusta a 1200 kB (axe/docs superan 500 kB).
- Referencias de versión actualizadas a `0.4.5`.

---

## [0.4.4] — Borrador (sin publicar)

> `0.4.3` → `0.4.4` (**patch**, según `docs/gobernanza/versionado.md`): mejora en los widgets de dominio `NoFollowUp` y `ToQualify`. Sin cambios incompatibles de API. Esta versión **no está publicada**.

### Agregado

- **`href` en widgets de dominio**: `NoFollowUp` muestra un enlace «Ver todos» al pie cuando se proporciona `href`; `ToQualify` muestra «Ver todos (N)» cuando el número de elementos supera `limit`. Ambos renderizan un `<a>` nativo con estilos `btc-*`; la navegación y la URL las decide la aplicación consumidora. Las stories incluyen ejemplos con `href`.

### Cambiado

- Referencias de versión actualizadas a `0.4.4` en README, matriz de correspondencia y documentación de ambos widgets.
- **Verificación completa (2026-11-30)**: `format:check`, `quality:verify` (919), `test:static` (7/7 + CVD), `test:coverage` (90.43% líneas, 82.95% ramas), `build`, `build:storybook`, `build:docs`, `test:consumer`, `test:storybook` (732) y `test:visual` (712).
- Script normalizado: `build-storybook` → `build:storybook`; se actualizó el workflow de CI y la documentación vigente para usar el comando real.

---

## [0.4.3] — Borrador (sin publicar)

> `0.4.2` → `0.4.3` (**patch**, según `docs/gobernanza/versionado.md`): se incorpora CI/CD con los scripts reales del paquete y se eleva el umbral de cobertura. Sin cambios de API. Esta versión **no está publicada**.

### Agregado

- **`.github/workflows/ci.yml`**: jobs paralelos de calidad (`format:check`, `quality:verify`, `test:static`, `test:coverage`, `build`, `test:consumer`), Storybook, smoke visual en Chromium y auditoría `pnpm audit --audit-level=high`. El job visual no compara snapshots porque las baselines se ignoran por decisión del DS Owner.
- **`.github/dependabot.yml`**: actualizaciones semanales de npm.
- **`.github/workflows/release.yml`**: publicación manual a GitHub Packages; no hace bump, commit ni tag, para no saltarse `docs/gobernanza/versionado.md`.
- **Documentación de CI/CD** en la guía de contribución y en `recursos.md`; la protección de rama queda registrada como paso manual en GitHub Settings.

### Cambiado

- **Umbral de cobertura** en `vitest.config.ts`: 50% → 80% (verificado: líneas 91.11%, ramas 84.57%, funciones 93.4%, statements 89.63%).
- Referencias actualizadas a la versión `0.4.3` en README y matriz de correspondencia; `docs/README.md` ya no afirma que los workflows no existen.

---

## [0.4.2] — Borrador (sin publicar)

> `0.4.1` → `0.4.2` (**patch**, según `docs/gobernanza/versionado.md`): se documentan los hallazgos no bloqueantes de las auditorías de accesibilidad y seguridad y se mejora el tree-shaking del paquete. Sin cambios de API. Esta versión **no está publicada**.

### Agregado

- **Página de seguridad** (`website/docs/seguridad.md`) con superficie de ataque, límites de confianza, CSP, OWASP aplicable y el significado de `sideEffects`; referencia equivalente en `docs/seguridad.md` y entrada en la navegación.
- **Documentación de decisiones de accesibilidad** en `website/docs/accesibilidad.md`: Tooltip sin portal, `<select>` nativo, `Switch` con `role="switch"`, elipsis decorativo y manejo de teclado de `NavLink`. Ninguna bloquea la publicación.

### Cambiado

- **`package.json`**: `"sideEffects": ["**/*.css"]` para permitir tree-shaking del JS sin descartar los exports CSS (`globals.css`, `tokens.css`).
- **`FileUpload`**: se documenta que `accept`/`maxFiles`/`maxSizeBytes` validan solo en cliente y que el consumidor debe validar en servidor (portal y referencia). `Avatar` e `Icon` documentan sus límites de confianza.
- **Referencias actualizadas**: versión `0.4.2` en README y matriz de correspondencia; `estado-migracion.md` refleja la estructura real de la documentación migrada y el gate `check:cvd` vigente.

---

## [0.4.1] — Borrador (sin publicar)

> `0.4.0` → `0.4.1` (**patch**, según `docs/gobernanza/versionado.md`): se publica en el portal el material de referencia `v1.0.0-draft` y se añade un gate verificable de distinción de color. Sin cambios de API. Esta versión **no está publicada**.

### Agregado

- **Espejo documental legacy**: los 75 archivos de `docs/` se replican en `website/docs/legacy/` con rutas y enlaces relativos conservados, categoría propia en `website/sidebars.ts` y página de índice. `estado-migracion.md` documenta el alcance: es referencia navegable, no fuente de verdad.
- **`pnpm check:cvd`**: gate sin dependencias que simula protanopia, deuteranopia y tritanopia (Machado, severidad 0.6) y exige ΔE ≥ 8 (OKLab ×100) en los 28 pares de `--btc-viz-cat-*`. Integrado en `test:static`, con `scripts/check-cvd.test.mjs` (4 pruebas).

### Corregido

- **Estabilidad de la regresión visual**: timeout de Playwright 60 s → 120 s (los specs multi-estado capturan hasta 8 combinaciones tema/viewport × N estados; 60 s caducaba bajo carga sin que hubiera diferencias reales).
- **Navegación y tema de la regresión visual**: `e2e/support/utils.ts` pide ahora `viewMode=story` y `globals=theme:<light|dark>` en la URL de Storybook y reintenta los abortos transitorios. Antes el redirect interno interrumpía `page.goto` y el decorator `ThemeProvider` sobrescribía el `data-theme` fijado a mano, produciendo capturas `dark` con tema light. El mismo helper se usa en los specs que navegaban por su cuenta (`button`, `error-page`, `iframe`). Las baselines locales se regeneraron con el tema correcto.

### Cambiado

- **Paleta categórica**: `--btc-viz-cat-5` `#a855f7` → `#d946ef` y `--btc-viz-cat-7` `#f97316` → `#22c55e` para separar `blueprint-500`/cat-5 (protan/deutan) y `coral-500`/cat-7 (deutan/tritan). Ningún story usa estos tokens, por lo que no hay cambios de baselines visuales.
- **Documentación vigente**: `README.md` y `matriz-correspondencia.md` reflejan la versión `0.4.1` y los conteos verificados (919 tests unit/integration, 669 de stories, 712 snapshots). `DOCS_COMPLIANCE_SUMMARY.md` queda marcado como registro histórico de `v1.0.0-draft`.
- **Baselines visuales**: `e2e/visual/snapshots/` pasa a estar ignorado en `.gitignore` por decisión del DS Owner (antes solo en `.git/info/exclude`, local y no versionado). Se actualizan `CLAUDE.md`, `estado-migracion.md` y la guía de contribución para indicar que las baselines se regeneran en cada checkout.

---

## [0.4.0] — Borrador (sin publicar)

> `0.3.2` → `0.4.0` (**minor**, según `docs/gobernanza/versionado.md`): se añade el portal Docusaurus, los comandos asociados y 32 componentes nuevos, y se adopta el vocabulario canónico (`tone`/`emphasis`, `appearance`, `invalid`, `iconStart`/`iconEnd`, `placement`, `kind`) en los componentes existentes. Durante la fase `0.x` los cambios incompatibles se permiten en `minor`. Trabajo sobre la rama `feature/migrate-documentation-react-docusaurus-storybook`. Esta versión **no está publicada**.

### Agregado

- **11 componentes widgets presentacionales**: `ProspectCard`, `ProspectingFunnel`, `ResearchQueue`, `ToQualify`, `TopProspects`, `RecentActivity`, `DiscoverySources`, `DataQuality`, `QualificationDistribution`, `NoFollowUp` y `ActiveOrganization`. Reciben datos por props, sin lógica de negocio ni catálogos de dominio; cada uno con types, test, story, sub-ruta y documentación.

- **Portal Docusaurus + MDX** en `website/`: 75 páginas de introducción, fundamentos, tokens, componentes, patrones, accesibilidad, guías y referencia de API, con navegación, tema BuilderTech y demostraciones de Storybook integradas.
- **32 componentes públicos nuevos**: Heading, Paragraph, Text, Box, Container, List, Image, Avatar, Kpi, TextArea, Checkbox, Switch, Radio (con `RadioGroup`), NumberField, PasswordField, PhoneField, Slider, FileUpload, LinkButton, ButtonGroup, Tabs, Breadcrumbs, Pagination, Sidebar, Steps, Progress, Alert, StatusNetwork, Tooltip, Accordion, Drawer y DownloadButton. Cada uno con tests de comportamiento, stories, documentación individual, export en el barrel y sub-ruta en `package.json`.
- **Specs visuales** para los 32 componentes nuevos (54 specs en total) y baselines regeneradas con aprobación del DS Owner.
- **Documentación individual de los 66 componentes públicos**, `useToast`, `Icon` y `clsx`, generada desde la API real de `src/` y enlazada a sus stories.
- **Demostración integrada** en `demos-storybook.mdx` mediante el componente `StoryEmbed`.
- **Matriz de correspondencia** entre las 64 fichas de referencia `v1.0.0-draft` y la implementación React (`MATCH`/`PARTIAL`/`MISSING`/`UNDOCUMENTED`/`INTERNAL`/`DEPRECATED`), actualizada: quedan 11 fichas sin implementar, todas widgets de dominio fuera del paquete.
- **Scripts** `dev:docs`, `build:docs` y `serve:docs`.

### Eliminado

- **Archivos residuales sin seguimiento**: `src/fonts.ts` (helper de fuentes con otra API, sin imports ni sub-ruta exportada; compilaba código muerto en `dist/`), `src/icons/sprite.svg` (sprite del repo de origen; los iconos van vía `lucide-react`) y `PRODUCT.md` (esquema suelto sin referencias). La API pública no cambia: los consumidores usan `@buildertechco/ui/lib/fonts` y `Icon`.

### Cambiado

- **Correcciones de review**: imagen de ejemplo determinista en la story de `Image` (antes dependía de `picsum.photos`), `.font-btc-sans` consolidado en `globals.css`, spinners de `Button` y `Select` escalados según `size` y aviso `DEP0205` de Node acotado a los scripts de Storybook (`storybook` y `test:storybook`).
- **Presupuesto de supresiones** ajustado: `test.eslint-disable` 69→58 para reflejar el uso real; `test:static` vuelve a pasar sin avisos de presupuesto reducible.
- **Alcance documental aclarado**: `DOCS_COMPLIANCE_SUMMARY.md` se marca como registro histórico de `v1.0.0-draft` (sus scripts y artefactos no existen en este repositorio) y `website/docs/estado-migracion.md` documenta que los ajustes CVD ya están aplicados en `tokens.css` pero no son verificables aquí al no existir `check:cvd`.
- **Escala de espaciado alineada**: `classnames.ts` y `check:design` aceptan los 14 valores reales de `tokens.css` (0,1,2,3,4,5,6,7,8,10,12,16,20,24), eliminando falsos positivos en `p-btc-10`/`w-btc-10`. La excepción `no-important` se restringe a `@layer utilities`.
- **Vocabulario canónico completeado**: `placement` en Select/Dialog/Toast, `kind` en LoadingState/ErrorState, `density` en Table, `showBack` en ErrorPage, `options` en ThemeToggle. Se mantienen aliases legacy deprecados por compatibilidad.

- **pnpm 12.23.0**: versión del gestor usada en el repositorio, reflejada en `packageManager`, README y documentación.
- **Vite 6.4.6**: actualizado desde 5.4.21 y forzado en `pnpm-workspace.yaml` (Storybook 8.6 y Vitest 2 también lo aceptaban). Reinstalación limpia de `node_modules`.
- **Storybook 10.6.9 y Vitest 4.1.12**: migración desde 8.6.19 / 2.1.9. Se eliminaron `@storybook/addon-essentials`, `@storybook/blocks` y `@storybook/experimental-addon-test` (sustituido por `@storybook/addon-vitest`); Controls/Actions/Viewport/Backgrounds pasan a formar parte del core. `viewport.viewports` → `viewport.options` e `initialGlobals.viewport` fija Laptop; `vitest.workspace.ts` → `test.projects` en `vitest.config.ts`; se retiró el setup redundante de `setProjectAnnotations`. Los imports `@storybook/test` pasan a `storybook/test`.
- **Storybook**: el select de breakpoints arranca en Laptop (1024px) y se simplificó el script `storybook` (sin `lsof | xargs`, desaparece el warning `DEP0190`).
- **Tamaños XL**: añadidos `--btc-btn-padding-xl`, `--height-btc-btn-xl` y `--spacing-btc-btn-px-xl`; los componentes con talla `xl` usan ahora `px-btc-btn-px-xl` en lugar de reutilizar el padding `lg`.
- **Tolerancia visual calibrada**: `maxDiffPixelRatio` 0.001 → 0.02 y `maxDiffPixels` 0 → 2000, basado en diffs reales de antialiasing de texto (~1% de píxeles, sin cambios de layout). `threshold: 0.2` se mantiene para detectar cambios de color.
- **Norma de comilla simple**: `.prettierrc.json` fija `singleQuote` y `jsxSingleQuote`; todo el repositorio se reformateó y `format:check` lo exige.
- **Tipos compartidos**: `src/lib/types.ts` centraliza `Size2`, `Size3`, `Alignment`, `Orientation`, `Side`, `Tone`, `StatusTone`, `Emphasis`, `ActionEmphasis` y `Appearance`; los alias por componente y las uniones duplicadas se eliminaron. `IconCategory` e `IconSize` se reutilizan desde `src/lib/icon`.
- **API canónica sin aliases en `Button`**: se retiró el mapa de compatibilidad `variant` → `tone`/`emphasis` y las props `leftIcon`/`rightIcon`; stories, tests y documentación usan ahora `tone`, `emphasis`, `iconStart` e `iconEnd`. El tipo `ButtonVariant` permanece exportado solo como referencia de migración.
- **Tokens del paquete rediseñados** (`src/styles/tokens.css`): paleta primitiva canónica `--btc-color-*` (forest, coral, warm, canvas, surface, blueprint, caution, hazard; 50–950), escala de espaciado en `rem`, tipografía fluida de 10 escalas (`display`, `h1`–`h4`, `body-l`, `body`, `control`, `caption`, `overline`, `mono`), tokens de densidad y aliases legacy deprecados. El primario pasa a `coral-600` (#c24229, **5.12:1** AA con blanco; hover `coral-700` 6.61:1, pressed `coral-800` 8.95:1).
- **Utilidades `transition-btc-*`** definidas en `globals.css` vía `@utility` (`colors`, `opacity`, `transform`, `shadow`): `check:design` las exige y los componentes las usaban, pero no existían.
- **`tailwind-merge` actualizado** a la escala vigente: la configuración de `src/lib/classnames` desconocía `btc-body-l`/`btc-overline` y eliminaba tamaños de texto al combinarlos con roles de color.
- **Clases migradas a la escala vigente**: `text-btc-body-s` → `text-btc-control`, `text-btc-heading-l/m/s` → `text-btc-h2/h3/h4`, `bg-btc-muted` → roles existentes, `h-btc-control` → `h-btc-btn-md`.
- **Alturas de botón diferenciadas**: `--btc-btn-size-xs` 32 px y `--btc-btn-size-sm` 36 px (antes colapsaban en 44 px junto a `md`, sin diferenciación visible en el catálogo); `md` se mantiene 44 px AAA, `lg` 48 px, `xl` 56 px. El `sm` de `Button` pasa a texto `caption` (antes compartía `control` con `md`).
- **Presupuesto de supresiones** ampliado con motivo: `prod.eslint-disable` 4→5 (`onError` en Avatar) y `test.eslint-disable` 35→69 (aserciones estructurales de Testing Library).
- **React 19.3.1** en el entorno de desarrollo y validación (antes 18.3.1); el peer de consumo sigue admitiendo `>=18.3`. Se ajustan tipos de refs en `DropdownMenu`, helpers legacy de `next/font` y un test que dependía del prefijo de `useId`.
- **Identidad del paquete**: la documentación migrada usa `@buildertechco/ui` y las rutas `styles/globals.css` y `styles/tokens.css`, coherentes con `package.json`.
- **Documentación de referencia** normalizada con el contrato de documentación, el formato de Prettier y el estado real de tokens (`@theme static` + `@theme inline`).

### Verificación

- `format:check`, `quality:verify` (typecheck + lint + `check:design` + 899 tests), `test:static`, `test:storybook` (658 tests en 53 archivos con Storybook 10 / Vitest 4), `test:consumer` (56 sub-rutas JS + 2 CSS), `build`, `build-storybook` y `build:docs` ejecutados con resultado satisfactorio. `test:visual` regenerado y verificado: 710 pases, 2 flaky recuperados por reintento (imagen, carga no determinista); las baselines siguen sin versionarse (ver `CLAUDE.md`).

- `format:check`, `quality:verify` (typecheck + lint + `check:design` + 602 tests), `test:static`, `test:storybook` (658 tests en 53 archivos), `test:consumer` (55 sub-rutas JS + 2 CSS), `build`, `build-storybook` y `build:docs` ejecutados con resultado satisfactorio el 2026-11-27. `test:visual` regenerado íntegramente con aprobación del DS Owner (54 specs); las baselines siguen sin versionarse (ver `CLAUDE.md`).

## [0.3.2] — Borrador superado por `0.4.0` (sin publicar)

> Versión intermedia que no llegó a publicarse. Incluye la corrección incremental sobre los cambios preparados previamente para `0.3.0`, que tampoco se publicó ni etiquetó.

### Corregido

- **next/font loaders**: los tres loaders (`Inter`, `JetBrains_Mono`, `Space_Grotesk`) reciben ahora objetos literales únicos (sin spread ni referencias a constantes) para compatibilidad con Next.js 16 + Turbopack. El transformador SWC de next/font evalúa estáticamente los argumentos en build time y exige literales evaluables.
- **ThemeToggle**: comprueba la disponibilidad de `localStorage` antes de leer la preferencia guardada o persistir el tema.

### Documentación

- Se documentan como obligatorios el incremento SemVer por issue, los gates locales previos al commit y la evidencia de pruebas en la descripción de la PR.
- Nota en guía de consumo: los loaders de `next/font` deben recibir objetos literales; el requisito de `transpilePackages: ["@buildertechco/ui"]` en el consumidor queda pendiente de verificar.

## [0.3.0] — Borrador (sin publicar)

> Esta entrada consolida cambios preparados previamente para `0.2.0`, versión que no se publicó ni etiquetó. Estos cambios siguen incluidos en el borrador `0.3.2`; `0.3.0` tampoco se publicó ni etiquetó.

### Cambiado

- **Node.js mínimo**: el entorno de desarrollo y el paquete requieren Node.js 26 o posterior.
- **Tipos públicos**: `Theme` y `SeparatorVariant` también se exportan desde `@buildertechco/ui`, además de sus subpaths.

### Corregido

- **Imports ESM del build**: los imports relativos emitidos en `dist/**/*.js` ahora incluyen `.js` o apuntan al `index.js` generado para cada componente. El build falla indicando el archivo y el specifier si no encuentra el destino.
- **Resolución de tipos en NodeNext**: los imports relativos de las declaraciones `.d.ts`, incluidos los tipos expresados como `import("./modulo").Tipo`, se reescriben para resolver los archivos emitidos.

### Verificación pendiente

- Validar el consumo en una aplicación Next.js/Turbopack real; el consumer existente verifica Vite/Tailwind, no Next.js.

---

## [0.1.0] — 2026-11-10

> **Versión inicial del paquete.** No hubo publicaciones previas en GitHub Packages ni tags anteriores: esta entrada consolida el scaffold inicial (2026-11-05), los arreglos antes listados como `0.1.1` (2026-11-06) y el trabajo acumulado en `[Unreleased]`.

### Agregado

- **Scaffold inicial** del paquete `@buildertechco/ui`.
- **Tokens de diseño** (`src/styles/tokens.css`):
  - Forest (marca), Coral (acción), Blue (info), Red (error), Neutral Warm.
  - Espaciado base 4px, radios, fuentes, movimiento y z-index.
  - Roles semánticos light/dark y `color-scheme`.
- **Mapeo Tailwind v4** (`src/styles/globals.css`): `@theme inline` → utilidades `btc-*`.
- **Utilidades base**:
  - `clsx` (clsx + tailwind-merge), exportado desde `src/lib/classnames`.
  - `Icon`, wrapper semántico de Lucide.
  - Helpers `next/font` para Inter, JetBrains Mono y Space Grotesk.
- **23 componentes públicos**:
  - Base (16): Button, Card, Dialog, Select, Table, NavLink, Badge, TextField, EmptyState, LoadingState, ErrorState, ErrorPage, CopyButton, BackButton, ThemeToggle, Skeleton.
  - Primitivas (7): Toast, ToastProvider, ToastViewport, Label, Separator, Slot, DropdownMenu.
- **Validación**:
  - `check:design`: 12 reglas visuales + guardarraíl `fetch|supabase|prisma|axios`.
  - `check:contract`, `check:component-files`, `check:suppressions`.
- **Tests**:
  - Unit (Node) + integration (jsdom) con Vitest; unitarios para utilidades, integration para componentes.
  - Regresión visual Playwright: 4 viewports × 2 temas = 8 proyectos.
- **Publicación**:
  - `publishConfig.registry: https://npm.pkg.github.com/`.
  - `files: ["dist"]`; build con JS, `.d.ts` y CSS.
- **Prueba de consumo del paquete**: `pnpm test:consumer` valida con Vite/Tailwind el barrel, las subrutas JavaScript no específicas de Next y ambos exports CSS; se ejecuta en `prepublishOnly`.
- **Contrato de documentación**: `pnpm test:docs-contract` detecta scope/registry obsoletos, instrucciones de workspace inválidas y comandos inexistentes en el template de PR; forma parte de `test:static` y `prepublishOnly`.
- **Formato reproducible**: `pnpm format` aplica Prettier al repositorio y `pnpm format:check` verifica sin modificar, excluyendo salidas generadas y el lockfile.
- **Guías de publicación y consumo**: alineadas con `@buildertechco/ui`, GitHub Packages y la publicación manual; se eliminaron pasos de workspace entre repositorios.
- **Card variant `elevated-bordered`**: sombra `shadow-btc-2` + borde `border-btc-default`.
- **Card.Header**: nuevo slot `leftIcon` (altura = título + subtitle, centrado vertical) y props `onClose` / `closeAriaLabel` para botón de cerrar opcional.
- **Card.Description**: ahora usa `text-btc-caption text-btc-text-primary` (mejor contraste).
- **Card.Content**: padding vertical `py-btc-3`.
- **Card.Actions**: sin borde superior y sin `mt-btc-4` (evita duplicados cuando hay Footer).
- **Dialog stories**: apertura manual (botón trigger) en lugar de auto-open para ahorro de recursos.
- **Skeleton**: fondo `bg-btc-border-strong` (neutral-400 / neutral-700) para contraste visible (2.5:1 decorativo).
- **Separator label**: `text-btc-text-secondary` (4.61:1 AA).
- **Documentación**: `README.md`, `CHANGELOG.md`, `CLASIFICACION.md`, `CLAUDE.md`, `docs/tokens/especificacion-api.md`, `docs/tokens/paleta-visual.md`, `docs/componentes/guia.md`, stories actualizados.
- **Documentación base**: arquitectura, APIs, tokens, gobernanza, guías y ADR-001 a ADR-009.

### Cambiado

- **Exports raíz**: CSS y helpers `next/font` dejan de exportarse desde el barrel raíz. Los estilos siguen disponibles como imports CSS y los helpers de Next en `@buildertechco/ui/lib/fonts`; `next` queda como peer opcional.
- **Action tokens**: `--btc-action-primary` `coral-700`, `--btc-action-hover` `coral-800`, `--btc-action-pressed` `coral-900` (todos AA con blanco).
- **Border subtle**: `--btc-border-subtle` → `neutral-200` (light) / `forest-700` (dark) para divisores visibles.
- **Ghost text**: `--btc-action-ghost-text` → `text-primary` (17.2:1 AA).
- **Badge default**: `bg-btc-action-primary` (coral-700) en lugar de `bg-btc-brand` (coral-600).
- **CopyButton**: `aria-label` estable (no cambia al copiar); texto visible indica estado.
- **DropdownMenu**: `DropdownMenuTrigger` requiere `aria-label`; `select` oculto con `role="presentation"`.
- **EmptyState**: description `text-btc-text-primary`.
- **ErrorState**: message `text-btc-error`, retry button `variant="primary"`.
- **Label helpText**: `text-btc-text-secondary`.
- **LoadingState inline**: text `text-btc-text-primary`.
- **NavLink active**: `bg-btc-brand/10 text-btc-error` (coral-700 5.11:1); hover sin underline.
- **Select**: hidden select `role="presentation"`.
- **Quality pipeline**: `quality:verify` deja fuera `test:visual` porque requiere Storybook/Chromium.
- **ESLint 9**: migración a flat config (`eslint.config.js`).
- **Scripts**: loader `tsx` actualizado a `tsx.initialize()`.

### Corregido

- **Contraste WCAG AA resuelto en 13 componentes**: Button, Badge, Card, CopyButton, DropdownMenu, EmptyState, ErrorState, Label, LoadingState, NavLink, Select, Separator, Skeleton.
- **TypeScript**: errores de compilación resueltos en componentes:
  - `BackButton`: ref forwarding para `<button>` y `<a>` con type guards.
  - `ThemeToggle`: `Omit<ButtonHTMLAttributes, 'onChange'>`.
  - `Select`: type guard `isSelectGroup` para discriminar `SelectGroup`/`SelectOption`.
  - `Table`: `rowKey` incluye `'id'`; checkbox indeterminado con ref callback.
  - `Slot`: forwardRef polimórfico simplificado.
  - `TextField`: foco con type assertion correcta.
  - `Dialog`, `Card` y `ToastViewport`: interfaces vacías → type aliases.
  - `DropdownMenu`: children callable, null check de posición y limpieza de imports.
  - `Toast`: export explícito del componente.
  - `Label` y `Separator`: exports duplicados eliminados.
- **Storybook puerto 6006**: script `pre-storybook` mata proceso previo antes de levantar.
- **Lint typo**: `separator.tsx` `<spans>` → `<span>`.
- **Imports**: `card.stories.tsx` Icon path, `card.tsx` Slot path.
- **Tests**: copy-button (visible text), label (text-secondary), dropdown-menu (25 aria-labels).

### Decisiones arquitectónicas

- ADR-001: Paquete workspace source-only.
- ADR-002: Distribución CSS vía `@theme inline`.
- ADR-003: Librerías UI externas eliminadas.
- ADR-004: Versionado independiente `0.1.x`.
- ADR-005: Tests sin DOM (ampliado después con integración jsdom).
- ADR-006: Playwright visual regression 4×2.
- ADR-007: `check:design` multi-directorio + guardarraíl.
- ADR-008: Reorganización scaffold single-package root.
- ADR-009: Storybook 8 como catálogo vivo y validación visual.

### Conocido / pendiente

- No hay workflows de CI en `.github/workflows/` ni Changesets instalado; el release es manual.
- `test:visual` fuera de `quality:verify` (requiere Storybook/Chromium).
- Node ESM puede resolver los módulos JavaScript construidos; los imports CSS siguen requiriendo un bundler. `pnpm test:consumer` valida Vite/Tailwind, pero no una app Next.js ni el subpath `@buildertechco/ui/lib/fonts`.
- Los 3285 baselines visuales existen solo en el entorno local y no están versionados; la suite visual no puede reproducirse desde un checkout limpio.
- El estado de error visible de `CopyButton` sigue pendiente de implementación; actualmente, si copiar falla, solo emite `onCopy(false)`.

---

## [1.0.0] — objetivo Q1 2027

### Cambiado

- Congelación de API pública.
- SemVer estricto (patch/minor/major).

### Agregado

- Soporte multi-app y guías de migración por app.
- Métricas de adopción y uso.

---

## Formato de entradas

### Tipos de cambio

- `Agregado` — nueva funcionalidad.
- `Cambiado` — cambio en funcionalidad existente.
- `Eliminado` — funcionalidad removida.
- `Corregido` — bug fix.
- `Seguridad` — fix de vulnerabilidad.
- `Deprecado` — funcionalidad marcada para eliminación futura.

### Convención de versiones

- `0.x.x` — desarrollo activo; breaking changes permitidos en minor.
- `1.0.0+` — API estable; SemVer estricto.

### Referencias

Cada entrada puede referenciar issue, PR, ADR o HU. Ejemplo: `Agregado: Button component (HU-03, PR #42, ADR-003)`.
