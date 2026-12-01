---
title: '02 · Fundamentos — Tipografía'
sidebar_label: '02 · Fundamentos — Tipografía'
---

# 02 · Fundamentos — Tipografía

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css`, `globals.css` (@theme inline), `TOKENS.md`, `DESIGN.md`

---

## Visión General

Sistema tipográfico **fluid by default** — todas las escalas usan `clamp()` mobile-first. No hay breakpoints tipográficos; el viewport hace el trabajo. Base: 16px = 1rem. Mínimo body: `text-sm` (0.875rem = 14px).

```css
/* tokens.css — Familias */
--btc-font-sans:
  'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto,
  'Helvetica Neue', Arial, sans-serif;
--btc-font-mono:
  'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas,
  'Liberation Mono', monospace;
--btc-font-display: 'Space Grotesk', 'Inter', system-ui, sans-serif;

/* Font weights */
--btc-font-weight-normal: 400;
--btc-font-weight-medium: 500;
--btc-font-weight-semibold: 600;
--btc-font-weight-bold: 700;
--btc-font-weight-extrabold: 800;

/* Font feature settings */
--btc-font-feature-sans:
  'cv11', 'ss01'; /* Inter: tabular nums, stylistic set 1 */
--btc-font-feature-mono: 'zero'; /* JetBrains Mono: slashed zero */

/* Line heights (leading) */
--btc-leading-none: 1;
--btc-leading-tight: 1.1;
--btc-leading-snug: 1.25;
--btc-leading-normal: 1.5;
--btc-leading-relaxed: 1.625;
--btc-leading-loose: 2;

/* Letter spacing (tracking) */
--btc-tracking-tighter: -0.05em;
--btc-tracking-tight: -0.025em;
--btc-tracking-normal: 0;
--btc-tracking-wide: 0.025em;
--btc-tracking-wider: 0.05em;
--btc-tracking-widest: 0.1em;
```

---

## Escalas Semánticas Completas (Fluid `clamp`)

Cada escala incluye: **size + leading + weight + tracking** (y font-family donde aplica).

| Token                   | Size (clamp)                                   | Leading | Weight | Tracking           | Font Family    | Uso                                             |
| ----------------------- | ---------------------------------------------- | ------- | ------ | ------------------ | -------------- | ----------------------------------------------- |
| `--btc-text-display-*`  | `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`         | 1.11    | 800    | -0.035em           | Space Grotesk  | Hero marketing, landing                         |
| `--btc-text-h1-*`       | `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`    | 1.2     | 700    | -0.02em            | Inter          | 1 por vista (página, dashboard, modal)          |
| `--btc-text-h2-*`       | `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`       | 1.25    | 600    | -0.01em            | Inter          | Secciones, sidebar groups, card headers         |
| `--btc-text-h3-*`       | `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)` | 1.35    | 600    | 0                  | Inter          | Subsecciones, widget titles, table headers      |
| `--btc-text-h4-*`       | `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`  | 1.4     | 600    | 0                  | Inter          | Cards, list items, form legends                 |
| `--btc-text-body-l-*`   | `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`  | 1.6     | 400    | 0                  | Inter          | Texto largo — descripciones, help, empty states |
| `--btc-text-body-*`     | `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)` | 1.55    | 400    | 0                  | Inter          | **Base** — párrafos, labels, table cells        |
| `--btc-text-control-*`  | `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`  | 1.4     | 600    | 0                  | Inter          | Botones, inputs, selects, action labels         |
| `--btc-text-caption-*`  | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | 1.35    | 500    | 0                  | Inter          | Metadata, timestamps, row counts, badges        |
| `--btc-text-overline-*` | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | 1.45    | 600    | 0.08em (uppercase) | Inter          | Section tags, category labels, nav pills        |
| `--btc-text-mono-*`     | `clamp(0.75rem, 0.75rem, 0.8125rem)`           | 1.5     | 500    | 0                  | JetBrains Mono | Código inline, IDs, tokens, hash, CLI output    |

---

## Mapeo a Tailwind v4 (@theme inline en `globals.css`)

```css
@theme inline {
  /* Familias */
  --font-btc-sans: var(--btc-font-sans);
  --font-btc-mono: var(--btc-font-mono);
  --font-btc-display: var(--btc-font-display);

  /* Font feature settings */
  --font-feature-btc-sans: var(--btc-font-feature-sans);
  --font-feature-btc-mono: var(--btc-font-feature-mono);

  /* Pesos → font-weight-btc-* */
  --font-weight-btc-normal: var(--btc-font-weight-normal);
  --font-weight-btc-medium: var(--btc-font-weight-medium);
  --font-weight-btc-semibold: var(--btc-font-weight-semibold);
  --font-weight-btc-bold: var(--btc-font-weight-bold);
  --font-weight-btc-extrabold: var(--btc-font-weight-extrabold);

  /* Line heights → leading-btc-* */
  --leading-btc-none: var(--btc-leading-none);
  --leading-btc-tight: var(--btc-leading-tight);
  --leading-btc-snug: var(--btc-leading-snug);
  --leading-btc-normal: var(--btc-leading-normal);
  --leading-btc-relaxed: var(--btc-leading-relaxed);
  --leading-btc-loose: var(--btc-leading-loose);

  /* Letter spacing → tracking-btc-* */
  --tracking-btc-tighter: var(--btc-tracking-tighter);
  --tracking-btc-tight: var(--btc-tracking-tight);
  --tracking-btc-normal: var(--btc-tracking-normal);
  --tracking-btc-wide: var(--btc-tracking-wide);
  --tracking-btc-wider: var(--btc-tracking-wider);
  --tracking-btc-widest: var(--btc-tracking-widest);

  /* Escalas semánticas completas → text-btc-* */
  --text-btc-display: var(--btc-text-display-size);
  --text-btc-display--leading: var(--btc-text-display-leading);
  --text-btc-display--weight: var(--btc-text-display-weight);
  --text-btc-display--tracking: var(--btc-text-display-tracking);
  /* ... h1, h2, h3, h4, body-l, body, control, caption, overline, mono */
}
```

---

## Utilidades CSS Disponibles (globals.css @layer utilities)

```css
/* Font families */
.font-btc-sans {
  font-family: var(--font-btc-sans);
}
.font-btc-mono {
  font-family: var(--font-btc-mono);
}
.font-btc-display {
  font-family: var(--font-btc-display);
}

/* Font feature settings (aplicados a las familias base) */
.font-btc-sans {
  font-feature-settings: var(--font-feature-btc-sans);
}
.font-btc-mono {
  font-feature-settings: var(--font-feature-btc-mono);
}

/* Font weights */
.font-btc-normal {
  font-weight: var(--font-weight-btc-normal);
}
.font-btc-medium {
  font-weight: var(--font-weight-btc-medium);
}
.font-btc-semibold {
  font-weight: var(--font-weight-btc-semibold);
}
.font-btc-bold {
  font-weight: var(--font-weight-btc-bold);
}
.font-btc-extrabold {
  font-weight: var(--font-weight-btc-extrabold);
}

/* Line heights */
.leading-btc-none {
  line-height: var(--leading-btc-none);
}
.leading-btc-tight {
  line-height: var(--leading-btc-tight);
}
.leading-btc-snug {
  line-height: var(--leading-btc-snug);
}
.leading-btc-normal {
  line-height: var(--leading-btc-normal);
}
.leading-btc-relaxed {
  line-height: var(--leading-btc-relaxed);
}
.leading-btc-loose {
  line-height: var(--leading-btc-loose);
}

/* Letter spacing */
.tracking-btc-tighter {
  letter-spacing: var(--tracking-btc-tighter);
}
.tracking-btc-tight {
  letter-spacing: var(--tracking-btc-tight);
}
.tracking-btc-normal {
  letter-spacing: var(--tracking-btc-normal);
}
.tracking-btc-wide {
  letter-spacing: var(--tracking-btc-wide);
}
.tracking-btc-wider {
  letter-spacing: var(--tracking-btc-wider);
}
.tracking-btc-widest {
  letter-spacing: var(--tracking-btc-widest);
}

/* Font variant numeric → tablas */
.font-btc-tabular {
  font-variant-numeric: var(--font-variant-numeric-btc-tabular);
}

/* Escalas semánticas completas (size + leading + weight + tracking + family) */
.text-btc-display {
  /* display */
}
.text-btc-h1 {
  /* h1 */
}
.text-btc-h2 {
  /* h2 */
}
.text-btc-h3 {
  /* h3 */
}
.text-btc-h4 {
  /* h4 */
}
.text-btc-body-l {
  /* body-l */
}
.text-btc-body {
  /* body */
}
.text-btc-control {
  /* control */
}
.text-btc-caption {
  /* caption */
}
.text-btc-overline {
  /* overline */
}
.text-btc-mono {
  /* mono */
}
```

---

## Reglas Nombradas (Tipografía)

| Regla                           | Descripción                                                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **The Fluid-First Rule**        | Todas las escalas usan `clamp()` mobile-first. No hay breakpoints tipográficos — el viewport hace el trabajo. Elimina `text-lg md:text-xl` en favor de tokens semánticos. |
| **The Mono-for-Technical Rule** | JetBrains Mono _solo_ para contenido técnico (código, IDs, tokens, CLI). Nunca para labels, buttons, o body text. Inter 600 cubre "control/label" con mejor legibilidad.  |
| **The Single Display Rule**     | Space Grotesk = Display only. Si no es hero marketing/landing, usa Inter H1. Evita "dos display faces compitiendo".                                                       |
| **Font Feature Settings**       | Inter: `cv11` (tabular nums) + `ss01` (stylistic set). JetBrains Mono: `zero` (slashed zero). Aplicados globalmente vía `@layer base` en globals.css.                     |
| **Tabular Numbers**             | Usar `.font-btc-tabular` (o `font-variant-numeric: tabular-nums lining-nums`) en tablas, métricas, data grids.                                                            |

---

## Next.js Font Helpers (`src/lib/fonts`)

```typescript
// CLS prevention con métricas calculadas por next/font
import { getFontSans, getFontMono, getFontDisplay } from "@buildertechco/ui/lib/fonts";

const sans = getFontSans();   // Inter    → variable CSS --btc-font-sans
const mono = getFontMono();   // JetBrains Mono → --btc-font-mono
const display = getFontDisplay(); // Space Grotesk → --btc-font-display

// layout.tsx (App Router)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

**Variables CSS que alimentan los tokens:**

- `--btc-font-sans` → Inter (subsets latin/latin-ext, pesos 400–800, `display: swap`)
- `--btc-font-mono` → JetBrains Mono (pesos 400–600)
- `--btc-font-display` → Space Grotesk (sin preload; solo cuando se usa)

`getFontSans()`, `getFontMono()` y `getFontDisplay()` devuelven `{ variable, className, style }`. Este subpath solo aplica a apps Next.js (`next >= 14`, peer opcional) y no se exporta desde el barrel raíz.

---

## Convención de Nombres (Tokens)

| Capa                      | Prefijo                                             | Ejemplo                      |
| ------------------------- | --------------------------------------------------- | ---------------------------- |
| Escala semántica completa | `--btc-text-<role>-size\|leading\|weight\|tracking` | `--btc-text-body-size`       |
| Línea base (leading)      | `--btc-leading-<name>`                              | `--btc-leading-normal`       |
| Tracking                  | `--btc-tracking-<name>`                             | `--btc-tracking-tight`       |
| Font family               | `--btc-font-<role>`                                 | `--btc-font-sans`            |
| Font weight               | `--btc-font-weight-<name>`                          | `--btc-font-weight-semibold` |
| Font feature              | `--btc-font-feature-<family>`                       | `--btc-font-feature-sans`    |

---

## Validación

- **Mínimo body:** `text-sm` (0.875rem = 14px) — enforced por `clamp()` en `--btc-text-body-size`
- **Contraste:** Verificado en `pnpm test:storybook` (pares semánticos texto/fondo)
- **CLS Prevention:** `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` en Next.js font helpers

---

## Referencias

- `tokens.css` — Fuente de verdad (líneas 154-260 aprox)
- `globals.css` — `@theme inline` + `@layer utilities` (líneas 119-300 aprox)
- [`Tokens - Referencia`](/docs/tokens/referencia#typography) — Referencia completa auto-generada
- [`Design`](/docs/design#typography) — Especificación canónica sección Typography
- `src/lib/fonts` — Next.js font helpers con CLS prevention
- [Portal — documentación viva](/docs/fundamentos/tipografia) — Documentación viva con ejemplos interactivos
