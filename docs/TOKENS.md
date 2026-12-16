# @buildertechco/ui — Design Tokens Reference

> **Version:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Generated:** 2026-11-20  
> **Source:** `tokens.css` (single source of truth)  
> **Architecture:** 5 primitive families + semantic roles (light/dark) + legacy aliases

---

## Table of Contents

1. [Primitive Color Families](#primitive-color-families)
2. [Semantic Roles — Light Theme](#semantic-roles--light-theme)
3. [Semantic Roles — Dark Theme](#semantic-roles--dark-theme)
4. [Spacing](#spacing)
5. [Border Radius](#border-radius)
6. [Typography](#typography)
7. [Motion](#motion)
8. [Z-Index](#z-index)
9. [Elevation / Shadows](#elevation--shadows)
10. [Focus Ring](#focus-ring)
11. [Layout](#layout)
12. [Button Tokens](#button-tokens)
13. [Dialog Tokens](#dialog-tokens)
14. [Density](#density)
15. [Data Visualization](#data-visualization)
16. [Transitions](#transitions)
17. [Outline / Ghost Variants](#outline--ghost-variants)
18. [Reduced Motion](#reduced-motion)
19. [Widget Chart Tokens](#widget-chart-tokens)
20. [Legacy Aliases](#legacy-aliases)

---

## Primitive Color Families

Each family has 11 steps (50–950). Higher = darker.

### Forest (Verdes Profundos — Marca Principal / Dark Theme)

| Token                    | Hex       | Usage                                  |
| ------------------------ | --------- | -------------------------------------- |
| `--btc-color-forest-50`  | `#F4F7F5` | Lightest tint                          |
| `--btc-color-forest-100` | `#E1E8E5` | Success background (light)             |
| `--btc-color-forest-200` | `#BDCAC4` |                                        |
| `--btc-color-forest-300` | `#9AACA5` |                                        |
| `--btc-color-forest-400` | `#789087` |                                        |
| `--btc-color-forest-500` | `#57756A` | Data viz categorical                   |
| `--btc-color-forest-600` | `#365A4E` | Border default (dark)                  |
| `--btc-color-forest-700` | `#29493F` | Border subtle (dark), bg-raised (dark) |
| `--btc-color-forest-800` | `#1D3931` | bg-surface (dark)                      |
| `--btc-color-forest-900` | `#152B25` | Success background (dark)              |
| `--btc-color-forest-950` | `#11241F` | bg-app (dark), elevation RGB           |

### Coral (Terracota/Rojo — Acción Principal / CTA)

| Token                   | Hex       | Usage                                                                  |
| ----------------------- | --------- | ---------------------------------------------------------------------- |
| `--btc-color-coral-50`  | `#FFF7F4` | Lightest tint                                                          |
| `--btc-color-coral-100` | `#FFE5DC` |                                                                        |
| `--btc-color-coral-200` | `#FFC6B5` |                                                                        |
| `--btc-color-coral-300` | `#FFA68D` |                                                                        |
| `--btc-color-coral-400` | `#FF8364` | Text brand (dark), border focus (dark)                                 |
| `--btc-color-coral-500` | `#E84B29` | Action hover/pressed base                                              |
| `--btc-color-coral-600` | `#C24229` | **Primary action, brand bg, border focus (light), text brand (light)** |
| `--btc-color-coral-700` | `#A83422` | Action hover                                                           |
| `--btc-color-coral-800` | `#86291C` | Action pressed                                                         |
| `--btc-color-coral-900` | `#651F16` |                                                                        |
| `--btc-color-coral-950` | `#3A0F0B` |                                                                        |

> **WCAG Note:** `coral-600` darkened from `#E84B29` → `#C24229` to pass 4.5:1 with white text.

### Warm (Neutro Cálido — Base Light / Terreno)

| Token                  | Hex       | Usage                                                 |
| ---------------------- | --------- | ----------------------------------------------------- |
| `--btc-color-warm-50`  | `#FBFCFA` | bg-app (light), canvas-100                            |
| `--btc-color-warm-100` | `#F2F3ED` | bg-surface (light), surface-200                       |
| `--btc-color-warm-200` | `#E3E6DE` | bg-raised (light), surface-300, border subtle (light) |
| `--btc-color-warm-300` | `#B7BEB6` | border default (light), text secondary (dark)         |
| `--btc-color-warm-400` | `#8E9890` | border strong (light)                                 |
| `--btc-color-warm-500` | `#66736C` | primitiva intermedia; no se usa como text-muted       |
| `--btc-color-warm-600` | `#515B55` | text secondary (light)                                |
| `--btc-color-warm-700` | `#3C4540` | border strong (dark)                                  |
| `--btc-color-warm-800` | `#292F2C` |                                                       |
| `--btc-color-warm-900` | `#171B18` |                                                       |
| `--btc-color-warm-950` | `#0E1210` | text primary (light), elevation RGB                   |

### Canvas (Lienzo — Fondos Puros / White)

> **Canvas vs Surface:** `Canvas` = lienzo base (fondo puro / blanco real de la app). `Surface` = capas UI apiladas sobre ese lienzo (cards, paneles, elevación). No son intercambiables: `bg-app` usa Canvas (light); `bg-surface`/`bg-raised` usan Surface (light).

| Token                    | Hex       | Usage                |
| ------------------------ | --------- | -------------------- |
| `--btc-color-canvas-50`  | `#FFFFFF` | Pure white           |
| `--btc-color-canvas-100` | `#FBFCFA` | bg-app (light) alias |
| `--btc-color-canvas-200` | `#F4F6F2` |                      |
| `--btc-color-canvas-300` | `#E9ECE6` |                      |
| `--btc-color-canvas-400` | `#D8DDD5` |                      |
| `--btc-color-canvas-500` | `#BFC7BE` |                      |
| `--btc-color-canvas-600` | `#9DA89F` |                      |
| `--btc-color-canvas-700` | `#78847B` |                      |
| `--btc-color-canvas-800` | `#515D55` |                      |
| `--btc-color-canvas-900` | `#303A33` |                      |
| `--btc-color-canvas-950` | `#171F1A` |                      |

### Surface (Superficie — Capas UI / Elevación)

> Capa UI sobre Canvas: cards, paneles, dropdowns, modales. En dark, Forest asume este rol (`bg-surface = forest-800`, `bg-raised = forest-700`).

| Token                     | Hex       | Usage              |
| ------------------------- | --------- | ------------------ |
| `--btc-color-surface-50`  | `#FFFFFF` |                    |
| `--btc-color-surface-100` | `#F8F9F5` |                    |
| `--btc-color-surface-200` | `#F2F3ED` | bg-surface (light) |
| `--btc-color-surface-300` | `#E3E6DE` | bg-raised (light)  |
| `--btc-color-surface-400` | `#CDD2C9` |                    |
| `--btc-color-surface-500` | `#ADB5AA` |                    |
| `--btc-color-surface-600` | `#89938A` |                    |
| `--btc-color-surface-700` | `#68736A` |                    |
| `--btc-color-surface-800` | `#485249` |                    |
| `--btc-color-surface-900` | `#2C352E` |                    |
| `--btc-color-surface-950` | `#171E19` |                    |

### Blueprint (Azul — Informativo / Técnico)

| Token                       | Hex       | Usage                   |
| --------------------------- | --------- | ----------------------- |
| `--btc-color-blueprint-50`  | `#EFF6FF` |                         |
| `--btc-color-blueprint-100` | `#DBEAFE` | Info background (light) |
| `--btc-color-blueprint-200` | `#BFDBFE` |                         |
| `--btc-color-blueprint-300` | `#93C5FD` |                         |
| `--btc-color-blueprint-400` | `#60A5FA` | Info text (dark)        |
| `--btc-color-blueprint-500` | `#3B82F6` | Data viz categorical    |
| `--btc-color-blueprint-600` | `#2563EB` |                         |
| `--btc-color-blueprint-700` | `#1D4ED8` | Info text (light)       |
| `--btc-color-blueprint-800` | `#1E40AF` |                         |
| `--btc-color-blueprint-900` | `#1E3A8A` |                         |
| `--btc-color-blueprint-950` | `#172554` | Info background (dark)  |

### Caution / Warning (Ámbar — Advertencia/Precaución)

| Token                     | Hex       | Usage                      |
| ------------------------- | --------- | -------------------------- |
| `--btc-color-caution-50`  | `#FFFBEB` | Warning background (light) |
| `--btc-color-caution-100` | `#FEF3C7` |                            |
| `--btc-color-caution-200` | `#FDE68A` |                            |
| `--btc-color-caution-300` | `#FCD34D` |                            |
| `--btc-color-caution-400` | `#FBBF24` | Warning text (dark)        |
| `--btc-color-caution-500` | `#F59E0B` |                            |
| `--btc-color-caution-600` | `#D97706` |                            |
| `--btc-color-caution-700` | `#B45309` | Warning text (light)       |
| `--btc-color-caution-800` | `#92400E` |                            |
| `--btc-color-caution-900` | `#78350F` | Warning background (dark)  |
| `--btc-color-caution-950` | `#451A03` | Elevation RGB              |

### Hazard (Rojo — Error/Destructivo)

| Token                    | Hex       | Usage                                           |
| ------------------------ | --------- | ----------------------------------------------- |
| `--btc-color-hazard-50`  | `#FEF2F2` |                                                 |
| `--btc-color-hazard-100` | `#FEE2E2` | Error background (light)                        |
| `--btc-color-hazard-200` | `#FECACA` |                                                 |
| `--btc-color-hazard-300` | `#FCA5A5` |                                                 |
| `--btc-color-hazard-400` | `#F87171` | Error text (dark)                               |
| `--btc-color-hazard-500` | `#EF4444` |                                                 |
| `--btc-color-hazard-600` | `#DC2626` |                                                 |
| `--btc-color-hazard-700` | `#B91C1C` | Error text (light) — **5.9:1 on hazard-100 ✅** |
| `--btc-color-hazard-800` | `#991B1B` |                                                 |
| `--btc-color-hazard-900` | `#7F1D1D` |                                                 |
| `--btc-color-hazard-950` | `#450A0A` | Error background (dark)                         |

---

## Semantic Roles — Light Theme

> Applied on `:root` (default) and `[data-theme="light"]`

### Backgrounds

| Token              | Value                          | Resolved  |
| ------------------ | ------------------------------ | --------- |
| `--btc-bg-app`     | `var(--btc-color-canvas-100)`  | `#FBFCFA` |
| `--btc-bg-surface` | `var(--btc-color-surface-200)` | `#F2F3ED` |
| `--btc-bg-raised`  | `var(--btc-color-surface-300)` | `#E3E6DE` |
| `--btc-bg-brand`   | `var(--btc-color-coral-600)`   | `#C24229` |

### Text

| Token                  | Value                        | Resolved  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-text-primary`   | `var(--btc-color-warm-950)`  | `#0E1210` |
| `--btc-text-secondary` | `var(--btc-color-warm-600)`  | `#515B55` |
| `--btc-text-muted`     | `var(--btc-color-warm-700)`  | `#3C4540` |
| `--btc-text-brand`     | `var(--btc-color-coral-600)` | `#C24229` |
| `--btc-text-on-brand`  | `#FFFFFF`                    | `#FFFFFF` |
| `--btc-text-on-strong` | `#FFFFFF`                    | `#FFFFFF` |

### Borders

| Token                  | Value                        | Resolved  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-border-subtle`  | `var(--btc-color-warm-200)`  | `#E3E6DE` |
| `--btc-border-default` | `var(--btc-color-warm-300)`  | `#B7BEB6` |
| `--btc-border-strong`  | `var(--btc-color-warm-400)`  | `#8E9890` |
| `--btc-border-focus`   | `var(--btc-color-coral-600)` | `#C24229` |

### Actions (Coral = marca principal)

| Token                  | Value                        | Resolved  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-action-primary` | `var(--btc-color-coral-600)` | `#C24229` |
| `--btc-action-hover`   | `var(--btc-color-coral-700)` | `#A83422` |
| `--btc-action-pressed` | `var(--btc-color-coral-800)` | `#86291C` |

### Status / Feedback

| Token              | Value                            | Resolved  | Contrast               |
| ------------------ | -------------------------------- | --------- | ---------------------- |
| `--btc-success`    | `#166534`                        | `#166534` | 5.9:1 on forest-100    |
| `--btc-success-bg` | `var(--btc-color-forest-100)`    | `#E1E8E5` | —                      |
| `--btc-warning`    | `var(--btc-color-caution-700)`   | `#B45309` | 4.5:1 on caution-50    |
| `--btc-warning-bg` | `var(--btc-color-caution-50)`    | `#FFFBEB` | —                      |
| `--btc-error`      | `var(--btc-color-hazard-700)`    | `#B91C1C` | 5.9:1 on hazard-100 ✅ |
| `--btc-error-bg`   | `var(--btc-color-hazard-100)`    | `#FEE2E2` | —                      |
| `--btc-info`       | `var(--btc-color-blueprint-700)` | `#1D4ED8` | 4.5:1 on blueprint-100 |
| `--btc-info-bg`    | `var(--btc-color-blueprint-100)` | `#DBEAFE` | —                      |

### Elevation (Light)

| Token               | Value                             |
| ------------------- | --------------------------------- |
| `--btc-elevation-0` | `none`                            |
| `--btc-elevation-1` | `0 1px 2px rgba(14,18,16,0.1)`    |
| `--btc-elevation-2` | `0 4px 12px rgba(14,18,16,0.14)`  |
| `--btc-elevation-3` | `0 12px 32px rgba(14,18,16,0.18)` |
| `--btc-elevation-4` | `0 20px 48px rgba(14,18,16,0.22)` |
| `--btc-elevation-5` | `0 28px 64px rgba(14,18,16,0.26)` |

---

## Semantic Roles — Dark Theme

> Applied on `[data-theme="dark"]`

### Backgrounds

| Token              | Value                         | Resolved  |
| ------------------ | ----------------------------- | --------- |
| `--btc-bg-app`     | `var(--btc-color-forest-950)` | `#11241F` |
| `--btc-bg-surface` | `var(--btc-color-forest-800)` | `#1D3931` |
| `--btc-bg-raised`  | `var(--btc-color-forest-700)` | `#29493F` |
| `--btc-bg-brand`   | `var(--btc-color-coral-600)`  | `#C24229` |

### Text

| Token                  | Value                         | Resolved  |
| ---------------------- | ----------------------------- | --------- |
| `--btc-text-primary`   | `var(--btc-color-canvas-100)` | `#FBFCFA` |
| `--btc-text-secondary` | `var(--btc-color-warm-300)`   | `#B7BEB6` |
| `--btc-text-muted`     | `var(--btc-color-warm-300)`   | `#B7BEB6` |
| `--btc-text-brand`     | `var(--btc-color-coral-400)`  | `#FF8364` |
| `--btc-text-on-brand`  | `#FFFFFF`                     | `#FFFFFF` |
| `--btc-text-on-strong` | `var(--btc-color-forest-950)` | `#11241F` |

> **WCAG Note:** `text-secondary` lightened from `warm-400` → `warm-300` to pass 4.5:1 on forest-800/700.

### Borders

| Token                  | Value                         | Resolved  |
| ---------------------- | ----------------------------- | --------- |
| `--btc-border-subtle`  | `var(--btc-color-forest-700)` | `#29493F` |
| `--btc-border-default` | `var(--btc-color-forest-600)` | `#365A4E` |
| `--btc-border-strong`  | `var(--btc-color-warm-700)`   | `#3C4540` |
| `--btc-border-focus`   | `var(--btc-color-coral-400)`  | `#FF8364` |

### Actions

| Token                  | Value                        | Resolved  |
| ---------------------- | ---------------------------- | --------- |
| `--btc-action-primary` | `var(--btc-color-coral-600)` | `#C24229` |
| `--btc-action-hover`   | `var(--btc-color-coral-700)` | `#A83422` |
| `--btc-action-pressed` | `var(--btc-color-coral-800)` | `#86291C` |

### Status / Feedback

| Token              | Value                            | Resolved  |
| ------------------ | -------------------------------- | --------- |
| `--btc-success`    | `#4ADE80`                        | `#4ADE80` |
| `--btc-success-bg` | `var(--btc-color-forest-900)`    | `#152B25` |
| `--btc-warning`    | `var(--btc-color-caution-400)`   | `#FBBF24` |
| `--btc-warning-bg` | `var(--btc-color-caution-900)`   | `#78350F` |
| `--btc-error`      | `var(--btc-color-hazard-400)`    | `#F87171` |
| `--btc-error-bg`   | `var(--btc-color-hazard-950)`    | `#450A0A` |
| `--btc-info`       | `var(--btc-color-blueprint-400)` | `#60A5FA` |
| `--btc-info-bg`    | `var(--btc-color-blueprint-950)` | `#172554` |

### Elevation (Dark)

| Token               | Value                             |
| ------------------- | --------------------------------- |
| `--btc-elevation-0` | `none`                            |
| `--btc-elevation-1` | `0 1px 2px 1px rgba(0,0,0,0.4)`   |
| `--btc-elevation-2` | `0 4px 12px 2px rgba(0,0,0,0.5)`  |
| `--btc-elevation-3` | `0 12px 32px 3px rgba(0,0,0,0.6)` |
| `--btc-elevation-4` | `0 20px 48px 4px rgba(0,0,0,0.7)` |
| `--btc-elevation-5` | `0 28px 64px 6px rgba(0,0,0,0.8)` |

---

## Spacing

Base unit: **4px**

| Token            | Value  | Rem     |
| ---------------- | ------ | ------- |
| `--btc-space-0`  | `0px`  | 0       |
| `--btc-space-1`  | `4px`  | 0.25rem |
| `--btc-space-2`  | `8px`  | 0.5rem  |
| `--btc-space-3`  | `12px` | 0.75rem |
| `--btc-space-4`  | `16px` | 1rem    |
| `--btc-space-5`  | `20px` | 1.25rem |
| `--btc-space-6`  | `24px` | 1.5rem  |
| `--btc-space-7`  | `28px` | 1.75rem |
| `--btc-space-8`  | `32px` | 2rem    |
| `--btc-space-10` | `40px` | 2.5rem  |
| `--btc-space-12` | `48px` | 3rem    |
| `--btc-space-16` | `64px` | 4rem    |
| `--btc-space-20` | `80px` | 5rem    |
| `--btc-space-24` | `96px` | 6rem    |

**Usage rules:**

- Inside a group: 8px (`space-2`)
- Between groups: 24px (`space-6`)
- Between sections: 32–48px (`space-8` to `space-12`)
- Horizontal control padding: 16px (`space-4`)
- Badge/chip padding: 12px (`space-3`)

---

## Border Radius

| Token               | Value   | Usage                      |
| ------------------- | ------- | -------------------------- |
| `--btc-radius-xs`   | `2px`   | Small chips, tags          |
| `--btc-radius-sm`   | `4px`   | Inputs, buttons (compact)  |
| `--btc-radius-md`   | `8px`   | **Default control radius** |
| `--btc-radius-lg`   | `12px`  | Cards                      |
| `--btc-radius-xl`   | `16px`  | Dialogs, sheets            |
| `--btc-radius-2xl`  | `24px`  | Large modals               |
| `--btc-radius-full` | `999px` | Pills, avatars             |

---

## Typography

### Font Families

| Token                | Value                                                                                   |
| -------------------- | --------------------------------------------------------------------------------------- |
| `--btc-font-sans`    | `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` |
| `--btc-font-mono`    | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`            |
| `--btc-font-display` | `"Space Grotesk", "Inter", system-ui, sans-serif`                                       |

### Font Weights

| Token                         | Value |
| ----------------------------- | ----- |
| `--btc-font-weight-normal`    | `400` |
| `--btc-font-weight-medium`    | `500` |
| `--btc-font-weight-semibold`  | `600` |
| `--btc-font-weight-bold`      | `700` |
| `--btc-font-weight-extrabold` | `800` |

### Fluid Type Scale (Mobile-first, clamp)

| Token                      | Size                                           | Line Height | Weight | Letter Spacing       |
| -------------------------- | ---------------------------------------------- | ----------- | ------ | -------------------- |
| `--btc-text-display-size`  | `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`         | `1.11`      | `800`  | `-0.035em`           |
| `--btc-text-h1-size`       | `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`    | `1.2`       | `700`  | `-0.02em`            |
| `--btc-text-h2-size`       | `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`       | `1.25`      | `600`  | `-0.01em`            |
| `--btc-text-h3-size`       | `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)` | `1.35`      | `600`  | —                    |
| `--btc-text-h4-size`       | `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`  | `1.4`       | `600`  | —                    |
| `--btc-text-body-l-size`   | `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`  | `1.6`       | `400`  | —                    |
| `--btc-text-body-size`     | `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)` | `1.55`      | `400`  | —                    |
| `--btc-text-control-size`  | `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`  | `1.4`       | `600`  | —                    |
| `--btc-text-caption-size`  | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | `1.35`      | `500`  | —                    |
| `--btc-text-overline-size` | `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`  | `1.45`      | `600`  | `0.08em` (uppercase) |
| `--btc-text-mono-size`     | `clamp(0.75rem, 0.75rem, 0.8125rem)`           | `1.5`       | `500`  | —                    |

---

## Motion

| Token                              | Value                             |
| ---------------------------------- | --------------------------------- |
| `--btc-duration-fast`              | `120ms`                           |
| `--btc-duration-base`              | `160ms`                           |
| `--btc-duration-slow`              | `240ms`                           |
| `--btc-ease-standard`              | `cubic-bezier(0.2, 0, 0, 1)`      |
| `--btc-ease-emphasized`            | `cubic-bezier(0.2, 0, 0.38, 0.9)` |
| `--btc-motion-duration-multiplier` | `1` (default)                     |
| `--btc-motion-easing`              | `var(--btc-ease-standard)`        |

---

## Z-Index

Controlled scale — no arbitrary values.

| Token              | Value | Usage               |
| ------------------ | ----- | ------------------- |
| `--btc-z-base`     | `0`   | Base content        |
| `--btc-z-dropdown` | `100` | Dropdown menus      |
| `--btc-z-sticky`   | `200` | Sticky headers      |
| `--btc-z-modal`    | `300` | Modal dialogs       |
| `--btc-z-popover`  | `400` | Popovers, tooltips  |
| `--btc-z-tooltip`  | `500` | Tooltips            |
| `--btc-z-toast`    | `600` | Toast notifications |

---

## Elevation / Shadows

See [Semantic Roles](#semantic-roles--light-theme) and [Semantic Roles — Dark Theme](#semantic-roles--dark-theme) for resolved values.

**Light:** Uses `--btc-color-warm-950-rgb` (14, 18, 16)  
**Dark:** Uses `--btc-color-forest-950-rgb` (17, 36, 31)

---

## Focus Ring

| Token                     | Value                                   |
| ------------------------- | --------------------------------------- |
| `--btc-focus-ring-width`  | `2px`                                   |
| `--btc-focus-ring-offset` | `2px`                                   |
| `--btc-focus-ring-radius` | `var(--btc-radius-sm)` (`4px`)          |
| `--btc-focus-ring-color`  | `var(--btc-border-focus)` (theme-aware) |

---

## Layout

| Token                                  | Value                       |
| -------------------------------------- | --------------------------- |
| `--btc-layout-sidebar-width`           | `264px`                     |
| `--btc-layout-sidebar-collapsed-width` | `76px`                      |
| `--btc-layout-topbar-height`           | `64px`                      |
| `--btc-layout-content-max-width`       | `1120px`                    |
| `--btc-layout-content-padding`         | `var(--btc-space-8)` (32px) |

---

## Button Tokens

### Heights

| Token                 | Value              |
| --------------------- | ------------------ |
| `--btc-btn-height-xs` | `44px` (deprecado) |
| `--btc-btn-height-sm` | `44px` (deprecado) |
| `--btc-btn-height-md` | `44px`             |
| `--btc-btn-height-lg` | `48px`             |

### Padding (horizontal)

| Token                  | Value  |
| ---------------------- | ------ |
| `--btc-btn-padding-xs` | `10px` |
| `--btc-btn-padding-sm` | `12px` |
| `--btc-btn-padding-md` | `16px` |
| `--btc-btn-padding-lg` | `20px` |

### Icon Sizes

| Token                    | Value  |
| ------------------------ | ------ |
| `--btc-btn-icon-size-sm` | `14px` |
| `--btc-btn-icon-size`    | `16px` |
| `--btc-btn-icon-size-lg` | `22px` |

### Text Sizes (per button height)

| Token               | Value                          |
| ------------------- | ------------------------------ |
| `--btc-btn-text-xs` | `var(--btc-text-caption-size)` |
| `--btc-btn-text-sm` | `var(--btc-text-caption-size)` |
| `--btc-btn-text-md` | `var(--btc-text-control-size)` |
| `--btc-btn-text-lg` | `var(--btc-text-body-size)`    |

---

## Dialog Tokens

| Token                           | Value                                     |
| ------------------------------- | ----------------------------------------- |
| `--btc-dialog-header-padding-y` | `16px`                                    |
| `--btc-dialog-header-padding-x` | `20px`                                    |
| `--btc-dialog-border`           | `var(--btc-border-default)` (theme-aware) |
| `--btc-dialog-radius`           | `var(--btc-radius-lg)` (12px)             |
| `--btc-dialog-max-height`       | `85vh`                                    |
| `--btc-dialog-padding`          | `24px`                                    |

---

## Density

For dense B2B tables.

| Token                       | Value  |
| --------------------------- | ------ |
| `--btc-density-compact`     | `0.75` |
| `--btc-density-comfortable` | `1`    |
| `--btc-density-spacious`    | `1.25` |

---

## Data Visualization

### Categorical (8 hues — fixed order, never cycled)

| Token             | Value                            | Hue Family |
| ----------------- | -------------------------------- | ---------- |
| `--btc-viz-cat-1` | `var(--btc-color-forest-500)`    | Forest     |
| `--btc-viz-cat-2` | `var(--btc-color-coral-500)`     | Coral      |
| `--btc-viz-cat-3` | `var(--btc-color-blueprint-500)` | Blueprint  |
| `--btc-viz-cat-4` | `#EAB308`                        | Yellow     |
| `--btc-viz-cat-5` | `#A855F7`                        | Purple     |
| `--btc-viz-cat-6` | `#06B6D4`                        | Cyan       |
| `--btc-viz-cat-7` | `#F97316`                        | Orange     |
| `--btc-viz-cat-8` | `#EC4899`                        | Pink       |

### Sequential (9 steps — Forest, light→dark)

| Token             | Value                         |
| ----------------- | ----------------------------- |
| `--btc-viz-seq-1` | `var(--btc-color-forest-100)` |
| `--btc-viz-seq-2` | `var(--btc-color-forest-200)` |
| `--btc-viz-seq-3` | `var(--btc-color-forest-300)` |
| `--btc-viz-seq-4` | `var(--btc-color-forest-400)` |
| `--btc-viz-seq-5` | `var(--btc-color-forest-500)` |
| `--btc-viz-seq-6` | `var(--btc-color-forest-600)` |
| `--btc-viz-seq-7` | `var(--btc-color-forest-700)` |
| `--btc-viz-seq-8` | `var(--btc-color-forest-800)` |
| `--btc-viz-seq-9` | `var(--btc-color-forest-900)` |

### Diverging (7 steps — Forest ↔ Coral, warm-200 midpoint)

| Token                 | Value                         |
| --------------------- | ----------------------------- |
| `--btc-viz-div-neg-3` | `var(--btc-color-forest-700)` |
| `--btc-viz-div-neg-2` | `var(--btc-color-forest-500)` |
| `--btc-viz-div-neg-1` | `var(--btc-color-forest-300)` |
| `--btc-viz-div-zero`  | `var(--btc-color-warm-200)`   |
| `--btc-viz-div-pos-1` | `var(--btc-color-coral-300)`  |
| `--btc-viz-div-pos-2` | `var(--btc-color-coral-500)`  |
| `--btc-viz-div-pos-3` | `var(--btc-color-coral-700)`  |

---

## Transitions

Allowed properties only — no `all`.

| Token                        | Value                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `--btc-transition-colors`    | `color, background-color, border-color, text-decoration-color, fill, stroke` |
| `--btc-transition-opacity`   | `opacity`                                                                    |
| `--btc-transition-transform` | `transform`                                                                  |
| `--btc-transition-shadow`    | `box-shadow`                                                                 |

---

## Outline / Ghost Variants

### Primary Outline

| Token                                   | Light                                                            | Dark                                                             |
| --------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `--btc-action-primary-outline-bg`       | `transparent`                                                    | `transparent`                                                    |
| `--btc-action-primary-outline-border`   | `var(--btc-action-primary)`                                      | `var(--btc-action-primary)`                                      |
| `--btc-action-primary-outline-text`     | `var(--btc-action-primary)`                                      | `var(--btc-color-coral-400)`                                     |
| `--btc-action-primary-outline-hover-bg` | `color-mix(in srgb, var(--btc-action-primary) 10%, transparent)` | `color-mix(in srgb, var(--btc-action-primary) 15%, transparent)` |

### Info Outline

| Token                                | Light                                                  | Dark                                                   |
| ------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `--btc-action-info-outline-bg`       | `transparent`                                          | `transparent`                                          |
| `--btc-action-info-outline-border`   | `var(--btc-info)`                                      | `var(--btc-info)`                                      |
| `--btc-action-info-outline-text`     | `var(--btc-info)`                                      | `var(--btc-info)`                                      |
| `--btc-action-info-outline-hover-bg` | `color-mix(in srgb, var(--btc-info) 10%, transparent)` | `color-mix(in srgb, var(--btc-info) 15%, transparent)` |

### Danger Outline

| Token                                  | Light                                                   | Dark                                                    |
| -------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `--btc-action-danger-outline-bg`       | `transparent`                                           | `transparent`                                           |
| `--btc-action-danger-outline-border`   | `var(--btc-error)`                                      | `var(--btc-error)`                                      |
| `--btc-action-danger-outline-text`     | `var(--btc-error)`                                      | `var(--btc-error)`                                      |
| `--btc-action-danger-outline-hover-bg` | `color-mix(in srgb, var(--btc-error) 10%, transparent)` | `color-mix(in srgb, var(--btc-error) 15%, transparent)` |

### Ghost

| Token                           | Light                     | Dark                        |
| ------------------------------- | ------------------------- | --------------------------- |
| `--btc-action-ghost-bg`         | `transparent`             | `transparent`               |
| `--btc-action-ghost-text`       | `var(--btc-text-primary)` | `var(--btc-text-secondary)` |
| `--btc-action-ghost-hover-bg`   | `var(--btc-bg-raised)`    | `var(--btc-bg-raised)`      |
| `--btc-action-ghost-hover-text` | `var(--btc-text-primary)` | `var(--btc-text-primary)`   |

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --btc-motion-duration-multiplier: 0.01;
    --btc-motion-easing: linear;
  }
}
```

- Multiply all durations by `0.01` (effectively instant)
- Switch easing to `linear`
- Applies to all transitions/animations using `var(--btc-motion-duration-multiplier)`

---

## Widget Chart Tokens

Four categorical tones taken from neutrals and forest only (no coral). Verified at 3:1 against `bg-surface` (WCAG 1.4.11) and ΔE ≥ 8 between every pair.

| Token           | Light                  | Dark                   |
| --------------- | ---------------------- | ---------------------- |
| `--btc-chart-1` | `#365A4E` (forest-600) | `#F4F7F5` (forest-50)  |
| `--btc-chart-2` | `#1D3931` (forest-800) | `#BDCAC4` (forest-200) |
| `--btc-chart-3` | `#66736C` (warm-500)   | `#9AACA5` (forest-300) |
| `--btc-chart-4` | `#0E1210` (warm-950)   | `#789087` (forest-400) |

## Legacy Aliases

> **169 lines** of backward-compatibility aliases in `@layer base`. These map legacy names to the new `btc-color-*` / `btc-*` tokens. **Do not use in new code** — they exist only for migration.

### Color Family Aliases

| Legacy → New                                                                     |
| -------------------------------------------------------------------------------- |
| `--coral-*` → `--btc-color-coral-*`                                              |
| `--blue-*` → `--btc-color-blueprint-*`                                           |
| `--red-*` → `--btc-color-hazard-*`                                               |
| `--caution-*` → `--btc-color-caution-*`                                          |
| `--slate-*` → `--btc-color-steel-*` (note: steel not defined, may be deprecated) |
| `--neutral-*` → `--btc-color-warm-*`                                             |
| `--forest-950-rgb` → `--btc-color-forest-950-rgb`                                |
| `--caution-950-rgb` → `--btc-color-caution-950-rgb`                              |

### Spacing / Radius / Font / Motion / Z-Index / Transition / Button / Dialog / Layout / Typography / Shadow / Brand Accent

All legacy tokens map 1:1 to their `btc-*` counterparts. See `tokens.css:308-490` for complete list.

**Migration strategy:** Replace legacy token references with semantic roles (`--btc-bg-*`, `--btc-text-*`, `--btc-border-*`, `--btc-action-*`, `--btc-*` status tokens) in new code. Legacy aliases will be removed in v2.0.0.

---

## WCAG AA Compliance Notes

| Pair                                 | Ratio  | Status             |
| ------------------------------------ | ------ | ------------------ |
| coral-600 (`#C24229`) on white       | 5.12:1 | ✅ Pass            |
| hazard-700 (`#B91C1C`) on hazard-100 | 5.9:1  | ✅ Pass            |
| text-secondary (light) on bg-surface | 4.44:1 | ⚠️ Large text only |
| text-muted (light) on bg-surface     | 8.89:1 | ✅ Pass            |
| text-secondary (dark) on bg-surface  | 3.2:1  | ⚠️ Large text only |
| text-muted (dark) on bg-surface      | 6.57:1 | ✅ Pass            |

Run `node scripts/check-contrast.mjs` to validate all 69 token pairs.

---

_Generated from `tokens.css` — single source of truth for @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->_
