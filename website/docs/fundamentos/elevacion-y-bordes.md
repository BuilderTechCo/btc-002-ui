---
title: '02 · Fundamentos — Elevación y Bordes'
sidebar_label: '02 · Fundamentos — Elevación y Bordes'
---

# 02 · Fundamentos — Elevación y Bordes

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css`, `TOKENS.md`, `DESIGN.md`

---

## Elevación — Shadow Vocabulary

**Filosofía:** Tonal layering + sombras semánticas. Light usa `rgba(neutral-950, 0.05–0.15)`; Dark usa `rgba(forest-950, 0.2–0.5)`. No hay "shadows decorativos" — cada elevación tiene propósito semántico.

### Light Theme (warm-950-rgb = 14, 18, 16)

| Token               | Valor                             | Propósito Semántico                                   |
| ------------------- | --------------------------------- | ----------------------------------------------------- |
| `--btc-elevation-0` | `none`                            | **Flat by default** — superficies en reposo           |
| `--btc-elevation-1` | `0 1px 2px rgba(14,18,16,0.1)`    | Separación sutil — cards en hover, dropdowns abiertos |
| `--btc-elevation-2` | `0 4px 12px rgba(14,18,16,0.14)`  | **Default card shadow** — surface sobre app           |
| `--btc-elevation-3` | `0 12px 32px rgba(14,18,16,0.18)` | Dropdowns, popovers, tooltips complejos               |
| `--btc-elevation-4` | `0 20px 48px rgba(14,18,16,0.22)` | Modales, drawers, sidebars persistentes               |
| `--btc-elevation-5` | `0 28px 64px rgba(14,18,16,0.26)` | Toasts, notifications, overlay crítico                |

### Dark Theme (forest-950-rgb = 17, 36, 31)

| Token               | Valor                             | Propósito Semántico     |
| ------------------- | --------------------------------- | ----------------------- |
| `--btc-elevation-0` | `none`                            | **Flat by default**     |
| `--btc-elevation-1` | `0 1px 2px 1px rgba(0,0,0,0.4)`   | Separación sutil        |
| `--btc-elevation-2` | `0 4px 12px 2px rgba(0,0,0,0.5)`  | **Default card shadow** |
| `--btc-elevation-3` | `0 12px 32px 3px rgba(0,0,0,0.6)` | Dropdowns, popovers     |
| `--btc-elevation-4` | `0 20px 48px 4px rgba(0,0,0,0.7)` | Modales, drawers        |
| `--btc-elevation-5` | `0 28px 64px 6px rgba(0,0,0,0.8)` | Toasts, overlay crítico |

### Mapeo Tailwind v4 (@theme inline)

```css
@theme inline {
  --shadow-btc-1: var(--btc-elevation-1);
  --shadow-btc-2: var(--btc-elevation-2);
  --shadow-btc-3: var(--btc-elevation-3);
  --shadow-btc-4: var(--btc-elevation-4);
  --shadow-btc-5: var(--btc-elevation-5);
}
```

**Utilidades:** `shadow-btc-1` ... `shadow-btc-5`

---

## Reglas Nombradas (Elevación)

| Regla                        | Descripción                                                                                                                                          |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **The Flat-By-Default Rule** | Superficies son planas en reposo. Sombras aparecen solo como respuesta a estado (hover, elevation, focus, modal). No hay "card con sombra siempre".  |
| **The Semantic-RGBA Rule**   | Sombras usan `rgba(token-rgb, alpha)` — `neutral-950-rgb` en light, `forest-950-rgb` en dark. Garantiza coherencia cross-theme sin duplicar valores. |

---

## Bordes — Border System

### Border Radius Scale

| Token               | Valor   | Uso                                                   |
| ------------------- | ------- | ----------------------------------------------------- |
| `--btc-radius-xs`   | `2px`   | Badges, pills, chips, toast corners                   |
| `--btc-radius-sm`   | `4px`   | Inputs, selects, buttons xs/sm, tooltip               |
| `--btc-radius-md`   | `8px`   | **Default** — buttons md/lg, cards, dialogs, popovers |
| `--btc-radius-lg`   | `12px`  | Modales grandes, sheet, drawer                        |
| `--btc-radius-xl`   | `16px`  | Hero sections, marketing containers                   |
| `--btc-radius-2xl`  | `24px`  | Marketing hero, empty state illustrations             |
| `--btc-radius-full` | `999px` | Avatars, pills, progress rings, floating action       |

### Border Width & Color

| Tipo         | Ancho | Color (Semantic Token)            | Uso                                          |
| ------------ | ----- | --------------------------------- | -------------------------------------------- |
| **Hairline** | `1px` | `border-subtle`, `border-default` | Default para cards, inputs, tables, dividers |
| **Strong**   | `2px` | `border-strong`, `border-focus`   | Focus rings, error states, selected states   |

**Colores Semánticos (Light):**

- `--btc-border-subtle`: `#E3E6DE` (warm-200)
- `--btc-border-default`: `#B7BEB6` (warm-300)
- `--btc-border-strong`: `#8E9890` (warm-400)
- `--btc-border-focus`: `#C24229` (coral-600)

**Colores Semánticos (Dark):**

- `--btc-border-subtle`: `#29493F` (forest-700)
- `--btc-border-default`: `#365A4E` (forest-600)
- `--btc-border-strong`: `#3C4540` (warm-700)
- `--btc-border-focus`: `#FF8364` (coral-400)

### Mapeo Tailwind v4 (@theme inline)

```css
@theme inline {
  /* Radios → rounded-btc-* */
  --radius-btc-xs: var(--btc-radius-xs);
  --radius-btc-sm: var(--btc-radius-sm);
  --radius-btc-md: var(--btc-radius-md);
  --radius-btc-lg: var(--btc-radius-lg);
  --radius-btc-xl: var(--btc-radius-xl);
  --radius-btc-2xl: var(--btc-radius-2xl);
  --radius-btc-full: var(--btc-radius-full);

  /* Bordes → border-btc-* */
  --color-btc-border-subtle: var(--btc-border-subtle);
  --color-btc-border-default: var(--btc-border-default);
  --color-btc-border-strong: var(--btc-border-strong);
  --color-btc-border-focus: var(--btc-border-focus);
}
```

**Utilidades:** `rounded-btc-*`, `border-btc-subtle`, `border-btc-default`, `border-btc-strong`, `border-btc-focus`

---

## Reglas Nombradas (Bordes y Radios)

| Regla                        | Descripción                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **The 8px Default Rule**     | `md` (8px) es el radius por defecto para todo componente interactivo. Excepciones documentadas: xs/sm para dense, lg+ para marketing. |
| **The No-Pill-Default Rule** | `full` (999px) solo para avatars, pills, FABs. Botones, inputs, cards usan `md`. Pills son un _variant_, no el default.               |
| **Semantic Border Colors**   | Nunca hardcodear colores de borde. Usar `border-subtle`, `border-default`, `border-strong`, `border-focus` — responden a theme.       |
| **Hairline by Default**      | 1px es el ancho por defecto. 2px solo para focus/error/selected.                                                                      |

---

## Focus Ring

```css
--btc-focus-ring-width: 2px;
--btc-focus-ring-offset: 2px;
--btc-focus-ring-color: var(--btc-border-focus); /* theme-aware */
```

**Global (globals.css @layer base):**

```css
:focus-visible {
  outline: var(--btc-focus-ring-width) solid var(--btc-border-focus);
  outline-offset: var(--btc-focus-ring-offset);
}
```

---

## Outline / Ghost Button Variants

Ver [`Tokens - Referencia`](/docs/tokens/referencia#outline--ghost-variants) para tokens completos light/dark.

| Variante            | Light                                                        | Dark                                                         |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **Primary Outline** | `border-coral-600 text-coral-600` hover→`bg-coral-600/10`    | `border-coral-600 text-coral-400` hover→`bg-coral-600/15`    |
| **Info Outline**    | `border-blue-700 text-blue-700` hover→`bg-blue-700/10`       | `border-blue-400 text-blue-400` hover→`bg-blue-400/15`       |
| **Danger Outline**  | `border-hazard-700 text-hazard-700` hover→`bg-hazard-700/10` | `border-hazard-400 text-hazard-400` hover→`bg-hazard-400/15` |
| **Ghost**           | `text-primary` hover→`bg-raised`                             | `text-secondary` hover→`bg-raised`                           |

---

## Referencias

- `tokens.css` — Elevación (líneas 223-232, 291-300), Radios (líneas 140-146), Bordes (líneas 193-200, 261-268), Focus (líneas 106-112)
- [`Tokens - Referencia`](/docs/tokens/referencia#elevation--shadows) — Referencia completa auto-generada
- [`Design#elevation--depth`](/docs/design#elevation--depth) — Especificación canónica sección Elevation & Depth
- [`Design#shapes`](/docs/design#shapes) — Especificación canónica sección Shapes
- [Portal — documentación viva](/docs/fundamentos/elevacion-y-bordes) — Documentación viva con shadow samples light/dark
