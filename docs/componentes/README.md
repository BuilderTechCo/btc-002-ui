# 04 · Componentes — Índice

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `DESIGN.md`, `TOKENS.md`  
> **Nota:** Los componentes viven en consumidores (Next.js apps, Shopify themes). Este repo solo 보유a **tokens + globals + documentación**.

---

## Componentes Documentados

| Componente                      | Estado      | Tokens Clave                                                                                         | Documentación                                                                                             |
| ------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Botones**                     | ✅ Completo | `--btc-btn-height-*`, `--btc-btn-padding-*`, `--btc-action-*`, `--btc-radius-md`                     | [`DESIGN.md#buttons`](../DESIGN.md#buttons), [Catálogo — portal](../../website/docs/componentes/index.md) |
| **Inputs / Fields**             | ✅ Completo | `--btc-btn-height-md`, `--btc-radius-md`, `--btc-border-*`, `--btc-focus-*`                          | [`DESIGN.md#inputs--fields`](../DESIGN.md#inputs--fields)                                                 |
| **Cards / Containers**          | ✅ Completo | `--btc-bg-surface`, `--btc-bg-raised`, `--btc-border-subtle`, `--btc-radius-md`, `--btc-elevation-2` | [`DESIGN.md#cards--containers`](../DESIGN.md#cards--containers)                                           |
| **Dialogs / Sheets / Popovers** | ✅ Completo | `--btc-dialog-*`, `--btc-elevation-4`, `--btc-radius-md`, `--btc-z-modal`                            | [`DESIGN.md#dialogs--sheets--popovers`](../DESIGN.md#dialogs--sheets--popovers)                           |
| **Tooltips / Toasts**           | ✅ Completo | `--btc-elevation-5`, `--btc-radius-sm`, `--btc-z-tooltip`, `--btc-z-toast`                           | [`DESIGN.md#tooltips--toasts`](../DESIGN.md#tooltips--toasts)                                             |
| **Navigation (Sidebar)**        | ✅ Completo | `--btc-layout-sidebar-*`, `--btc-layout-topbar-height`, `--btc-btn-height-md`                        | [`DESIGN.md#navigation-sidebar`](../DESIGN.md#navigation-sidebar)                                         |
| **Tables (Density-First)**      | ✅ Completo | `--btc-density-*`, `--btc-space-*`, `--btc-radius-sm`, `--btc-font-mono`                             | [`DESIGN.md#tables-density-first`](../DESIGN.md#tables-density-first)                                     |
| **KPI de etapa**                | ✅ Completo | `--btc-text-display-*`, `--btc-viz-*`, `--btc-radius-md`, `--btc-elevation-2`                        | [`DESIGN.md#kpi-de-etapa`](../DESIGN.md#kpi-de-etapa)                                                     |

---

## Tokens de Componente (Resumen)

### Botones

```css
/* Heights */
--btc-btn-height-xs: 44px; /* denso: Badge/Table, área ≥24px */
--btc-btn-height-sm: 44px; /* compacto */
--btc-btn-height-md: 44px; /* Default — AAA */
--btc-btn-height-lg: 48px; /* Marketing */

/* Padding horizontal */
--btc-btn-padding-xs: 10px;
--btc-btn-padding-sm: 12px;
--btc-btn-padding-md: 16px;
--btc-btn-padding-lg: 20px;

/* Icon sizes */
--btc-btn-icon-size-sm: 14px;
--btc-btn-icon-size: 16px;
--btc-btn-icon-size-lg: 22px;

/* Text sizes per height */
--btc-btn-text-xs: var(--btc-text-caption-size);
--btc-btn-text-sm: var(--btc-text-caption-size);
--btc-btn-text-md: var(--btc-text-control-size);
--btc-btn-text-lg: var(--btc-text-body-size);
```

### Variantes de Botón (globals.css @layer components)

| Variante            | Estilos Base                                           | Hover              | Focus                        | Uso                             |
| ------------------- | ------------------------------------------------------ | ------------------ | ---------------------------- | ------------------------------- |
| **Primary**         | `bg-action-primary text-on-brand rounded-md h-11 px-4` | `bg-coral-700`     | `ring-2 coral-600 offset-2`  | Acción principal única          |
| **Primary Outline** | `border-coral-600 text-coral-600 bg-transparent`       | `bg-coral-600/10`  | `ring-2 coral-600 offset-2`  | Acción secundaria visible       |
| **Info Outline**    | `border-blue-700 text-blue-700 bg-transparent`         | `bg-blue-700/10`   | `ring-2 blue-700 offset-2`   | Acciones informativas           |
| **Danger Outline**  | `border-hazard-700 text-hazard-700 bg-transparent`     | `bg-hazard-700/10` | `ring-2 hazard-700 offset-2` | Destructivas no primarias       |
| **Ghost**           | `text-primary bg-transparent`                          | `bg-raised`        | `ring-2 transparent`         | Navegación, acciones terciarias |
| **Icon Button**     | Square (h=w), icon size matches                        | `bg-raised`        | `ring-2 offset-2`            | Toolbar, dense actions          |

> **Touch Targets:** Todos los botones interactivos ≥ 44px altura (md/lg cumplen, xs/sm son legacy).

---

### Inputs / Fields

```css
/* Shape */
--btc-input-height: var(--btc-btn-height-md); /* 44px */
--btc-input-radius: var(--btc-radius-md); /* 8px */
--btc-input-padding-x: var(--btc-btn-padding-md); /* 16px */

/* Estados (light) */
--btc-input-bg: var(--btc-bg-app);
--btc-input-border: var(--btc-border-default);
--btc-input-text: var(--btc-text-primary);
--btc-input-placeholder: var(--btc-text-muted);

/* Hover */
--btc-input-hover-border: var(--btc-border-strong);

/* Focus (token-driven, nunca hardcoded) */
--btc-input-focus-border: var(--btc-border-focus);
--btc-input-focus-ring: 2px solid var(--btc-border-focus);
--btc-input-focus-offset: 2px;

/* Error */
--btc-input-error-border: var(--btc-error);
--btc-input-error-bg: var(--btc-error-bg);
--btc-input-error-text: var(--btc-error);

/* Disabled */
--btc-input-disabled-bg: var(--btc-bg-surface);
--btc-input-disabled-text: var(--btc-text-muted);
```

---

### Cards / Containers

```css
/* Default (Surface) */
--btc-card-bg: var(--btc-bg-surface);
--btc-card-border: var(--btc-border-subtle);
--btc-card-radius: var(--btc-radius-md); /* 8px */
--btc-card-padding: var(--btc-space-6); /* 24px */

/* Raised (Modals, Dropdowns, Popovers) */
--btc-card-raised-bg: var(--btc-bg-raised);
--btc-card-raised-shadow: var(--btc-elevation-2);

/* Interactive (Clickable) */
--btc-card-interactive-hover-shadow: var(--btc-elevation-2);
--btc-card-interactive-hover-border: var(--btc-border-default);

/* Density-Aware Padding */
--btc-card-padding-compact: calc(var(--btc-space-6) * 0.75);
--btc-card-padding-comfortable: var(--btc-space-6);
--btc-card-padding-spacious: calc(var(--btc-space-6) * 1.25);
```

---

### Dialogs / Sheets / Popovers

```css
--btc-dialog-header-padding-y: 16px;
--btc-dialog-header-padding-x: 20px;
--btc-dialog-border: var(--btc-border-default); /* theme-aware */
--btc-dialog-radius: var(--btc-radius-md); /* 8px */
--btc-dialog-max-height: 85vh;
--btc-dialog-padding: 24px;
```

**Estructura:**

- Header: `p-4` (16px/20px), `border-b border-subtle`, title `H3`, close button ghost top-right
- Body: Scrollable, `max-h-[calc(85vh-120px)]`
- Footer: `p-4`, `border-t border-subtle`, `flex justify-end gap-3`, primary action rightmost
- Focus Trap: `Tab` / `Shift+Tab` ciclan dentro; el fondo queda `inert` y el foco vuelve al trigger al cerrar

---

### Tooltips / Toasts

```css
/* Tooltip */
--btc-tooltip-bg: var(--btc-text-primary);
--btc-tooltip-text: var(--btc-bg-app);
--btc-tooltip-radius: var(--btc-radius-sm); /* 4px */
--btc-tooltip-padding: 8px 12px;
--btc-tooltip-font-size: var(--btc-text-caption-size);
--btc-tooltip-z: var(--btc-z-tooltip); /* 500 */
--btc-tooltip-delay: 200ms;
--btc-tooltip-offset: 8px;

/* Toast */
--btc-toast-bg: var(--btc-bg-raised);
--btc-toast-border: var(--btc-border-default);
--btc-toast-radius: var(--btc-radius-md); /* 8px */
--btc-toast-padding: 16px;
--btc-toast-shadow: var(--btc-elevation-5);
--btc-toast-z: var(--btc-z-toast); /* 600 */
--btc-toast-auto-dismiss: 5s;

/* Toast Variants (border-left accent) */
--btc-toast-success-border: var(--btc-success);
--btc-toast-warning-border: var(--btc-warning);
--btc-toast-error-border: var(--btc-error);
--btc-toast-info-border: var(--btc-info);
```

---

### Navigation (Sidebar)

```css
/* Brand */
--btc-sidebar-brand-height: 64px;
--btc-sidebar-brand-mark-size: 32px;
--btc-sidebar-brand-mark-bg: var(--btc-action-primary);
--btc-sidebar-brand-text-primary: Inter 700;
--btc-sidebar-brand-text-secondary: Inter 500;

/* Nav Items */
--btc-nav-item-height: 44px; /* h-11 */
--btc-nav-item-padding-x: 12px; /* px-3 */
--btc-nav-item-font: var(--btc-text-body-size);
--btc-nav-item-radius: var(--btc-radius-md);
--btc-nav-item-hover-bg: var(--btc-bg-raised);
--btc-nav-item-active-bg: color-mix(
  in srgb,
  var(--btc-bg-brand) 10%,
  transparent
);
--btc-nav-item-active-text: var(--btc-text-brand);

/* Collapsed */
--btc-sidebar-collapsed-width: 76px;
--btc-sidebar-collapsed-icon-size: 24px;

/* Groups */
--btc-nav-group-label-font: var(--btc-text-overline-size);
--btc-nav-group-margin-top: var(--btc-space-4);
```

---

### Tables (Density-First)

```css
/* Density Tokens (aplican a cell padding + row height) */
--btc-density-compact: 0.75;
--btc-density-comfortable: 1;
--btc-density-spacious: 1.25;

/* Header */
--btc-table-header-bg: var(--btc-bg-surface);
--btc-table-header-text: var(--btc-text-muted);
--btc-table-header-font: var(--btc-text-overline-size); /* uppercase, tracked */
--btc-table-header-sticky: top-0;
--btc-table-header-border: var(--btc-border-default);

/* Row */
--btc-table-row-border: var(--btc-border-subtle);
--btc-table-row-hover-bg: var(--btc-bg-raised);
--btc-table-row-selected-bg: color-mix(
  in srgb,
  var(--btc-bg-brand) 5%,
  transparent
);

/* Cell */
--btc-table-cell-padding-x: var(--btc-space-4); /* 16px comfortable */
--btc-table-cell-padding-y: var(--btc-space-3); /* 12px comfortable */
--btc-table-cell-font: var(--btc-text-body-size);
--btc-table-cell-mono: var(--btc-font-mono); /* IDs, numbers */

/* Empty State */
--btc-table-empty-text: var(--btc-text-muted);
--btc-table-empty-icon: true;
--btc-table-empty-cta: true;
```

---

### Signature Component: KPI de etapa

**Carácter:** No 3 iguales — cada tile comunica distinto.

| Variante         | Tipografía  | Elementos Clave                                           |
| ---------------- | ----------- | --------------------------------------------------------- |
| **Hero Number**  | Display     | Label overline + trend indicator (coral/forest)           |
| **Sparkline**    | Body + mono | Mini line chart (data-viz sequential) + current value     |
| **Status Badge** | Body        | Large status pill (success/warning/error) + count + label |
| **Action Tile**  | Control     | Primary CTA button full-width + secondary quiet link      |

---

## Plantilla para Nuevo Componente

Ver [`_plantilla-componente.md`](_plantilla-componente.md) — estructura estándar para documentar cada componente.

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components) — Especificación canónica completa
- [`TOKENS.md`](../TOKENS.md) — Tokens de componente detallados
- [`globals.css`](../../src/styles/globals.css) — `@layer components` con patrones implementados
- [Portal — documentación viva](../../website/docs/componentes/index.md) — Documentación viva con ejemplos interactivos
- [`patrones.md`](../patrones.md) — Patrones compuestos (forms, tables, states, nav, notifications)
