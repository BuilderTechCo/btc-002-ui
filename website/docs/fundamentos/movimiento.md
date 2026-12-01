---
title: '02 · Fundamentos — Movimiento'
sidebar_label: '02 · Fundamentos — Movimiento'
---

# 02 · Fundamentos — Movimiento

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css`, `TOKENS.md`, `DESIGN.md`

---

## Motion Tokens

```css
/* tokens.css — Duraciones */
--btc-duration-fast: 120ms; /* Micro-interacciones: hover, focus, tap */
--btc-duration-base: 160ms; /* Transiciones estándar: dropdowns, tooltips, tabs */
--btc-duration-slow: 240ms; /* Transiciones complejas: modales, drawers, sidebar */

/* Easings */
--btc-ease-standard: cubic-bezier(
  0.2,
  0,
  0,
  1
); /* Material standard — salida suave */
--btc-ease-emphasized: cubic-bezier(
  0.2,
  0,
  0.38,
  0.9
); /* Entrada dramática — modales, toasts */

/* Reduced Motion Support */
--btc-motion-duration-multiplier: 1; /* Default */
--btc-motion-easing: var(--btc-ease-standard);
```

### Mapeo Tailwind v4 (@theme inline)

```css
@theme inline {
  /* Durations no se mapean directamente a utilidades Tailwind v4
     Se usan vía CSS custom properties en @layer utilities/components */
}
```

**Uso en CSS:**

```css
/* Transición estándar */
transition: var(--btc-duration-base) var(--btc-ease-standard);

/* Solo propiedades permitidas — nunca 'all' */
transition:
  color var(--btc-duration-fast) var(--btc-ease-standard),
  background-color var(--btc-duration-fast) var(--btc-ease-standard),
  border-color var(--btc-duration-fast) var(--btc-ease-standard),
  box-shadow var(--btc-duration-base) var(--btc-ease-standard),
  transform var(--btc-duration-base) var(--btc-ease-standard),
  opacity var(--btc-duration-fast) var(--btc-ease-standard);
```

---

## Transiciones Permitidas (Tokenizadas)

```css
/* tokens.css */
--btc-transition-colors:
  color, background-color, border-color, text-decoration-color, fill, stroke;
--btc-transition-opacity: opacity;
--btc-transition-transform: transform;
--btc-transition-shadow: box-shadow;
```

**Uso:**

```css
transition:
  var(--btc-transition-colors) var(--btc-duration-fast) var(--btc-ease-standard),
  var(--btc-transition-shadow) var(--btc-duration-base) var(--btc-ease-standard);
```

> **Regla:** Nunca usar `transition: all`. Solo propiedades tokenizadas.

---

## prefers-reduced-motion

```css
/* tokens.css — Automático via @media */
@media (prefers-reduced-motion: reduce) {
  :root {
    --btc-motion-duration-multiplier: 0.01; /* Efectivamente instant */
    --btc-motion-easing: linear;
  }
}
```

### Comportamiento

| Aspecto     | Normal                       | Reduced Motion              |
| ----------- | ---------------------------- | --------------------------- |
| Duraciones  | 120–240ms                    | ×0.01 → ~1-2ms (instant)    |
| Easing      | `cubic-bezier(0.2, 0, 0, 1)` | `linear`                    |
| Animaciones | Activas                      | Desactivadas / instantáneas |

**Aplicación:** Todas las transiciones/animaciones que usan `var(--btc-motion-duration-multiplier)` y `var(--btc-motion-easing)` responden automáticamente.

---

## Animaciones Nombradas (globals.css @layer utilities)

```css
/* Fade */
@keyframes btc-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes btc-fade-out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

/* Slide */
@keyframes btc-slide-up {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes btc-slide-down {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes btc-slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@keyframes btc-slide-in-right {
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Scale */
@keyframes btc-scale-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Utilidades */
.animate-fade-in {
  animation: btc-fade-in var(--btc-duration-base) var(--btc-ease-standard) both;
}
.animate-fade-out {
  animation: btc-fade-out var(--btc-duration-fast) var(--btc-ease-standard) both;
}
.animate-slide-up {
  animation: btc-slide-up var(--btc-duration-base) var(--btc-ease-standard) both;
}
.animate-slide-down {
  animation: btc-slide-down var(--btc-duration-base) var(--btc-ease-standard)
    both;
}
.animate-slide-in-left {
  animation: btc-slide-in-left var(--btc-duration-base) var(--btc-ease-standard)
    both;
}
.animate-slide-in-right {
  animation: btc-slide-in-right var(--btc-duration-base)
    var(--btc-ease-standard) both;
}
.animate-scale-in {
  animation: btc-scale-in var(--btc-duration-fast) var(--btc-ease-standard) both;
}
```

---

## Guía de Uso por Componente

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

## Reglas Nombradas (Movimiento)

| Regla                        | Descripción                                                                                                                  |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Token-Driven Transitions** | Escribir transiciones con tokens: `transition: var(--btc-duration-base) var(--btc-ease-standard)` — nunca valores hardcoded. |
| **No Transition All**        | Solo propiedades tokenizadas (`colors`, `opacity`, `transform`, `shadow`). Nunca `all`.                                      |
| **Reduced Motion First**     | Todas las animaciones respetan `prefers-reduced-motion` via multiplicador + easing swap.                                     |
| **Focus Visible Global**     | `globals.css` define `:focus-visible` global con tokens — consistencia garantizada.                                          |

---

## Validación

- **Duraciones:** Verificar que componentes usan tokens, no valores mágicos
- **Reduced Motion:** Probar con `prefers-reduced-motion: reduce` en DevTools
- **Performance:** Animaciones solo en `transform` y `opacity` para 60fps (excepto color/border en interacciones rápidas)

---

## Referencias

- `tokens.css` — Motion tokens (líneas 96-105, 554-565)
- [`Tokens - Referencia`](/docs/tokens/referencia#motion) — Referencia completa auto-generada
- [`Design`](/docs/design) — Especificación canónica (movimiento integrado en componentes)
- `globals.css` — `@layer utilities` animaciones (líneas 300-400 aprox)
- [Portal — documentación viva](/docs/fundamentos/movimiento) — Documentación viva con ejemplos interactivos
