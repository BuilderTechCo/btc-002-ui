---
title: 'Brechas Catálogo UI — ds-btc v1.0.0-draft → btc-002-ui v0.3.2'
sidebar_label: 'Brechas Catálogo UI — ds-btc v1.0.0-draft → btc-002-ui v0.3.2'
---

# Brechas Catálogo UI — ds-btc v1.0.0-draft → btc-002-ui v0.3.2

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->
> **Propósito:** Identificar diferencias entre la documentación refinada (ds-btc) y el código actual del paquete (btc-002-ui v0.3.2) para planificar la migración a v1.0.0.

---

## Resumen Ejecutivo

| Dimensión                    | ds-btc (doc)                                                                                              | btc-002-ui v0.3.2 (code)                                                                                                              | Brecha                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Componentes documentados** | 64                                                                                                        | 23 exportados                                                                                                                         | +41 componentes                              |
| **Tokens CSS**               | 8 familias primitivas + semánticos                                                                        | 8 familias + roles light/dark + aliases legacy (migrados a `src/styles/tokens.css`)                                                   | Alineada                                     |
| **Globals CSS**              | `@theme static` + `@theme inline`                                                                         | `@theme static` + `@theme inline` (migrado)                                                                                           | Sin brecha                                   |
| **Quality Gates**            | 18 scripts (`verify`)                                                                                     | `format`, `quality:verify`, `test:static`, `test:storybook`, `test:visual`, `test:consumer`, `build`, `build:storybook`, `build:docs` | 14 scripts del repo de origen no aplicables  |
| **Testing Visual**           | Playwright 8 projects + Storybook Vitest                                                                  | Playwright 8 proyectos + 255 tests de stories en Chromium                                                                             | Snapshots no versionados (deuda documentada) |
| **API Contracts**            | Vocabulario canónico (tone+emphasis, raised, density, iconStart/End, appearance, placement, dismissLabel) | API legacy (variant, elevated, size, leftIcon/rightIcon, closeAriaLabel, variant, align)                                              | 13 breaking changes                          |

> **Actualización 2026-11-27:** las secciones 2, 4 y 5 describen el estado **anterior** a la migración. `tokens.css` y `globals.css` ya están migrados; Storybook conserva 21 stories con 255 tests en Chromium y Playwright tiene 8 proyectos de regresión visual. Los 14 scripts del repositorio de origen no se copiaron porque sus artefactos (`index.html`, `sprite.svg`, gates de contraste) no existen aquí; ver [`website/docs/estado-migracion.md`](../estado-migracion.md).

---

## 1. Brecha de Componentes (41 faltantes)

### 11 Nuevos para v1.0.0 (documentados, sin código)

| Componente     | Categoría  | Prioridad | Complejidad |
| -------------- | ---------- | --------- | ----------- |
| Icon           | Primitiva  | Alta      | Baja        |
| Box            | Contenido  | Alta      | Baja        |
| Radio          | Formulario | Alta      | Media       |
| DownloadButton | Acción     | Media     | Media       |
| FileUpload     | Formulario | Alta      | Alta        |
| NumberField    | Formulario | Alta      | Media       |
| PasswordField  | Formulario | Alta      | Media       |
| Slider         | Formulario | Media     | Media       |
| Steps          | Navegación | Media     | Media       |
| PhoneField     | Formulario | Alta      | Alta        |
| Drawer         | Navegación | Alta      | Alta        |

### 30 Componentes Documentados vs 23 en Repo (7 ya existen pero sin doc completa)

Componentes en docs que **sí existen en repo 0.3.2** pero requieren actualización a API v1.0.0:

- ThemeToggle → ThemeToggle (menu button APG)
- Button → Button (variant→tone+emphasis, elevated→raised, size→density, leftIcon/rightIcon→iconStart/iconEnd)
- ButtonGroup → ButtonGroup
- TextField → TextField (variant→appearance, error→invalid)
- Select → Select
- TextArea → TextArea
- Checkbox → Checkbox
- Switch → Switch
- Badge → Badge
- Card → Card
- Table → Table
- DropdownMenu → DropdownMenu (align→placement)
- Tabs → Tabs
- Dialog → Dialog (align→placement)
- Tooltip → Tooltip
- Avatar → Avatar
- Accordion → Accordion

Componentes en docs que **NO existen en repo** (requieren implementación completa):

- CopyButton, LinkButton, Label, NavLink, BackButton, Breadcrumbs, Pagination, Sidebar
- ErrorPage, ErrorState, LoadingState, Skeleton, Progress, Alert, Toast, StatusNetwork
- Image, List, Separator, Heading, Paragraph, Text
- Container, KPI, Prospecting Funnel, Research Queue, To Qualify, Top Prospects, Recent Activity, Discovery Sources, Data Quality, Qualification Distribution, No Follow-up, Active Organization
- ProspectCard

---

## 2. Brecha de Tokens (Arquitectura)

### ds-btc v1.0.0 (tokens.css + globals.css @theme static)

**5 Familias Primitivas (50-950):**

- Forest (brand/dark), Coral (action), Warm (neutral light), Canvas (pure white), Surface (elevated layers)
- Blueprint (info), Caution (warning), Hazard (error)

**Semánticos Light/Dark (roles):**

- Background: `--btc-bg-app`, `--btc-bg-surface`, `--btc-bg-raised`, `--btc-bg-brand`, `--btc-nav-active-bg`
- Text: `--btc-text-primary/secondary/muted/brand/on-brand`
- Border: `--btc-border-subtle/default/strong/focus/brand`
- Action: `--btc-action-primary/hover/pressed`, outline/ghost variants
- Status: success/warning/error/info + bg variants
- Fluid Typography: `--btc-text-h1-size`...`--btc-text-h6-size` (clamp), `--btc-text-body-1/2`, `--btc-text-caption`, `--btc-text-overline`
- Density: `--btc-density-compact/normal/comfortable` (padding multipliers)
- Elevation: `--btc-shadow-1/2/3`, `--btc-elevation-1/2/3`
- Z-index: `--z-btc-dropdown`...`--z-btc-tooltip`
- Motion: `--btc-duration-instant/fast/base/slow`, `--btc-ease-standard/emphasized/decelerate`

### btc-002-ui v0.3.2 (tokens.css simplificado)

- 3 familias: primary, neutral, semantic (sin Canvas/Surface split)
- Sin fluid typography (valores fijos)
- Sin density tokens
- Semánticos básicos únicamente
- Sin elevation/z-index/motion sistemáticos

**Acción requerida:** Reemplazar `tokens.css` y `globals.css` completos en migración.

---

## 3. Brecha de API (13 Breaking Changes)

| Componente   | v0.3.2 (legacy)        | v1.0.0 (canónico)         | Impacto   |
| ------------ | ---------------------- | ------------------------- | --------- |
| Button       | `variant`              | `tone` + `emphasis`       | **Alto**  |
| Button       | `elevated`             | `emphasis="raised"`       | **Alto**  |
| Button       | `size`                 | `density`                 | **Alto**  |
| Button       | `leftIcon`/`rightIcon` | `iconStart`/`iconEnd`     | **Medio** |
| Button       | `closeAriaLabel`       | `dismissLabel`            | **Bajo**  |
| TextField    | `variant`              | `appearance`              | **Alto**  |
| TextField    | `error`                | `invalid`                 | **Alto**  |
| Dialog       | `align`                | `placement`               | **Medio** |
| DropdownMenu | `align`                | `placement`               | **Medio** |
| ThemeToggle  | Button toggle          | Menu button (APG)         | **Alto**  |
| Table        | `size`                 | `density`                 | **Medio** |
| Card         | `elevated`             | `emphasis="raised"`       | **Medio** |
| Todos        | `className` suelto     | `className` + `btc-*` BEM | **Bajo**  |

**Regla de migración:** Mantener compatibilidad temporal via `btc-compat` layer o wrappers, pero documentar como deprecated.

---

## 4. Brecha de Quality Gates

### ds-btc (18 scripts en `verify`)

```bash
pnpm run test:static
# check:contrast + check:cvd + check:tokens + lint + lint:api +
# test:api-vocab + test:caption-gate + test:api-table-legacy +
# test:figures-gate + test:state-props + test:demo-label-legacy +
# test:variant-matrix + test:markup-gate + test:content-gate +
# test:variant-gate + test-contrast-gate + validate:ds
```

### btc-002-ui v0.3.2 (4 scripts)

```json
"scripts": {
  "check:design": "...",
  "check:contract": "...",
  "test:visual": "...",
  "test:storybook": "..."
}
```

**Gates faltantes en btc-002-ui:**

1. `check:contrast` — WCAG AA automated
2. `check:cvd` — Color vision deficiency simulation
3. `check:tokens` — Token reference validity
4. `lint:api` — Vocabulario canónico (tone/emphasis/raised/density/iconStart/iconEnd/placement/dismissLabel/appearance/invalid)
5. `test:api-vocab` — Gate estricto de vocabulario
6. `test:caption-gate` — Tablas con `<caption>`
7. `test:api-table-legacy` — Detecta API legacy en tablas
8. `test:figures-gate` — Figuras con datos reales
9. `test:state-props` — Props de estado estandarizadas
10. `test:demo-label-legacy` — Demo labels legacy
11. `test:variant-matrix` — Cobertura variantes vs demos
12. `test:markup-gate` — HTML semántico válido
13. `test:content-gate` — Contenido requerido en fichas
14. `test:variant-gate` — Variantes declaradas = implementadas
15. `test-contrast-gate` — Contraste en demos
16. `validate:ds` — Validación cruzada tokens/globals/index

**Acción requerida:** Copiar carpeta `scripts/` completa a `btc-002-ui` y ajustar paths.

---

## 5. Brecha de Testing Visual

### ds-btc (Planificado)

- Playwright 8 projects (chromium/firefox/webkit × light/dark × desktop/mobile)
- Storybook + Vitest browser mode (component tests)
- Visual regression: pixel-perfect vs `index.html` demos

### btc-002-ui v0.3.2

- **Ninguno**

**Acción requerida:** Configurar Playwright + Storybook + Vitest en `btc-002-ui` antes de merge v1.0.0.

---

## 6. Brecha de Documentación

| Archivo                     | ds-btc                     | btc-002-ui                                        | Acción             |
| --------------------------- | -------------------------- | ------------------------------------------------- | ------------------ |
| `DESIGN.md`                 | 25KB canónico              | 40KB API spec (diferente)                         | Unificar           |
| `TOKENS.md`                 | 680 líneas generado        | `paleta-visual.md` + `dimensiones-disposicion.md` | Migrar ds-btc      |
| `MIGRACION-REPO.md`         | 17KB tabla breaking        | No existe                                         | Usar ds-btc        |
| `COBERTURA-v1.0.0.md`       | 64 fichas matriz           | No existe                                         | Migrar             |
| `COBERTURA-VARIANTES.md`    | 94 variantes + demo        | No existe                                         | Migrar             |
| `component-guidelines.md`   | 22KB estructura 6 archivos | No existe                                         | Migrar             |
| `inventario-componentes.md` | 64 componentes             | No existe                                         | Migrar             |
| `brechas-catalogo-ui.md`    | Este archivo               | No existe                                         | Migrar             |
| `ALTURAS-v1.0.0.md`         | Existe                     | No existe                                         | Migrar             |
| `SUPUESTOS-DOMINIO.md`      | Existe                     | No existe                                         | Migrar             |
| `docs/componentes/*.md`     | 64 specs                   | Parciales/legacy                                  | Migrar 64 archivos |

---

## Plan de Migración (Fase 7 → 8)

### Fase 7: Completar Documentación ds-btc ✅

- [x] 64 fichas en `index.html` (11 añadidas)
- [x] `COBERTURA-v1.0.0.md` actualizada (64)
- [x] 64 specs en `docs/componentes/`
- [x] `inventario-componentes.md`
- [x] `brechas-catalogo-ui.md` (este archivo)
- [x] `ALTURAS-v1.0.0.md` y `SUPUESTOS-DOMINIO.md` verificados
- [ ] `pnpm run test:static` pasa en ds-btc

### Fase 8: Migrar a btc-002-ui

1. **Backup** rama `v0.3.2` → `v0.3.2-backup`
2. **Copiar assets core**: `tokens.css`, `globals.css`, `package.json` (scripts + deps)
3. **Copiar docs completo**: `docs/` → `btc-002-ui/docs/`
4. **Implementar 11 nuevos componentes** en `src/components/`
5. **Refactor 23 existentes** a API v1.0.0 (breaking changes)
6. **Añadir 30 componentes faltantes** (priorizar: Formulario > Navegación > Feedback > Widget)
7. **Configurar testing**: Playwright + Storybook + Vitest
8. **Ejecutar `pnpm run test:static`** en btc-0.0.2-ui
9. **Release v1.0.0**

---

## Criterios de Listo (Definition of Done) v1.0.0

- [ ] `pnpm run test:static` ✅ en btc-002-ui (0 errores, 0 warnings)
- [ ] 64 componentes exportados en `package.json`
- [ ] Visual regression: 0 diffs vs `index.html` demos
- [ ] Storybook tests: 100% componentes con stories + tests
- [ ] API vocab gate: 0 legacy terms en código
- [ ] Contraste WCAG AA: 100% tokens pasan
- [ ] CVD: 0 fallos en simulaciones
- [ ] Bundle size: < 50KB gzipped (tokens + globals + components)
- [ ] Types: 0 `any`, 100% exported types documentados
- [ ] Changelog: Breaking changes documentados en `CHANGELOG.md`
