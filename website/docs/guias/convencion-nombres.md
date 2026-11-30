---
title: '00 · Convención de Nombres — Design Tokens BT'
sidebar_label: '00 · Convención de Nombres — Design Tokens BT'
---

# 00 · Convención de Nombres — Design Tokens BT

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Estado:** Canónica — obligatoria para todo el DS  
> **Fuente:** `tokens.css` (single source of truth)

---

## Regla General

**Prefijo obligatorio:** `--btc-`

Todas las custom properties del Design System **deben** empezar con `--btc-`. Sin excepciones.

---

## Dos Capas de Tokens

### 1. Primitivas (Independientes del tema)

Tokens base que **no cambian** entre light/dark. Son la "tabla de colores", "escalas de espacio", etc.

**Anatomía:** `--btc-{categoría}-{variante}`

| Categoría              | Variante            | Ejemplos                                                   |
| ---------------------- | ------------------- | ---------------------------------------------------------- |
| `color`                | `<familia>-<paso>`  | `--btc-color-forest-500`, `--btc-color-coral-600`          |
| `color`                | `<familia>-950-rgb` | `--btc-color-forest-950-rgb`                               |
| `space`                | `<número 0-24>`     | `--btc-space-4`, `--btc-space-8`                           |
| `radius`               | `<talla>`           | `--btc-radius-md`, `--btc-radius-full`                     |
| `font`                 | `<familia>`         | `--btc-font-sans`, `--btc-font-mono`, `--btc-font-display` |
| `font-weight`          | `<peso>`            | `--btc-font-weight-normal`, `--btc-font-weight-bold`       |
| `font-feature`         | `<familia>`         | `--btc-font-feature-sans`, `--btc-font-feature-mono`       |
| `leading`              | `<valor>`           | `--btc-leading-normal`, `--btc-leading-tight`              |
| `tracking`             | `<valor>`           | `--btc-tracking-normal`, `--btc-tracking-wide`             |
| `duration`             | `<velocidad>`       | `--btc-duration-fast`, `--btc-duration-base`               |
| `ease`                 | `<tipo>`            | `--btc-ease-standard`, `--btc-ease-emphasized`             |
| `z`                    | `<capa>`            | `--btc-z-modal`, `--btc-z-tooltip`                         |
| `elevation`            | `<nivel 0-5>`       | `--btc-elevation-1`, `--btc-elevation-3`                   |
| `focus-ring`           | `<prop>`            | `--btc-focus-ring-width`, `--btc-focus-ring-color`         |
| `layout`               | `<prop>`            | `--btc-layout-sidebar-width`, `--btc-layout-topbar-height` |
| `btn`                  | `<prop>-<talla>`    | `--btc-btn-height-md`, `--btc-btn-padding-sm`              |
| `dialog`               | `<prop>`            | `--btc-dialog-radius`, `--btc-dialog-padding`              |
| `density`              | `<nivel>`           | `--btc-density-compact`, `--btc-density-comfortable`       |
| `viz`                  | `<tipo>-<n>`        | `--btc-viz-cat-1`, `--btc-viz-seq-5`, `--btc-viz-div-zero` |
| `transition`           | `<prop>`            | `--btc-transition-colors`, `--btc-transition-shadow`       |
| `motion`               | `<prop>`            | `--btc-motion-duration-multiplier`, `--btc-motion-easing`  |
| `icon`                 | `<prop>-<valor>`    | `--btc-icon-size-md`, `--btc-icon-stroke-normal`           |
| `font-variant-numeric` | `<valor>`           | `--btc-font-variant-numeric`                               |

**Regla de variante:**

- **Talla** (`xs, sm, md, lg, xl, 2xl, full`) → `radius`, `shadow`, `icon`, `text` scales
- **Número** (`0, 1, 2, ... 24`) → `space`, escalas de color (50-950)
- **Palabra clave** → `font-weight`, `leading`, `tracking`, `duration`, `ease`, `z`, `density`, `transition`

---

### 2. Semánticos (Cambian por tema: light/dark)

Tokens que **referencian primitivas** vía `var()`. Son los que **consumen los componentes**.

**Anatomía:** `--btc-{categoría}-{rol}-{variante?}`

| Categoría                             | Rol                                                  | Variante (opcional)                  | Ejemplos                                     |
| ------------------------------------- | ---------------------------------------------------- | ------------------------------------ | -------------------------------------------- |
| `bg`                                  | `app`, `surface`, `raised`, `brand`                  | —                                    | `--btc-bg-app`, `--btc-bg-surface`           |
| `text`                                | `primary`, `secondary`, `muted`, `brand`, `on-brand` | —                                    | `--btc-text-primary`, `--btc-text-brand`     |
| `border`                              | `subtle`, `default`, `strong`, `focus`               | —                                    | `--btc-border-default`, `--btc-border-focus` |
| `action`                              | `primary`, `hover`, `pressed`                        | —                                    | `--btc-action-primary`, `--btc-action-hover` |
| `success`, `warning`, `error`, `info` | —                                                    | `-bg`                                | `--btc-success`, `--btc-success-bg`          |
| `action`                              | `brand`, `info`, `danger`, `quiet`                   | `-outline-{bg,border,text,hover-bg}` | `--btc-action-primary-outline-border`        |
| `action`                              | `quiet`                                              | `-{bg,text,hover-bg,hover-text}`     | `--btc-action-ghost-hover-bg`                |

**Regla de oro:** Los semánticos **siempre** usan `var(--btc-<primitiva>)`. Nunca valores sueltos (`#hex`, `px`, `rem`, etc.).

---

## Tabla de Categorías (Singular, minúscula, kebab-case)

| Categoría                             | Descripción                                                                                     | Prefijo token                |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------- |
| `color`                               | Familias de color primitivas (forest, coral, warm, canvas, surface, blueprint, caution, hazard) | `--btc-color-`               |
| `space`                               | Espaciado base 4px (0-24)                                                                       | `--btc-space-`               |
| `radius`                              | Radio de borde (xs-full)                                                                        | `--btc-radius-`              |
| `font`                                | Familias tipográficas                                                                           | `--btc-font-`                |
| `font-weight`                         | Pesos de fuente                                                                                 | `--btc-font-weight-`         |
| `font-feature`                        | OpenType features                                                                               | `--btc-font-feature-`        |
| `leading`                             | Line height (sin unidad)                                                                        | `--btc-leading-`             |
| `tracking`                            | Letter spacing                                                                                  | `--btc-tracking-`            |
| `duration`                            | Duraciones animación                                                                            | `--btc-duration-`            |
| `ease`                                | Easing curves                                                                                   | `--btc-ease-`                |
| `z`                                   | Z-index controlado                                                                              | `--btc-z-`                   |
| `elevation`                           | Sombras/elevación (0-5)                                                                         | `--btc-elevation-`           |
| `focus-ring`                          | Focus ring tokens                                                                               | `--btc-focus-ring-`          |
| `layout`                              | App shell / container                                                                           | `--btc-layout-`              |
| `btn`                                 | Botones (height, padding, icon-size, text)                                                      | `--btc-btn-`                 |
| `dialog`                              | Diálogos / modales                                                                              | `--btc-dialog-`              |
| `density`                             | Densidad tablas B2B                                                                             | `--btc-density-`             |
| `viz`                                 | Data visualization                                                                              | `--btc-viz-`                 |
| `transition`                          | Propiedades transicionables                                                                     | `--btc-transition-`          |
| `motion`                              | Reduced motion                                                                                  | `--btc-motion-`              |
| `icon`                                | Iconografía (size, stroke)                                                                      | `--btc-icon-`                |
| `font-variant-numeric`                | Tabular nums                                                                                    | `--btc-font-variant-numeric` |
| `bg`                                  | Fondos semánticos                                                                               | `--btc-bg-`                  |
| `text`                                | Textos semánticos                                                                               | `--btc-text-`                |
| `border`                              | Bordes semánticos                                                                               | `--btc-border-`              |
| `action`                              | Acciones (botones, CTA)                                                                         | `--btc-action-`              |
| `success`, `warning`, `error`, `info` | Estados/feedback                                                                                | `--btc-success`, etc.        |

---

## Cuándo Usar Talla vs Número

| Tipo                 | Usar                                                                      | Ejemplos                      |
| -------------------- | ------------------------------------------------------------------------- | ----------------------------- |
| **Talla** (keywords) | `radius`, `shadow`, `icon`, `text` scales, `btn`, `density`               | `md`, `lg`, `full`, `compact` |
| **Número** (steps)   | `space` (0-24), escalas de color (50-950), `elevation` (0-5), `viz` (1-9) | `4`, `8`, `500`, `3`          |

---

## Reglas para Añadir Tokens Nuevos

1. **Prefijo obligatorio:** `--btc-`
2. **Categoría en singular:** `color`, `space`, `radius`, `font`, `duration`... (nunca `colors`, `spaces`, `radii`)
3. **Kebab-case siempre:** `--btc-bg-app` ✅ | `--btc-bgApp` ❌ | `--btc_bg_app` ❌
4. **Primitiva primero:** Define la primitiva, luego el semántico que la referencia
5. **Semántico = `var()`:** Nunca valores hardcodeados en semánticos
6. **Light + Dark:** Todo semántico debe tener valor en `:root` Y `[data-theme="dark"]`
7. **Alias legacy:** Si renombras, deja alias en `html { --old-name: var(--btc-new-name); }`
8. **Documenta:** Añade a `TOKENS.md` (auto-generado) y `docs/design-system/fundamentos/*.md`

---

## Tabla de Aliases (Legacy → Canónico)

> **Ubicación:** `tokens.css` → selector `html { ... }` (línea ~570)

| Legacy (obsoleto)                       | Canónico (actual)                                          | Categoría  |
| --------------------------------------- | ---------------------------------------------------------- | ---------- |
| `--coral-*`                             | `--btc-color-coral-*`                                      | color      |
| `--blue-*`                              | `--btc-color-blueprint-*`                                  | color      |
| `--red-*`                               | `--btc-color-hazard-*`                                     | color      |
| `--caution-*`                           | `--btc-color-caution-*`                                    | color      |
| `--slate-*`                             | `--btc-color-warm-*`                                       | color      |
| `--neutral-*`                           | `--btc-color-warm-*`                                       | color      |
| `--forest-950-rgb`                      | `--btc-color-forest-950-rgb`                               | color      |
| `--caution-950-rgb`                     | `--btc-color-caution-950-rgb`                              | color      |
| `--btc-space-*` (duplicados)            | `--btc-space-*` (canónicos)                                | space      |
| `--btc-radius-*` (duplicados)           | `--btc-radius-*` (canónicos)                               | radius     |
| `--btc-font-sans` (alias)               | `--btc-font-sans` (canónico)                               | font       |
| `--btc-font-mono` (alias)               | `--btc-font-mono` (canónico)                               | font       |
| `--btc-duration-*` (alias)              | `--btc-duration-*` (canónico)                              | motion     |
| `--btc-ease-*` (alias)                  | `--btc-ease-*` (canónico)                                  | motion     |
| `--btc-z-*` (alias)                     | `--btc-z-*` (canónico)                                     | z-index    |
| `--btc-transition-*` (alias)            | `--btc-transition-*` (canónico)                            | transition |
| `--btc-btn-height-*` (alias)            | `--btc-btn-height-*` (canónico)                            | btn        |
| `--btc-btn-px-*`                        | `--btc-btn-padding-*`                                      | btn        |
| `--btc-btn-icon-*` (alias)              | `--btc-btn-icon-size-*`                                    | btn        |
| `--btc-dialog-header-py`                | `--btc-dialog-header-padding-y`                            | dialog     |
| `--btc-dialog-header-px`                | `--btc-dialog-header-padding-x`                            | dialog     |
| `--btc-dialog-max-h`                    | `--btc-dialog-max-height`                                  | dialog     |
| `--sidebar-w`                           | `--btc-layout-sidebar-width`                               | layout     |
| `--topbar-h`                            | `--btc-layout-topbar-height`                               | layout     |
| `--content-max`                         | `--btc-layout-content-max-width`                           | layout     |
| `--btc-accent-orange`                   | `--btc-color-coral-500`                                    | brand      |
| `--btc-accent-terracota`                | `--btc-color-coral-700`                                    | brand      |
| `--btc-accent-mint`                     | `--btc-color-forest-300`                                   | brand      |
| `--btc-accent-cream`                    | `--btc-color-warm-50`                                      | brand      |
| `--btc-fs-*` / `--btc-lh-*` (legacy px) | `--btc-text-*-size` / `--btc-text-*-leading` (fluid clamp) | typography |

---

## Validación Automatizada

```bash
# Verificar convención de nombres + integridad tokens
node scripts/check-tokens.mjs

# Verificar DS completo (incluye convención)
node scripts/validate-ds.mjs

# WCAG AA contraste (semánticos)
pnpm test:storybook

# CVD Delta E (data viz)
pnpm test:storybook
```

**Estado actual:** ✅ 0 fallos críticos, 1 warning documentado (`--btc-font-sans` alias legacy intencional)

---

## Referencias

- `tokens.css` — Fuente de verdad única
- [`Tokens - Referencia`](/docs/tokens/referencia) — Referencia completa con tablas
- `globals.css` — `@theme inline` mapping a Tailwind v4
