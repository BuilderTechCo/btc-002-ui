---
title: '02 · Fundamentos — Color'
sidebar_label: '02 · Fundamentos — Color'
---

# 02 · Fundamentos — Color

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css` (primitivas + roles semánticos), `TOKENS.md`, `DESIGN.md`

---

## Visión General

La paleta se organiza en **siete familias funcionales** + neutrales cálidos puente. Cada familia tiene rampas 50–950 (11 pasos); los roles semánticos (light/dark) consumen primitivas, **nunca valores directos**.

```css
/* Estructura en tokens.css */
@layer base {
  :root {
    /* Primitive families */
    --btc-color-forest-50 ... --btc-color-forest-950;
    --btc-color-coral-50  ... --btc-color-coral-950;
    --btc-color-warm-50   ... --btc-color-warm-950;
    --btc-color-canvas-50 ... --btc-color-canvas-950;
    --btc-color-surface-50... --btc-color-surface-950;
    --btc-color-blueprint-50 ... --btc-color-blueprint-950;
    --btc-color-caution-50 ... --btc-color-caution-950;
    --btc-color-hazard-50  ... --btc-color-hazard-950;

    /* RGB para sombras semánticas */
    --btc-color-forest-950-rgb: 14, 18, 16;
    --btc-color-warm-950-rgb:   14, 18, 16;  /* mismo valor, nombre distinto por claridad */
    --btc-color-caution-950-rgb: 69, 26, 3;

    /* Semantic roles → light */
    --btc-bg-app:        var(--btc-color-canvas-100);
    --btc-bg-surface:    var(--btc-color-surface-200);
    --btc-bg-raised:     var(--btc-color-surface-300);
    --btc-bg-brand:      var(--btc-color-coral-600);
    --btc-text-primary:  var(--btc-color-warm-950);
    --btc-text-secondary:var(--btc-color-warm-600);
    --btc-text-muted:    var(--btc-color-warm-500);
    --btc-text-brand:    var(--btc-color-coral-600);
    --btc-text-on-brand: #FFFFFF;
    --btc-text-on-strong: #FFFFFF;
    --btc-border-subtle: var(--btc-color-warm-200);
    --btc-border-default:var(--btc-color-warm-300);
    --btc-border-strong: var(--btc-color-warm-400);
    --btc-border-focus:  var(--btc-color-coral-600);
    --btc-action-primary:var(--btc-color-coral-600);
    --btc-action-hover:  var(--btc-color-coral-700);
    --btc-action-pressed:var(--btc-color-coral-800);
    --btc-success:       #166534;
    --btc-success-bg:    var(--btc-color-forest-100);
    --btc-warning:       var(--btc-color-caution-700);
    --btc-warning-bg:    var(--btc-color-caution-50);
    --btc-error:         var(--btc-color-hazard-700);
    --btc-error-bg:      var(--btc-color-hazard-100);
    --btc-info:          var(--btc-color-blueprint-700);
    --btc-info-bg:       var(--btc-color-blueprint-100);
  }

  [data-theme="dark"] {
    /* Semantic roles → dark */
    --btc-bg-app:        var(--btc-color-forest-950);
    --btc-bg-surface:    var(--btc-color-forest-800);
    --btc-bg-raised:     var(--btc-color-forest-700);
    --btc-bg-brand:      var(--btc-color-coral-600);
    --btc-text-primary:  var(--btc-color-canvas-100);
    --btc-text-secondary:var(--btc-color-warm-300);  /* ← lightened from warm-400 for WCAG */
    --btc-text-muted:    var(--btc-color-warm-500);
    --btc-text-brand:    var(--btc-color-coral-400);
    --btc-text-on-brand: #FFFFFF;
    --btc-text-on-strong: var(--btc-color-forest-950);
    --btc-border-subtle: var(--btc-color-forest-700);
    --btc-border-default:var(--btc-color-forest-600);
    --btc-border-strong: var(--btc-color-warm-700);
    --btc-border-focus:  var(--btc-color-coral-400);
    --btc-action-primary:var(--btc-color-coral-600);
    --btc-action-hover:  var(--btc-color-coral-700);
    --btc-action-pressed:var(--btc-color-coral-800);
    --btc-success:       #4ADE80;
    --btc-success-bg:    var(--btc-color-forest-900);
    --btc-warning:       var(--btc-color-caution-400);
    --btc-warning-bg:    var(--btc-color-caution-900);
    --btc-error:         var(--btc-color-hazard-400);
    --btc-error-bg:      var(--btc-color-hazard-950);
    --btc-info:          var(--btc-color-blueprint-400);
    --btc-info-bg:       var(--btc-color-blueprint-950);
  }
}
```

---

## Familias Primitivas (55 tokens)

### Forest — Verdes Profundos (Marca Principal / Dark Theme)

| Token                    | Hex       | Uso Semántico                          |
| ------------------------ | --------- | -------------------------------------- |
| `--btc-color-forest-50`  | `#F4F7F5` | Tint más claro                         |
| `--btc-color-forest-100` | `#E1E8E5` | Success bg (light)                     |
| `--btc-color-forest-200` | `#BDCAC4` | —                                      |
| `--btc-color-forest-300` | `#9AACA5` | Data viz categórico                    |
| `--btc-color-forest-400` | `#789087` | —                                      |
| `--btc-color-forest-500` | `#57756A` | Data viz categórico                    |
| `--btc-color-forest-600` | `#365A4E` | Border default (dark)                  |
| `--btc-color-forest-700` | `#29493F` | Border subtle (dark), bg-raised (dark) |
| `--btc-color-forest-800` | `#1D3931` | bg-surface (dark)                      |
| `--btc-color-forest-900` | `#152B25` | Success bg (dark)                      |
| `--btc-color-forest-950` | `#11241F` | **bg-app (dark), elevation RGB**       |

### Coral — Terracota/Rojo (Acción Principal / CTA)

| Token                   | Hex       | Uso Semántico                                                          |
| ----------------------- | --------- | ---------------------------------------------------------------------- |
| `--btc-color-coral-50`  | `#FFF7F4` | Tint más claro                                                         |
| `--btc-color-coral-100` | `#FFE5DC` | —                                                                      |
| `--btc-color-coral-200` | `#FFC6B5` | —                                                                      |
| `--btc-color-coral-300` | `#FFA68D` | Data viz categórico, text-brand (dark hover)                           |
| `--btc-color-coral-400` | `#FF8364` | Text brand (dark), border focus (dark)                                 |
| `--btc-color-coral-500` | `#E84B29` | Action hover/pressed base                                              |
| `--btc-color-coral-600` | `#C24229` | **Primary action, brand bg, border focus (light), text brand (light)** |
| `--btc-color-coral-700` | `#A83422` | Action hover                                                           |
| `--btc-color-coral-800` | `#86291C` | Action pressed                                                         |
| `--btc-color-coral-900` | `#651F16` | —                                                                      |
| `--btc-color-coral-950` | `#3A0F0B` | —                                                                      |

> **WCAG Note:** `coral-600` oscurecido de `#E84B29` → `#C24229` para pasar 4.5:1 con texto blanco (5.12:1 ✅).

### Warm — Neutro Cálido (Base Light / Terreno Compartido)

| Token                  | Hex       | Uso Semántico                                         |
| ---------------------- | --------- | ----------------------------------------------------- |
| `--btc-color-warm-50`  | `#FBFCFA` | bg-app (light), canvas-100                            |
| `--btc-color-warm-100` | `#F2F3ED` | bg-surface (light), surface-200                       |
| `--btc-color-warm-200` | `#E3E6DE` | bg-raised (light), surface-300, border subtle (light) |
| `--btc-color-warm-300` | `#B7BEB6` | border default (light), **text secondary (dark)**     |
| `--btc-color-warm-400` | `#8E9890` | border strong (light)                                 |
| `--btc-color-warm-500` | `#66736C` | primitiva intermedia                                  |
| `--btc-color-warm-600` | `#515B55` | **text secondary (light)**                            |
| `--btc-color-warm-700` | `#3C4540` | border strong (dark)                                  |
| `--btc-color-warm-800` | `#292F2C` | —                                                     |
| `--btc-color-warm-900` | `#171B18` | —                                                     |
| `--btc-color-warm-950` | `#0E1210` | **text primary (light), elevation RGB**               |

### Canvas — Lienzo (Fondos Puros / White)

> **Canvas vs Surface:** Canvas es el lienzo base (fondo puro / blanco real); Surface es una capa UI apilada sobre él. No son intercambiables.

| Token                    | Hex       | Uso Semántico        |
| ------------------------ | --------- | -------------------- |
| `--btc-color-canvas-50`  | `#FFFFFF` | Pure white           |
| `--btc-color-canvas-100` | `#FBFCFA` | bg-app (light) alias |
| `--btc-color-canvas-200` | `#F4F6F2` | —                    |
| ...                      | ...       | ...                  |
| `--btc-color-canvas-950` | `#171F1A` | —                    |

### Surface — Superficie (Capas UI / Elevación)

| Token                     | Hex       | Uso Semántico          |
| ------------------------- | --------- | ---------------------- |
| `--btc-color-surface-50`  | `#FFFFFF` | —                      |
| `--btc-color-surface-100` | `#F8F9F5` | —                      |
| `--btc-color-surface-200` | `#F2F3ED` | **bg-surface (light)** |
| `--btc-color-surface-300` | `#E3E6DE` | **bg-raised (light)**  |
| `--btc-color-surface-400` | `#CDD2C9` | —                      |
| ...                       | ...       | ...                    |
| `--btc-color-surface-950` | `#171E19` | —                      |

### Blueprint — Azul (Informativo / Técnico)

| Token                       | Hex       | Uso Semántico         |
| --------------------------- | --------- | --------------------- |
| `--btc-color-blueprint-50`  | `#EFF6FF` | —                     |
| `--btc-color-blueprint-100` | `#DBEAFE` | Info bg (light)       |
| `--btc-color-blueprint-200` | `#BFDBFE` | —                     |
| `--btc-color-blueprint-300` | `#93C5FD` | —                     |
| `--btc-color-blueprint-400` | `#60A5FA` | Info text (dark)      |
| `--btc-color-blueprint-500` | `#3B82F6` | Data viz categórico   |
| `--btc-color-blueprint-600` | `#2563EB` | —                     |
| `--btc-color-blueprint-700` | `#1D4ED8` | **Info text (light)** |
| `--btc-color-blueprint-800` | `#1E40AF` | —                     |
| `--btc-color-blueprint-900` | `#1E3A8A` | —                     |
| `--btc-color-blueprint-950` | `#172554` | Info bg (dark)        |

### Caution / Warning — Ámbar (Advertencia / Precaución)

| Token                     | Hex       | Uso Semántico                                     |
| ------------------------- | --------- | ------------------------------------------------- |
| `--btc-color-caution-50`  | `#FFFBEB` | Warning bg (light)                                |
| `--btc-color-caution-100` | `#FEF3C7` | —                                                 |
| `--btc-color-caution-200` | `#FDE68A` | —                                                 |
| `--btc-color-caution-300` | `#FCD34D` | —                                                 |
| `--btc-color-caution-400` | `#FBBF24` | Warning text (dark)                               |
| `--btc-color-caution-500` | `#F59E0B` | —                                                 |
| `--btc-color-caution-600` | `#D97706` | —                                                 |
| `--btc-color-caution-700` | `#B45309` | **Warning text (light) — 4.5:1 on caution-50 ✅** |
| `--btc-color-caution-800` | `#92400E` | —                                                 |
| `--btc-color-caution-900` | `#78350F` | Warning bg (dark)                                 |
| `--btc-color-caution-950` | `#451A03` | Elevation RGB                                     |

### Hazard — Rojo (Error / Destructivo)

| Token                    | Hex       | Uso Semántico                                   |
| ------------------------ | --------- | ----------------------------------------------- |
| `--btc-color-hazard-50`  | `#FEF2F2` | —                                               |
| `--btc-color-hazard-100` | `#FEE2E2` | **Error bg (light)**                            |
| `--btc-color-hazard-200` | `#FECACA` | —                                               |
| `--btc-color-hazard-300` | `#FCA5A5` | —                                               |
| `--btc-color-hazard-400` | `#F87171` | Error text (dark)                               |
| `--btc-color-hazard-500` | `#EF4444` | —                                               |
| `--btc-color-hazard-600` | `#DC2626` | —                                               |
| `--btc-color-hazard-700` | `#B91C1C` | **Error text (light) — 5.9:1 on hazard-100 ✅** |
| `--btc-color-hazard-800` | `#991B1B` | —                                               |
| `--btc-color-hazard-900` | `#7F1D1D` | —                                               |
| `--btc-color-hazard-950` | `#450A0A` | **Error bg (dark)**                             |

---

## Roles Semánticos — Light Theme

> Aplicados en `:root` (default) y `[data-theme="light"]`

### Fondos

| Token              | Valor                          | Resuelto  |
| ------------------ | ------------------------------ | --------- |
| `--btc-bg-app`     | `var(--btc-color-canvas-100)`  | `#FBFCFA` |
| `--btc-bg-surface` | `var(--btc-color-surface-200)` | `#F2F3ED` |
| `--btc-bg-raised`  | `var(--btc-color-surface-300)` | `#E3E6DE` |
| `--btc-bg-brand`   | `var(--btc-color-coral-600)`   | `#C24229` |

### Textos

| Token                  | Valor                                                     | Resuelto              |
| ---------------------- | --------------------------------------------------------- | --------------------- |
| `--btc-text-primary`   | `var(--btc-color-warm-950)`                               | `#0E1210`             |
| `--btc-text-secondary` | `var(--btc-color-warm-600)`                               | `#515B55`             |
| `--btc-text-muted`     | `var(--btc-color-warm-700)` / `var(--btc-color-warm-300)` | `#3C4540` / `#B7BEB6` |
| `--btc-text-brand`     | `var(--btc-color-coral-600)`                              | `#C24229`             |
| `--btc-text-on-brand`  | `#FFFFFF`                                                 | `#FFFFFF`             |
| `--btc-text-on-strong` | `var(--btc-color-forest-950)`                             | `#11241F`             |
| `--btc-text-on-strong` | `#FFFFFF`                                                 | `#FFFFFF`             |

### Bordes

| Token                  | Valor                        | Resuelto  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-border-subtle`  | `var(--btc-color-warm-200)`  | `#E3E6DE` |
| `--btc-border-default` | `var(--btc-color-warm-300)`  | `#B7BEB6` |
| `--btc-border-strong`  | `var(--btc-color-warm-400)`  | `#8E9890` |
| `--btc-border-focus`   | `var(--btc-color-coral-600)` | `#C24229` |

### Acciones (Coral = marca principal)

| Token                  | Valor                        | Resuelto  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-action-primary` | `var(--btc-color-coral-600)` | `#C24229` |
| `--btc-action-hover`   | `var(--btc-color-coral-700)` | `#A83422` |
| `--btc-action-pressed` | `var(--btc-color-coral-800)` | `#86291C` |

### Estados / Feedback

| Token              | Valor                            | Resuelto  | Contraste              |
| ------------------ | -------------------------------- | --------- | ---------------------- |
| `--btc-success`    | `#166534`                        | `#166534` | 5.9:1 on forest-100    |
| `--btc-success-bg` | `var(--btc-color-forest-100)`    | `#E1E8E5` | —                      |
| `--btc-warning`    | `var(--btc-color-caution-700)`   | `#B45309` | 4.5:1 on caution-50    |
| `--btc-warning-bg` | `var(--btc-color-caution-50)`    | `#FFFBEB` | —                      |
| `--btc-error`      | `var(--btc-color-hazard-700)`    | `#B91C1C` | 5.9:1 on hazard-100 ✅ |
| `--btc-error-bg`   | `var(--btc-color-hazard-100)`    | `#FEE2E2` | —                      |
| `--btc-info`       | `var(--btc-color-blueprint-700)` | `#1D4ED8` | 4.5:1 on blueprint-100 |
| `--btc-info-bg`    | `var(--btc-color-blueprint-100)` | `#DBEAFE` | —                      |

### Elevación (Light)

| Token               | Valor                             |
| ------------------- | --------------------------------- |
| `--btc-elevation-0` | `none`                            |
| `--btc-elevation-1` | `0 1px 2px rgba(14,18,16,0.1)`    |
| `--btc-elevation-2` | `0 4px 12px rgba(14,18,16,0.14)`  |
| `--btc-elevation-3` | `0 12px 32px rgba(14,18,16,0.18)` |
| `--btc-elevation-4` | `0 20px 48px rgba(14,18,16,0.22)` |
| `--btc-elevation-5` | `0 28px 64px rgba(14,18,16,0.26)` |

---

## Roles Semánticos — Dark Theme

> Aplicados en `[data-theme="dark"]`

### Fondos

| Token              | Valor                         | Resuelto  |
| ------------------ | ----------------------------- | --------- |
| `--btc-bg-app`     | `var(--btc-color-forest-950)` | `#11241F` |
| `--btc-bg-surface` | `var(--btc-color-forest-800)` | `#1D3931` |
| `--btc-bg-raised`  | `var(--btc-color-forest-700)` | `#29493F` |
| `--btc-bg-brand`   | `var(--btc-color-coral-600)`  | `#C24229` |

### Textos

| Token                  | Valor                                                     | Resuelto              |
| ---------------------- | --------------------------------------------------------- | --------------------- |
| `--btc-text-primary`   | `var(--btc-color-canvas-100)`                             | `#FBFCFA`             |
| `--btc-text-secondary` | `var(--btc-color-warm-300)`                               | `#B7BEB6`             |
| `--btc-text-muted`     | `var(--btc-color-warm-700)` / `var(--btc-color-warm-300)` | `#3C4540` / `#B7BEB6` |
| `--btc-text-brand`     | `var(--btc-color-coral-400)`                              | `#FF8364`             |
| `--btc-text-on-brand`  | `#FFFFFF`                                                 | `#FFFFFF`             |

> **WCAG Note:** `text-secondary` aclarado de `warm-400` → `warm-300` para pasar 4.5:1 sobre forest-800/700.

### Bordes

| Token                  | Valor                         | Resuelto  |
| ---------------------- | ----------------------------- | --------- |
| `--btc-border-subtle`  | `var(--btc-color-forest-700)` | `#29493F` |
| `--btc-border-default` | `var(--btc-color-forest-600)` | `#365A4E` |
| `--btc-border-strong`  | `var(--btc-color-warm-700)`   | `#3C4540` |
| `--btc-border-focus`   | `var(--btc-color-coral-400)`  | `#FF8364` |

### Acciones

| Token                  | Valor                        | Resuelto  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-action-primary` | `var(--btc-color-coral-600)` | `#C24229` |
| `--btc-action-hover`   | `var(--btc-color-coral-700)` | `#A83422` |
| `--btc-action-pressed` | `var(--btc-color-coral-800)` | `#86291C` |

### Estados / Feedback

| Token              | Valor                            | Resuelto  |
| ------------------ | -------------------------------- | --------- |
| `--btc-success`    | `#4ADE80`                        | `#4ADE80` |
| `--btc-success-bg` | `var(--btc-color-forest-900)`    | `#152B25` |
| `--btc-warning`    | `var(--btc-color-caution-400)`   | `#FBBF24` |
| `--btc-warning-bg` | `var(--btc-color-caution-900)`   | `#78350F` |
| `--btc-error`      | `var(--btc-color-hazard-400)`    | `#F87171` |
| `--btc-error-bg`   | `var(--btc-color-hazard-950)`    | `#450A0A` |
| `--btc-info`       | `var(--btc-color-blueprint-400)` | `#60A5FA` |
| `--btc-info-bg`    | `var(--btc-color-blueprint-950)` | `#172554` |

### Elevación (Dark)

| Token               | Valor                             |
| ------------------- | --------------------------------- |
| `--btc-elevation-0` | `none`                            |
| `--btc-elevation-1` | `0 1px 2px 1px rgba(0,0,0,0.4)`   |
| `--btc-elevation-2` | `0 4px 12px 2px rgba(0,0,0,0.5)`  |
| `--btc-elevation-3` | `0 12px 32px 3px rgba(0,0,0,0.6)` |
| `--btc-elevation-4` | `0 20px 48px 4px rgba(0,0,0,0.7)` |
| `--btc-elevation-5` | `0 28px 64px 6px rgba(0,0,0,0.8)` |

---

## Reglas Nombradas (Color)

| Regla                                 | Descripción                                                                                                                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **The One Voice Rule**                | Coral (`coral-600`) aparece en ≤10% de cualquier pantalla. Su rareza es la señal. No usar en badges, borders decorativos, tags, ni data-viz series.                                                                |
| **The Forest Dark Rule**              | En dark mode, Forest reemplaza a Neutral para todas las superficies (app, surface, raised). Neutral solo vive en bordes strong y texto muted. Evita "gris oscuro genérico" y da identidad de marca al tema oscuro. |
| **The Status Color Reservation Rule** | Success/Warning/Error/Info son colores de _estado_, nunca de _serie_. Una gráfica nunca usa success como "serie 4". Cada estado viaja con icono + label, nunca solo color.                                         |
| **The Neutral Warm Bridge Rule**      | Neutral Warm es la única familia que sirve a ambos temas sin cambio de hue. Light lo usa para superficies; dark lo usa para texto muted y bordes strong. Esta continuidad reduce cognitive load cross-theme.       |

---

## Data Visualization Palettes

Ver [`Tokens - Referencia`](/docs/tokens/referencia#data-visualization) para paletas completas:

- **Categorical (8 hues — fixed order, never cycled):** Forest, Coral, Blueprint, Yellow, Purple, Cyan, Orange, Pink
- **Sequential (9 steps — Forest, light→dark):** forest-100 → forest-900
- **Diverging (7 steps — Forest ↔ Coral, warm-200 midpoint):** forest-700 → coral-700

**CVD Validado:** Los 34 pares categóricos pasan Delta E ≥ 8 en OKLab (×100). Ver `pnpm test:storybook`.

---

## Validación Automatizada

```bash
# WCAG AA contraste (69 pares semánticos)
pnpm test:storybook

# CVD Delta E ≥ 8 (34 pares categóricos)
pnpm test:storybook

# Todo
pnpm test:static
```

**Known Limitations (documentadas, no críticas):**

- `text-muted` (light) on `bg-surface` = 4.44:1 → large text only (≥18px/14px bold)
- `text-muted` (dark) on `bg-surface` = 2.52:1 → large text only
- `text-secondary` (dark) on `bg-surface` = 3.2:1 → large text only
- Bordes decorativos por debajo de 3:1 → no críticos, documentados

---

## Referencias

- `tokens.css` — Fuente de verdad (primitivas + semánticos + aliases)
- [`Tokens - Referencia`](/docs/tokens/referencia) — Referencia completa auto-generada
- [`Design#colors`](/docs/design#colors) — Especificación canónica sección Colors
- [Portal — documentación viva](/docs/fundamentos/color) — Documentación viva con swatches interactivos
