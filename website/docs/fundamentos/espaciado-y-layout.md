---
title: '02 · Fundamentos — Espaciado y Layout'
sidebar_label: '02 · Fundamentos — Espaciado y Layout'
---

# 02 · Fundamentos — Espaciado y Layout

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css`, `TOKENS.md`, `DESIGN.md`

---

## Espaciado — Base 4px

Todos los spacing, padding, gaps, son múltiplos de 4px. **Sin excepciones.**

```css
/* tokens.css */
--btc-space-0: 0px;
--btc-space-1: 4px; /* 0.25rem */
--btc-space-2: 8px; /* 0.5rem */
--btc-space-3: 12px; /* 0.75rem */
--btc-space-4: 16px; /* 1rem */
--btc-space-5: 20px; /* 1.25rem */
--btc-space-6: 24px; /* 1.5rem */
--btc-space-7: 28px; /* 1.75rem */
--btc-space-8: 32px; /* 2rem */
--btc-space-10: 40px; /* 2.5rem */
--btc-space-12: 48px; /* 3rem */
--btc-space-16: 64px; /* 4rem */
--btc-space-20: 80px; /* 5rem */
--btc-space-24: 96px; /* 6rem */
```

### Reglas de Uso

| Contexto                     | Token                  | Valor   |
| ---------------------------- | ---------------------- | ------- |
| Dentro de un grupo           | `space-2`              | 8px     |
| Entre grupos                 | `space-6`              | 24px    |
| Entre secciones              | `space-8` a `space-12` | 32–48px |
| Padding horizontal controles | `space-4`              | 16px    |
| Padding badge/chip           | `space-3`              | 12px    |

### Mapeo Tailwind v4 (@theme inline)

```css
@theme inline {
  --spacing-btc-0: var(--btc-space-0);
  --spacing-btc-1: var(--btc-space-1);
  --spacing-btc-2: var(--btc-space-2);
  --spacing-btc-3: var(--btc-space-3);
  --spacing-btc-4: var(--btc-space-4);
  --spacing-btc-5: var(--btc-space-5);
  --spacing-btc-6: var(--btc-space-6);
  --spacing-btc-7: var(--btc-space-7);
  --spacing-btc-8: var(--btc-space-8);
  --spacing-btc-10: var(--btc-space-10);
  --spacing-btc-12: var(--btc-space-12);
  --spacing-btc-16: var(--btc-space-16);
  --spacing-btc-20: var(--btc-space-20);
  --spacing-btc-24: var(--btc-space-24);
}
```

**Utilidades:** `p-btc-*`, `m-btc-*`, `gap-btc-*`, `space-btc-*`

---

## Density Tokens (Solo Tablas B2B)

**No globales** — solo para tablas, data grids, list views densas.

```css
--btc-density-compact: 0.75; /* 0.75× padding/height */
--btc-density-comfortable: 1; /* 1× baseline */
--btc-density-spacious: 1.25; /* 1.25× padding/height */
```

### Reglas de Density

| Regla                         | Descripción                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **The Density-Is-Local Rule** | Density tokens se aplican a tablas, data grids, list views — _nunca_ a botones, inputs, cards, spacing global. Un botón compacto rompe touch targets (mínimo 44px). |
| **Aplicación**                | Cell padding + row height responden a density. Header sticky, hover states, column resize no cambian.                                                               |

---

## Layout — App Shell

```css
/* tokens.css */
--btc-layout-sidebar-width: 264px;
--btc-layout-sidebar-collapsed-width: 76px;
--btc-layout-topbar-height: 64px;
--btc-layout-content-max-width: 1120px;
--btc-layout-content-padding: var(--btc-space-8); /* 32px */
```

### Estructura

```
┌─────────────────────────────────────────────────────────┐
│ Topbar (64px fixed)                                     │
│ ┌──────────┬──────────────────────────────────────────┐ │
│ │ Sidebar  │ Content (calc(100% - sidebar))           │ │
│ │ 264px /  │ max-width: 1120px                        │ │
│ │ 76px     │ padding: 32px                            │ │
│ │          │ overflow-y: auto                         │ │
│ └──────────┴──────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Responsive

| Breakpoint        | Comportamiento                                                                          |
| ----------------- | --------------------------------------------------------------------------------------- |
| `< 768px`         | Sidebar colapsa a 76px (solo iconos), tooltip on hover                                  |
| `≥ 768px`         | Sidebar expandido 264px                                                                 |
| Container queries | Componentes que cambian layout (card→stack, table→cards) usan `@container`, no `@media` |

> **The Container-Query Rule:** Componentes que cambian layout usan `@container` queries, no `@media`. El componente conoce su ancho, no el viewport.

### Viewport Matrix Validada

| Nombre                  | Ancho × Alto | Categoría       |
| ----------------------- | ------------ | --------------- |
| Mobile Compact          | 360×800      | mobile          |
| Mobile Standard         | 390×844      | mobile          |
| Mobile Large            | 430×932      | mobile          |
| Foldable / Small Tablet | 600×960      | foldable-tablet |
| Tablet Portrait         | 820×1180     | tablet          |
| Tablet Landscape        | 1024×768     | tablet          |
| Laptop                  | 1366×768     | desktop         |
| Desktop                 | 1440×900     | desktop         |
| Wide Desktop            | 1920×1080    | wide            |

---

## Container

- **Max-width:** 1120px (`--btc-layout-content-max-width`)
- **Padding:** 32px (`--btc-layout-content-padding = space-8`)
- **Centrado:** Automático (`margin-inline: auto`)

---

## Reglas Nombradas (Layout)

| Regla                         | Descripción                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| **The Density-Is-Local Rule** | Density tokens solo en tablas/data grids. Nunca en botones, inputs, cards, spacing base. |
| **The Container-Query Rule**  | Componentes responsivos usan `@container`, no `@media`.                                  |
| **4px Base Unit**             | Todos los spacing son múltiplos de 4px. Sin valores arbitrarios (10, 14, 20, 28 px).     |

---

## Referencias

- `tokens.css` — Espaciado (líneas 50-70), Layout (líneas 126-134), Density (líneas 499-508)
- [`Tokens - Referencia`](/docs/tokens/referencia#spacing) — Referencia completa auto-generada
- [`Design`](/docs/design#layout) — Especificación canónica sección Layout
- [Portal — documentación viva](/docs/fundamentos/espaciado-y-layout) — Documentación viva con ejemplos interactivos
