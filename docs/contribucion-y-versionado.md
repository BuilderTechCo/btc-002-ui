# 09 · Contribución y Versionado

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** [`CONTRIBUTING.md`](CONTRIBUTING.md), [`package.json`](../package.json)

---

## Flujo de Contribución

### 1. Tipos de Cambios

| Tipo      | Descripción                                                                | Ejemplo                                                        | Version Bump      |
| --------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------- |
| **Patch** | Fix bug, typo, doc, ajuste token existente (no breaking)                   | Corregir contraste `--btc-text-muted`, fix typo en docs        | `1.2.0` → `1.2.1` |
| **Minor** | Nuevo token, nueva utilidad, nuevo patrón, feature no breaking             | Añadir `--btc-radius-xxl`, nuevo componente badge variant      | `1.2.0` → `1.3.0` |
| **Major** | Breaking change: renombrar/eliminar token, cambiar semántica, restructurar | Eliminar `--btc-btn-height-xs`, mover tokens a nueva categoría | `1.2.0` → `2.0.0` |

### 2. Proceso de PR

```mermaid
flowchart TD
    A[Fork / Branch] --> B[Cambios en tokens.css / globals.css / docs]
    B --> C[pnpm test:static pasa]
    C --> E[Actualizar TOKENS.md si tokens cambiaron]
    E --> F[PR con template]
    F --> G[CI: lint + build + contrast + CVD]
    G --> H{Pass?}
    H -- No --> I[Fix & Push]
    H -- Sí --> J[Review: Design + A11y + DX]
    J --> K[Merge → main]
    K --> L[Release automático / manual]
    L --> M[NPM publish @buildertechco/ui]
```

### 3. Checklist de PR (Obligatorio)

- [ ] **Tokens:** Cambios solo en `tokens.css` (primitivas/semánticos) o `globals.css` (utilities/components)
- [ ] **Legacy:** Si renombras/eliminas token → añadir alias en `tokens.css` bajo `html { }`
- [ ] **Validación:** `pnpm test:static` pasa localmente (lint, build, contrast, CVD)
- [ ] **Contraste:** Nuevos pares semánticos ≥ 4.5:1 (texto) / ≥ 3:1 (UI)
- [ ] **CVD:** Si tocas paleta categórica → `pnpm test:storybook` pasa (ΔE ≥ 8)
- [ ] **Documentación:** `TOKENS.md` actualizado (auto-generado o manual)
- [ ] **Docs:** Si añades componente/patrón → actualizar `docs/design-system/`
- [ ] **Breaking:** Si major → documentar la migración en en la descripción del PR

---

## Token Change Process (Protocolo Estricto)

### Añadir Token Nuevo (Minor)

```css
/* 1. En tokens.css — ubicación correcta por categoría */
@layer base {
  :root {
    /* ---- Spacing ---- */
    --btc-space-18: 72px; /* Nuevo: entre 16 y 20 */
  }
}

/* 2. En globals.css — @theme inline mapping */
@theme inline {
  --space-btc-18: var(--btc-space-18);
}

/* 3. En globals.css — @layer utilities si es utility */
@layer utilities {
  .space-btc-18 {
    padding: var(--btc-space-18);
  }
}

/* 4. Documentar en TOKENS.md (auto-generado) y docs/design-system/tokens.md */
```

### Modificar Token Existente (Patch/Minor)

```css
/* SOLO si: fix contraste, ajuste CVD, corrección semántica */
/* NUNCA cambiar valor sin razón documentada */

--btc-color-coral-600: #c24229; /* Was #E84B29 — WCAG AA fix documented */
```

**Regla:** Cambio de valor = documentar el cambio, la razón y el impacto en `TOKENS.md` y en la descripción del PR.

### Deprecar Token (Minor → Major en v2.0)

```css
/* 1. Mantener el alias legacy en tokens.css hasta v2.0 */
@layer base {
  :root {
    --btc-btn-size-xs: 44px; /* denso: Badge/Table, área ≥24px */
  }
}

/* 2. En tokens.css — mantener referencia o eliminar */
/* 3. Docs: distinguir xs denso de md default */
/* 4. Docs: Marcar como deprecated en tablas */
```

### Eliminar Token (Major — Solo v2.0+)

```markdown
# Notas de migración v2.0.0

## Removed

- `--btc-btn-size-xs` — Se conserva como tamaño denso; solo se usa en Badge/Table.
- `--btc-radius-sm` — Consolidado en `--btc-radius-md`. Migración: buscar/reemplazar.
```

---

## Versionado (SemVer Estricto)

### Formato: `MAJOR.MINOR.PATCH`

| Versión | Cuándo                                             | Ejemplo                                 |
| ------- | -------------------------------------------------- | --------------------------------------- |
| `1.0.0` | Primera release estable                            | Baseline                                |
| `1.1.0` | Nuevos tokens/componentes, no breaking             | Añadir elevation-0, stat tiles          |
| `1.2.0` | Fixes críticos (contraste, CVD), refactor legacy   | Coral-600 fix, legacy extraction        |
| `2.0.0` | Breaking: renombrar/eliminar tokens, reestructurar | Eliminar xs/sm buttons, unificar naming |

### Release Process

```bash
# 1. Actualizar version en package.json
npm version patch|minor|major  # Actualiza package.json + git tag

# 2. Actualizar la etiqueta de versión en package.json, README y TOKENS.md

# 3. Git tag + push
git push origin main --tags

# 4. CI/CD: Build → Test → Publish to NPM
#    (Configurar en .github/workflows/release.yml)

# 5. Publicar: generar notas desde la documentación
```

### Changelog Format (Keep a Changelog)

```markdown
## [1.2.1] - 2026-11-19

### Fixed

- Contraste: `--btc-text-secondary` light mode 5.12:1 (was 4.44:1)
- CVD: Par `forest-500` vs `coral-500` ΔE 42.3 (validado)

### Changed

- Token: `--btc-color-coral-600` `#E84B29` → `#C24229` (WCAG AA)

### Deprecated

- `--btc-btn-height-xs` (28px) — Touch target < 44px. Use `--btc-btn-height-md`.
- `--btc-btn-height-sm` (32px) — Touch target < 44px. Use `--btc-btn-height-md`.

### Documentation

- Actualizado `TOKENS.md` y `docs/design-system/tokens.md`
- Añadida sección CVD en `accesibilidad.md`
```

---

## Convenciones de Naming (Obligatorias)

### Tokens CSS

```css
/* Estructura: --btc-<categoria>-<nombre> */

--btc-color-forest-500           /* Primitiva: categoria + familia + paso */
--btc-bg-app                     /* Semántico: categoria + rol */
--btc-text-primary               /* Semántico: categoria + rol */
--btc-btn-height-md              /* Componente: categoria + componente + parte */
--btc-space-4                    /* Espaciado: categoria + escala */
--btc-radius-md                  /* Radio: categoria + talla */
--btc-text-body-size             /* Tipografía: categoria + escala + propiedad */
--btc-duration-base              /* Movimiento: categoria + nombre */
--btc-z-modal                    /* Z-index: categoria + contexto */
--btc-elevation-2                /* Elevación: categoria + nivel */
--btc-focus-ring-width           /* Focus: categoria + parte */
--btc-viz-cat-1                  /* Data viz: categoria + tipo + índice */
--btc-density-comfortable        /* Density: categoria + nombre */
```

### Reglas

1. **Kebab-case** siempre (`--btc-btn-height-md` no `--btc-btnHeightMd`)
2. **Prefijo `--btc-`** obligatorio (namespacing)
3. **Inglés** para categorías y partes (`color`, `space`, `radius`, `height`, `size`, `width`)
4. **Escalas numéricas** para pasos (500, 600) y tallas (xs, sm, md, lg, xl, 2xl)
5. **Semántico > Descriptivo** (`--btc-bg-app` no `--btc-bg-canvas-100`)
6. **Un token = un propósito** (no reutilizar `--btc-space-4` para padding y margin distintos)

### Categorías Reservadas

| Prefijo                                                                                                                  | Uso                         | Ejemplos                                     |
| ------------------------------------------------------------------------------------------------------------------------ | --------------------------- | -------------------------------------------- |
| `color-`                                                                                                                 | Primitivas (50-950)         | `--btc-color-forest-500`                     |
| `bg-`                                                                                                                    | Backgrounds semánticos      | `--btc-bg-app`, `--btc-bg-surface`           |
| `text-`                                                                                                                  | Colores de texto semánticos | `--btc-text-primary`, `--btc-text-muted`     |
| `border-`                                                                                                                | Bordes semánticos           | `--btc-border-default`, `--btc-border-focus` |
| `space-`                                                                                                                 | Espaciado (base 4px)        | `--btc-space-4`                              |
| `radius-`                                                                                                                | Border radius               | `--btc-radius-md`                            |
| `font-`                                                                                                                  | Familias                    | `--btc-font-sans`, `--btc-font-mono`         |
| `text-` + `size/leading/tracking/weight`                                                                                 | Tipografía                  | `--btc-text-body-size`                       |
| `duration-` / `easing-`                                                                                                  | Movimiento                  | `--btc-duration-base`                        |
| `z-`                                                                                                                     | Z-index                     | `--btc-z-modal`                              |
| `elevation-`                                                                                                             | Sombras                     | `--btc-elevation-2`                          |
| `focus-ring-`                                                                                                            | Focus ring                  | `--btc-focus-ring-width`                     |
| `viz-` + `cat/seq/div`                                                                                                   | Data visualization          | `--btc-viz-cat-1`                            |
| `density-`                                                                                                               | Density tokens              | `--btc-density-comfortable`                  |
| `btn-` / `input-` / `dialog-` / `tooltip-` / `toast-` / `nav-` / `table-` / `card-` / `badge-` / `avatar-` / `progress-` | Componentes                 | `--btc-btn-height-md`                        |

---

## Code Style (CSS)

### Formato (Prettier + Stylelint)

```json
// .prettierrc
{
  "singleQuote": true,
  "tabWidth": 2,
  "printWidth": 100,
  "css": {
    "indentSize": 2
  }
}
```

```json
// .stylelintrc (resumen)
{
  "extends": ["stylelint-config-standard", "stylelint-config-prettier"],
  "rules": {
    "custom-property-pattern": "^btc-[a-z]+(-[a-z0-9]+)+$",
    "selector-class-pattern": "^btc-[a-z]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$",
    "declaration-empty-line-before": "always",
    "rule-empty-line-before": "always-multi-line"
  }
}
```

### Orden de Propiedades (CSS)

```css
.selector {
  /* 1. Layout / Box Model */
  display:;
  position:;
  inset:;
  width:;
  height:;
  margin:;
  padding:;

  /* 2. Visual */
  background:;
  border:;
  border-radius:;
  box-shadow:;

  /* 3. Typography */
  font:;
  color:;
  text-align:;

  /* 4. Interaction */
  cursor:;
  transition:;
  animation:;

  /* 5. Misc */
  z-index:;
  opacity:;
  visibility:;
}
```

### @layer Order (globals.css)

```css
@layer base; /* Tokens, reset, html/body */
@layer components; /* Botones, inputs, cards, badges, etc. */
@layer utilities; /* Clases utilitarias (spacing, typography, etc.) */
@layer overrides; /* Solo si necesario: overrides de terceros */
```

---

## Governance

### Ownership

| Área                                           | Owner                          | Responsabilidad                           |
| ---------------------------------------------- | ------------------------------ | ----------------------------------------- |
| **Tokens (tokens.css)**                        | Design System Team             | Valores, naming, validación contraste/CVD |
| **Utilities (globals.css @layer utilities)**   | Design System Team             | Mapping Tailwind, utilidades nuevas       |
| **Components (globals.css @layer components)** | Design System Team + Consumers | Patrones, estados, accesibilidad          |
| **Documentation (docs/)**                      | Design System Team             | Precisión, ejemplos, migración            |
| **CI/CD**                                      | Platform Team                  | Pipelines, publishing, versioning         |

### Revisiones Periódicas

| Frecuencia            | Actividad                                  | Responsable            |
| --------------------- | ------------------------------------------ | ---------------------- |
| **Cada PR**           | `check:all` en CI                          | Automatizado           |
| **Semanal**           | CVD + Contrast report (schedule)           | Automatizado           |
| **Mensual**           | Auditoría tokens no usados / duplicados    | DS Team                |
| **Trimestral**        | Revisión naming, deprecations, roadmap     | DS Team + Stakeholders |
| **Por Major Release** | Migración completa, breaking changes audit | DS Team                |

---

## Referencias

- [`CONTRIBUTING.md`](CONTRIBUTING.md) — Documento completo de governance
- [`package.json`](../package.json) — Scripts y versión actual
- [`tokens.css`](../src/styles/tokens.css) — Fuente de verdad tokens
- [`globals.css`](../src/styles/globals.css) — Implementación utilities/components
- [`tokens.md`](tokens.md) — Referencia rápida tokens
- [`recursos.md`](recursos.md) — Herramientas y enlaces
