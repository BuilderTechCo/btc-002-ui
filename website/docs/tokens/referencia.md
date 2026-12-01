---
title: Referencia de tokens
sidebar_label: Referencia de tokens
---

# Referencia de tokens

La fuente canónica es [`src/styles/tokens.css`](https://github.com/BuilderTechCo/btc-002-ui/blob/develop/src/styles/tokens.css). `globals.css` la importa y publica utilidades `btc-*` mediante `@theme static` + `@theme inline`.

## Estructura

```text
tokens.css
├── :root
│   ├── Primitivas: forest, coral, warm, canvas, surface, blueprint, caution, hazard
│   ├── Escala de espaciado: --btc-space-0 … --btc-space-24
│   ├── Radios: --btc-radius-none … --btc-radius-full
│   ├── Iconografía: --btc-icon-size-* y --btc-icon-stroke-*
│   ├── Tipografía fluida: --btc-text-*, --btc-font-*, --btc-leading-*, --btc-tracking-*
│   ├── Movimiento: --btc-duration-*, --btc-ease-*
│   ├── Capas: --btc-z-*
│   ├── Foco: --btc-focus-ring-*
│   └── Roles semánticos light
├── [data-theme="dark"] → roles semánticos dark
└── Aliases legacy de compatibilidad (deprecados)
```

## Convención de nombres

| Segmento                          | Significado                          |
| :-------------------------------- | :----------------------------------- |
| `--btc-color-<familia>-<paso>`    | Primitiva de color (50–950)          |
| `--btc-<rol>`                     | Rol semántico independiente del tema |
| `--btc-space-<n>`                 | Paso de espaciado                    |
| `--btc-radius-<nombre>`           | Radio                                |
| `--btc-text-<escala>-<propiedad>` | Tipografía                           |
| `--btc-elevation-<n>`             | Sombra                               |
| `--btc-z-<capa>`                  | z-index                              |

## Uso en CSS y React

```css
.mi-panel {
  background: var(--btc-bg-surface);
  color: var(--btc-text-primary);
  border-radius: var(--btc-radius-md);
  padding: var(--btc-space-4);
}
```

```tsx
<div className='bg-btc-surface text-btc-text-primary rounded-btc-md p-btc-4'>
  Panel
</div>
```

## Compatibilidad

Los alias legacy sin `--btc-color-` (por ejemplo `--forest-700`, `--coral-600`) permanecen en `tokens.css` para no romper consumidores. Están marcados como deprecados y deben sustituirse por nombres canónicos.

## Checks

- `pnpm check:design` valida que `src/` use solo tokens y utilidades `btc-*`, escalas y curvas definidas.
- `pnpm test:static` verifica tipos, lint, contrato de exports y contrato de documentación.
- Los scripts `check:contrast` y `check:cvd` que aparecen en la documentación de referencia no existen en este repositorio; su estado se registra en [pendientes](../estado-migracion.md).

---

## Data Visualization

### Paletas Categóricas (8 hues — orden fijo, nunca ciclar)

| Índice | Familia   | Token Base                  | Light (primitiva) | Dark (primitiva) | Uso                     |
| ------ | --------- | --------------------------- | ----------------- | ---------------- | ----------------------- |
| 1      | Forest    | `--btc-color-forest-500`    | `#57756A`         | `#57756A`        | Serie 1, success states |
| 2      | Coral     | `--btc-color-coral-500`     | `#E84B29`         | `#FF8364`        | Serie 2, action/brand   |
| 3      | Blueprint | `--btc-color-blueprint-500` | `#3B82F6`         | `#60A5FA`        | Serie 3, info states    |
| 4      | Yellow    | `--btc-color-caution-500`   | `#F59E0B`         | `#FBBF24`        | Serie 4, warning        |
| 5      | Purple    | `--btc-color-purple-500`    | `#A855F7`         | `#C084FC`        | Serie 5                 |
| 6      | Cyan      | `--btc-color-cyan-500`      | `#06B6D4`         | `#22D3EE`        | Serie 6                 |
| 7      | Orange    | `--btc-color-orange-500`    | `#F97316`         | `#FB923C`        | Serie 7                 |
| 8      | Pink      | `--btc-color-pink-500`      | `#EC4899`         | `#F472B6`        | Serie 8                 |

**Regla:** El orden es fijo. No ciclar ni reordenar por gráfico. Cada índice tiene identidad semántica.

### Paletas Secuenciales (9 pasos — Forest, light → dark)

```css
/* Light: forest-100 → forest-900 */
--btc-viz-seq-forest-1: var(--btc-color-forest-100); /* #E1E8E5 */
--btc-viz-seq-forest-2: var(--btc-color-forest-200); /* #BDCAC4 */
--btc-viz-seq-forest-3: var(--btc-color-forest-300); /* #9AACA5 */
--btc-viz-seq-forest-4: var(--btc-color-forest-400); /* #789087 */
--btc-viz-seq-forest-5: var(--btc-color-forest-500); /* #57756A */
--btc-viz-seq-forest-6: var(--btc-color-forest-600); /* #365A4E */
--btc-viz-seq-forest-7: var(--btc-color-forest-700); /* #29493F */
--btc-viz-seq-forest-8: var(--btc-color-forest-800); /* #1D3931 */
--btc-viz-seq-forest-9: var(--btc-color-forest-900); /* #152B25 */
```

### Paletas Divergentes (7 pasos — Forest ↔ Coral, warm-200 midpoint)

```css
--btc-viz-div-1: var(--btc-color-forest-700); /* #29493F */
--btc-viz-div-2: var(--btc-color-forest-500); /* #57756A */
--btc-viz-div-3: var(--btc-color-forest-300); /* #9AACA5 */
--btc-viz-div-4: var(--btc-color-warm-200); /* #E3E6DE */
(midpoint)--btc-viz-div-5: var(--btc-color-coral-300); /* #FFA68D */
--btc-viz-div-6: var(--btc-color-coral-500); /* #E84B29 */
--btc-viz-div-7: var(--btc-color-coral-700); /* #A83422 */
```

### Validación CVD (Delta E ≥ 8 en OKLab ×100)

`pnpm check:cvd` simula protanopia, deuteranopia y tritanopia (Machado, severidad 0.6) y exige ΔE ≥ 8 en los 28 pares de `--btc-viz-cat-*`. Ver [Estado de Migración](../estado-migracion.md#fuente-de-verdad).

---

## Typography

### Familias

| Token                | Valor                                                                                                     | Uso                      |
| -------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ |
| `--btc-font-sans`    | `Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif` | **Workhorse** — todo UI  |
| `--btc-font-mono`    | `JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace`             | Código, IDs, tokens, CLI |
| `--btc-font-display` | `Space Grotesk, Inter, system-ui, sans-serif`                                                             | Hero marketing only      |

### Pesos

| Token                         | Valor | Utilidad             |
| ----------------------------- | ----- | -------------------- |
| `--btc-font-weight-normal`    | 400   | `font-btc-normal`    |
| `--btc-font-weight-medium`    | 500   | `font-btc-medium`    |
| `--btc-font-weight-semibold`  | 600   | `font-btc-semibold`  |
| `--btc-font-weight-bold`      | 700   | `font-btc-bold`      |
| `--btc-font-weight-extrabold` | 800   | `font-btc-extrabold` |

### Line Heights (Leading)

| Token                   | Valor | Utilidad              |
| ----------------------- | ----- | --------------------- |
| `--btc-leading-none`    | 1     | `leading-btc-none`    |
| `--btc-leading-tight`   | 1.1   | `leading-btc-tight`   |
| `--btc-leading-snug`    | 1.25  | `leading-btc-snug`    |
| `--btc-leading-normal`  | 1.5   | `leading-btc-normal`  |
| `--btc-leading-relaxed` | 1.625 | `leading-btc-relaxed` |
| `--btc-leading-loose`   | 2     | `leading-btc-loose`   |

### Letter Spacing (Tracking)

| Token                    | Valor    | Utilidad               |
| ------------------------ | -------- | ---------------------- |
| `--btc-tracking-tighter` | -0.05em  | `tracking-btc-tighter` |
| `--btc-tracking-tight`   | -0.025em | `tracking-btc-tight`   |
| `--btc-tracking-normal`  | 0        | `tracking-btc-normal`  |
| `--btc-tracking-wide`    | 0.025em  | `tracking-btc-wide`    |
| `--btc-tracking-wider`   | 0.05em   | `tracking-btc-wider`   |
| `--btc-tracking-widest`  | 0.1em    | `tracking-btc-widest`  |

### Escalas Semánticas Completas (Fluid `clamp`)

| Token                   | Size (clamp)                                   | Leading | Weight | Tracking       | Font Family    | Uso                                             |
| ----------------------- | ---------------------------------------------- | ------- | ------ | -------------- | -------------- | ----------------------------------------------- |
| `--btc-text-display-*`  | `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`         | 1.11    | 800    | -0.035em       | Space Grotesk  | Hero marketing, landing                         |
| `--btc-text-h1-*`       | `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`    | 1.2     | 700    | -0.02em        | Inter          | 1 por vista (página, dashboard, modal)          |
| `--btc-text-h2-*`       | `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`       | 1.25    | 600    | -0.01em        | Inter          | Secciones, sidebar groups, card headers         |
| `--btc-text-h3-*`       | `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)` | 1.35    | 600    | 0              | Inter          | Subsecciones, widget titles, table headers      |
| `--btc-text-h4-*`       | `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`  | 1.4     | 600    | 0              | Inter          | Cards, list items, form legends                 |
| `--btc-text-body-l-*`   | `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`  | 1.6     | 400    | 0              | Inter          | Texto largo — descripciones, help, empty states |
| `--btc-text-body-*`     | `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)` | 1.55    | 400    | 0              | Inter          | **Base** — párrafos, labels, table cells        |
| `--btc-text-control-*`  | `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`  | 1.4     | 600    | 0              | Inter          | Botones, inputs, selects, action labels         |
| `--btc-text-caption-*`  | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | 1.35    | 500    | 0              | Inter          | Metadata, timestamps, row counts, badges        |
| `--btc-text-overline-*` | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | 1.45    | 600    | 0.08em (upper) | Inter          | Section tags, category labels, nav pills        |
| `--btc-text-mono-*`     | `clamp(0.75rem, 0.75rem, 0.8125rem)`           | 1.5     | 500    | 0              | JetBrains Mono | Código inline, IDs, tokens, hash, CLI output    |

**Utilidades Tailwind v4:** `text-btc-display`, `text-btc-h1` … `text-btc-h4`, `text-btc-body-l`, `text-btc-body`, `text-btc-control`, `text-btc-caption`, `text-btc-overline`, `text-btc-mono` (incluyen size + leading + weight + tracking + family).

### Reglas Nombradas

| Regla                           | Descripción                                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **The Fluid-First Rule**        | Todas las escalas usan `clamp()` mobile-first. No hay breakpoints tipográficos — el viewport hace el trabajo.       |
| **The Mono-for-Technical Rule** | JetBrains Mono _solo_ para contenido técnico (código, IDs, tokens, CLI). Nunca para labels, buttons, o body text.   |
| **The Single Display Rule**     | Space Grotesk = Display only. Si no es hero marketing/landing, usa Inter H1. Evita "dos display faces compitiendo". |

---

## Motion

### Duraciones

| Token                 | Valor | Uso                                               |
| --------------------- | ----- | ------------------------------------------------- |
| `--btc-duration-fast` | 120ms | Micro-interacciones: hover, focus, tap            |
| `--btc-duration-base` | 160ms | Transiciones estándar: dropdowns, tooltips, tabs  |
| `--btc-duration-slow` | 240ms | Transiciones complejas: modales, drawers, sidebar |

### Easings

| Token                   | Valor                             | Uso                                 |
| ----------------------- | --------------------------------- | ----------------------------------- |
| `--btc-ease-standard`   | `cubic-bezier(0.2, 0, 0, 1)`      | Material standard — salida suave    |
| `--btc-ease-emphasized` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | Entrada dramática — modales, toasts |

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --btc-motion-duration-multiplier: 0.01; /* Efectivamente instant */
    --btc-motion-easing: linear;
  }
}
```

Todas las transiciones/animaciones que usan `var(--btc-motion-duration-multiplier)` y `var(--btc-motion-easing)` responden automáticamente.

### Transiciones Permitidas (Tokenizadas)

| Token                        | Propiedades CSS                                                              |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `--btc-transition-colors`    | `color, background-color, border-color, text-decoration-color, fill, stroke` |
| `--btc-transition-opacity`   | `opacity`                                                                    |
| `--btc-transition-transform` | `transform`                                                                  |
| `--btc-transition-shadow`    | `box-shadow`                                                                 |

**Regla:** Nunca usar `transition: all`. Solo propiedades tokenizadas.

### Animaciones Nombradas (globals.css @layer utilities)

| Animación                | Keyframes            | Duración Default | Easing Default |
| ------------------------ | -------------------- | ---------------- | -------------- |
| `animate-fade-in`        | `btc-fade-in`        | `base` (160ms)   | `standard`     |
| `animate-fade-out`       | `btc-fade-out`       | `fast` (120ms)   | `standard`     |
| `animate-slide-up`       | `btc-slide-up`       | `base` (160ms)   | `standard`     |
| `animate-slide-down`     | `btc-slide-down`     | `base` (160ms)   | `standard`     |
| `animate-slide-in-left`  | `btc-slide-in-left`  | `base` (160ms)   | `standard`     |
| `animate-slide-in-right` | `btc-slide-in-right` | `base` (160ms)   | `standard`     |
| `animate-scale-in`       | `btc-scale-in`       | `fast` (120ms)   | `standard`     |

### Guía de Uso por Componente

| Componente              | Duración       | Easing       | Propiedades                |
| ----------------------- | -------------- | ------------ | -------------------------- |
| Button hover/active     | `fast` (120ms) | `standard`   | colors, shadow             |
| Input focus             | `fast` (120ms) | `standard`   | colors, shadow, border     |
| Dropdown open/close     | `base` (160ms) | `standard`   | opacity, transform, shadow |
| Tooltip show/hide       | `fast` (120ms) | `standard`   | opacity, transform         |
| Modal/Dialog            | `slow` (240ms) | `emphasized` | opacity, transform, shadow |
| Sidebar collapse/expand | `slow` (240ms) | `standard`   | width, transform           |
| Toast enter/exit        | `base` (160ms) | `emphasized` | opacity, transform, shadow |
| Tab switch              | `fast` (120ms) | `standard`   | opacity                    |
| Table row hover         | `fast` (120ms) | `standard`   | background-color           |

---

## Spacing

### Escala Base 4px

| Token            | Valor | Rem     | Uso Típico                               |
| ---------------- | ----- | ------- | ---------------------------------------- |
| `--btc-space-0`  | 0px   | 0       | Reset                                    |
| `--btc-space-1`  | 4px   | 0.25rem | Gap interno denso, badges                |
| `--btc-space-2`  | 8px   | 0.5rem  | Gap entre elementos, padding chips       |
| `--btc-space-3`  | 12px  | 0.75rem | Padding badge/chip, gap grupos           |
| `--btc-space-4`  | 16px  | 1rem    | **Padding horizontal controles**, gap md |
| `--btc-space-5`  | 20px  | 1.25rem | Padding generoso                         |
| `--btc-space-6`  | 24px  | 1.5rem  | **Gap entre grupos**, padding cards      |
| `--btc-space-7`  | 28px  | 1.75rem | —                                        |
| `--btc-space-8`  | 32px  | 2rem    | **Padding secciones**, container         |
| `--btc-space-10` | 40px  | 2.5rem  | Gap grandes entre secciones              |
| `--btc-space-12` | 48px  | 3rem    | Hero sections, layout mayor              |
| `--btc-space-16` | 64px  | 4rem    | Layout XL                                |
| `--btc-space-20` | 80px  | 5rem    | —                                        |
| `--btc-space-24` | 96px  | 6rem    | —                                        |

### Density Tokens (Solo Tablas B2B)

| Token                       | Valor | Descripción                          |
| --------------------------- | ----- | ------------------------------------ |
| `--btc-density-compact`     | 0.75  | 0.75× padding/height (tablas densas) |
| `--btc-density-comfortable` | 1     | 1× baseline (default)                |
| `--btc-density-spacious`    | 1.25  | 1.25× padding/height (espacioso)     |

**Regla:** Density tokens se aplican **solo** a tablas, data grids, list views densas. Nunca a botones, inputs, cards, spacing global.

### Layout — App Shell

| Token                                  | Valor                     |
| -------------------------------------- | ------------------------- |
| `--btc-layout-sidebar-width`           | 264px                     |
| `--btc-layout-sidebar-collapsed-width` | 76px                      |
| `--btc-layout-topbar-height`           | 64px                      |
| `--btc-layout-content-max-width`       | 1120px                    |
| `--btc-layout-content-padding`         | var(--btc-space-8) (32px) |

### Container

- **Max-width:** 1120px (`--btc-layout-content-max-width`)
- **Padding:** 32px (`--btc-layout-content-padding = space-8`)
- **Centrado:** Automático (`margin-inline: auto`)

### Reglas Nombradas

| Regla                         | Descripción                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| **The Density-Is-Local Rule** | Density tokens solo en tablas/data grids. Nunca en botones, inputs, cards, spacing base. |
| **The Container-Query Rule**  | Componentes responsivos usan `@container`, no `@media`.                                  |
| **4px Base Unit**             | Todos los spacing son múltiplos de 4px. Sin valores arbitrarios (10, 14, 20, 28 px).     |

---

## Elevation & Shadows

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

### Utilidades Tailwind v4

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

### Reglas Nombradas

| Regla                        | Descripción                                                                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **The Flat-By-Default Rule** | Superficies son planas en reposo. Sombras aparecen solo como respuesta a estado (hover, elevation, focus, modal). No hay "card con sombra siempre".        |
| **The Semantic-RGBA Rule**   | Sombras usan `rgba(token-rgb, alpha)` — `warm-950-rgb` en light, `shadow-dark-rgb` (negro) en dark. Garantiza coherencia cross-theme sin duplicar valores. |

---

## Border Radius

| Token               | Valor | Uso                                                   |
| ------------------- | ----- | ----------------------------------------------------- |
| `--btc-radius-xs`   | 2px   | Badges, pills, chips, toast corners                   |
| `--btc-radius-sm`   | 4px   | Inputs, selects, buttons xs/sm, tooltip               |
| `--btc-radius-md`   | 8px   | **Default** — buttons md/lg, cards, dialogs, popovers |
| `--btc-radius-lg`   | 12px  | Modales grandes, sheet, drawer                        |
| `--btc-radius-xl`   | 16px  | Hero sections, marketing containers                   |
| `--btc-radius-2xl`  | 24px  | Marketing hero, empty state illustrations             |
| `--btc-radius-full` | 999px | Avatars, pills, progress rings, floating action       |

### Border Width & Color

| Tipo         | Ancho | Color (Semantic Token)            | Uso                                          |
| ------------ | ----- | --------------------------------- | -------------------------------------------- |
| **Hairline** | 1px   | `border-subtle`, `border-default` | Default para cards, inputs, tables, dividers |
| **Strong**   | 2px   | `border-strong`, `border-focus`   | Focus rings, error states, selected states   |

### Utilidades Tailwind v4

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

### Reglas Nombradas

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

## Outline / Ghost Variants

Ver [`Design#components`](/docs/design#components) para especificación completa de botones.

| Variante            | Light                                                        | Dark                                                         |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **Primary Outline** | `border-coral-600 text-coral-600` hover→`bg-coral-600/10`    | `border-coral-600 text-coral-400` hover→`bg-coral-600/15`    |
| **Info Outline**    | `border-blue-700 text-blue-700` hover→`bg-blue-700/10`       | `border-blue-400 text-blue-400` hover→`bg-blue-400/15`       |
| **Danger Outline**  | `border-hazard-700 text-hazard-700` hover→`bg-hazard-700/10` | `border-hazard-400 text-hazard-400` hover→`bg-hazard-400/15` |
| **Ghost**           | `text-primary` hover→`bg-raised`                             | `text-secondary` hover→`bg-raised`                           |

**Tokens relacionados:** `--btc-border-focus`, `--btc-bg-raised`, `--btc-text-primary`, `--btc-text-secondary`
