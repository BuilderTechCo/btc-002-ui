# 03 · Tokens — Referencia Completa

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `tokens.css` (single source of truth)  
> **Generado:** Auto-generado desde `tokens.css` — ver [`TOKENS.md`](TOKENS.md) para versión completa con tablas

---

## Resumen por Categoría

| Categoría                                                 | Tokens                     | Archivo Origen                   |
| --------------------------------------------------------- | -------------------------- | -------------------------------- |
| Primitive Color Families                                  | 77 (7 familias × 11 pasos) | `tokens.css` @layer base         |
| Semantic Roles (Light)                                    | ~35                        | `tokens.css` :root               |
| Semantic Roles (Dark)                                     | ~35                        | `tokens.css` [data-theme="dark"] |
| Spacing                                                   | 15                         | `tokens.css`                     |
| Border Radius                                             | 7                          | `tokens.css`                     |
| Typography (families, weights, leading, tracking, scales) | ~40                        | `tokens.css`                     |
| Motion                                                    | 8                          | `tokens.css`                     |
| Z-Index                                                   | 7                          | `tokens.css`                     |
| Elevation / Shadows                                       | 12 (6 light + 6 dark)      | `tokens.css`                     |
| Focus Ring                                                | 3                          | `tokens.css`                     |
| Layout                                                    | 5                          | `tokens.css`                     |
| Button Tokens                                             | 12                         | `tokens.css`                     |
| Dialog Tokens                                             | 6                          | `tokens.css`                     |
| Density                                                   | 3                          | `tokens.css`                     |
| Data Visualization                                        | 24 (8 cat + 9 seq + 7 div) | `tokens.css`                     |
| Transitions                                               | 4                          | `tokens.css`                     |
| Outline/Ghost Variants                                    | ~20                        | `tokens.css`                     |
| Reduced Motion                                            | 3                          | `tokens.css`                     |
| Legacy Aliases                                            | 169 líneas                 | `tokens.css` @layer base         |

**Total:** ~400+ tokens únicos (excluyendo aliases legacy)

---

## Acceso Rápido por Archivo

| Documento                                                                | Contenido                                                                         |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| [`fundamentos/color.md`](fundamentos/color.md)                           | 7 familias primitivas + roles semánticos light/dark + data viz                    |
| [`fundamentos/tipografia.md`](fundamentos/tipografia.md)                 | 3 familias, 11 escalas fluidas, font features, utilidades                         |
| [`fundamentos/espaciado-y-layout.md`](fundamentos/espaciado-y-layout.md) | Base 4px, density tokens, app shell, container queries                            |
| [`fundamentos/elevacion-y-bordes.md`](fundamentos/elevacion-y-bordes.md) | 5 niveles elevación, bordes hairline, radios 2px–999px, focus ring                |
| [`fundamentos/movimiento.md`](fundamentos/movimiento.md)                 | Duraciones, easings, reduced-motion, animaciones nombradas                        |
| [`convencion-nombres.md`](convencion-nombres.md)                         | **Convención canónica de nombres** (prefijo, anatomía, aliases)                   |
| [`TOKENS.md`](TOKENS.md)                                                 | **Referencia completa auto-generada con tablas** — usar como referencia principal |

---

## Convención de Nombres (Canónica)

**Ver documento dedicado:** [`convencion-nombres.md`](convencion-nombres.md)

Incluye:

- Anatomía completa: prefijo, categoría, rol, variante
- Diferencia primitivo vs semántico con ejemplos
- Tabla de categorías (singular, kebab-case)
- Cuándo usar talla vs número
- Reglas para añadir tokens nuevos
- Tabla completa de aliases legacy → canónico

### Resumen Rápido

```
Primitiva:  --btc-{categoría}-{variante}      ej: --btc-radius-md, --btc-space-4
Semántico:  --btc-{categoría}-{rol}-{variante} ej: --btc-color-text-primary, --btc-bg-app
```

**Prefijo obligatorio:** `--btc-` | **Categorías en singular** | **Kebab-case siempre** | **Semánticos = var(primitiva)**

---

## Mecanismo de Theming (Multi-Organización)

El sistema soporta theming para múltiples organizaciones vía **CSS Custom Properties** en `:root` y `[data-theme]`:

```css
/* Light (default) */
:root {
  --btc-bg-app: var(--btc-color-canvas-100);
  --btc-text-primary: var(--btc-color-warm-950);
  /* ... */
}

/* Dark */
[data-theme='dark'] {
  --btc-bg-app: var(--btc-color-forest-950);
  --btc-text-primary: var(--btc-color-canvas-100);
  /* ... */
}

/* Organización custom (ejemplo) */
[data-org='acme'] {
  --btc-color-coral-600: #ac2b1e; /* Override brand color */
  --btc-action-primary: var(--btc-color-coral-600);
  --btc-border-focus: var(--btc-color-coral-600);
  --btc-text-brand: var(--btc-color-coral-600);
}
```

**Principio:** Solo sobrescribir **primitivas de marca** (coral, forest). Los roles semánticos se recalculan automáticamente.

---

## Validación Automatizada

```bash
# Verificar convención de nombres + integridad tokens
node scripts/check-tokens.mjs

# Verificar DS completo (incluye convención)
node scripts/validate-ds.mjs

# WCAG AA contraste (69 pares semánticos)
pnpm test:storybook

# CVD Delta E ≥ 8 (34 pares categóricos)
pnpm test:storybook

# Lint CSS
pnpm check:design

# Build producción
pnpm build

# Todo
pnpm test:static
```

**Resultado actual:** ✅ 0 fallos críticos, 13 limitaciones conocidas documentadas, 28/34 pares CVD OK.

---

## Referencia Completa

Ver [`TOKENS.md`](TOKENS.md) — archivo auto-generado con todas las tablas detalladas por categoría.

---

## Archivos Relacionados

- [`tokens.css`](../src/styles/tokens.css) — **Fuente de verdad única**
- [`globals.css`](../src/styles/globals.css) — `@theme inline` mapping a Tailwind v4
- `tokens.css` (aliases legacy incluidos) — 169 líneas aliases legacy (deprecated v2.0.0)
- [`DESIGN.md`](DESIGN.md) — Especificación canónica con reglas nombradas
- [`convencion-nombres.md`](convencion-nombres.md) — **Convención canónica de nombres**
