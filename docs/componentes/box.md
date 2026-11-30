# Box

`btc-box` — Componente primitivo de contenedor/layout para estructurar contenido con espaciado, borde, radio y fondo tokenizados.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/box.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Contenedor de propósito general que reemplaza `div` genéricos con estilos consistentes del sistema. Maneja layout (flex/grid), espaciado interno/externo, bordes, radios, sombras y fondos mediante tokens. No incluye lógica de negocio; es un bloque de construcción para componer tarjetas, paneles, secciones, etc.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-box">
  <slot />
</div>
```

| Parte      | Clase BEM | Descripción                                              | Obligatoria |
| ---------- | --------- | -------------------------------------------------------- | ----------- |
| Contenedor | `btc-box` | Root, maneja layout, spacing, border, radius, shadow, bg | ✅          |

---

## Variantes

| Variante   | Descripción                                         | Tokens Clave                              | Cuándo Usar                          |
| ---------- | --------------------------------------------------- | ----------------------------------------- | ------------------------------------ |
| `default`  | Sin estilos visuales, solo layout                   | `--btc-space-*`                           | Wrapper neutro para flex/grid        |
| `surface`  | Fondo `--btc-bg-surface`, borde sutil               | `--btc-bg-surface`, `--btc-border-subtle` | Paneles, secciones                   |
| `raised`   | Fondo `--btc-bg-raised`, sombra elevation-1         | `--btc-bg-raised`, `--btc-shadow-1`       | Tarjetas, modales, dropdowns         |
| `outlined` | Borde `--btc-border-default`, sin fondo             | `--btc-border-default`                    | Áreas delimitadas sin elevación      |
| `brand`    | Fondo `--btc-bg-brand`, texto `--btc-text-on-brand` | `--btc-bg-brand`, `--btc-text-on-brand`   | Secciones de marca, hero             |
| `muted`    | Fondo `--btc-bg-muted`                              | `--btc-bg-muted`                          | Fondos sutiles, alternancia de filas |

---

## Tokens del Componente

```css
/* Espaciado interno (padding) */
--btc-box-padding-none: 0;
--btc-box-padding-xs: var(--btc-space-1);
--btc-box-padding-sm: var(--btc-space-2);
--btc-box-padding-md: var(--btc-space-4);
--btc-box-padding-lg: var(--btc-space-6);
--btc-box-padding-xl: var(--btc-space-8);

/* Radio */
--btc-box-radius-none: 0;
--btc-box-radius-sm: var(--btc-radius-sm);
--btc-box-radius-md: var(--btc-radius-md);
--btc-box-radius-lg: var(--btc-radius-lg);
--btc-box-radius-xl: var(--btc-radius-xl);
--btc-box-radius-full: var(--btc-radius-full);

/* Borde */
--btc-box-border-width: 1px;
--btc-box-border-color: var(--btc-border-subtle);

/* Sombra/Elevación */
--btc-box-shadow-none: none;
--btc-box-shadow-1: var(--btc-shadow-1);
--btc-box-shadow-2: var(--btc-shadow-2);
--btc-box-shadow-3: var(--btc-shadow-3);

/* Layout (se aplican en el root via utility classes) */
--btc-box-display: flex; /* o grid, block */
--btc-box-gap: var(--btc-space-4);
--btc-box-align: stretch;
--btc-box-justify: flex-start;
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Panel elevado con padding md -->
<div class="btc-box btc-box--raised btc-box--p-md btc-box--radius-md">
  <h3 class="btc-heading">Título</h3>
  <p class="btc-text">Contenido del panel</p>
</div>

<!-- Layout flex con gap -->
<div class="btc-box btc-box--flex btc-box--gap-md btc-box--p-lg">
  <div class="btc-box btc-box--surface btc-box--p-md btc-box--radius-sm">
    Item 1
  </div>
  <div class="btc-box btc-box--surface btc-box--p-md btc-box--radius-sm">
    Item 2
  </div>
</div>

<!-- Sección de marca -->
<section class="btc-box btc-box--brand btc-box--p-xl btc-box--radius-xl">
  <h2 class="btc-heading btc-heading--brand">Bienvenido</h2>
</section>
```

### Atributos ARIA Requeridos

| Elemento   | Atributo                         | Valor                                       |
| ---------- | -------------------------------- | ------------------------------------------- |
| Contenedor | `role`                           | `region` si es landmark; `none` por defecto |
| Contenedor | `aria-label` / `aria-labelledby` | Requerido si `role="region"`                |

---

## Estados Visuales

| Estado   | Descripción   | CSS Selector                             | Tokens                                     |
| -------- | ------------- | ---------------------------------------- | ------------------------------------------ |
| Default  | Reposo        | `.btc-box`                               | Base según variante                        |
| Hover    | Ratón encima  | `.btc-box:hover`                         | Solo si interactivo (ej. tarjeta clicable) |
| Focus    | Teclado/foco  | `.btc-box:focus-visible`                 | Solo si interactivo                        |
| Disabled | Deshabilitado | `.btc-box[disabled], .btc-box--disabled` | `opacity: 0.4`, `pointer-events: none`     |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-box--responsive {
    --btc-box-padding: var(--btc-space-3);
    --btc-box-gap: var(--btc-space-2);
  }
}
```

- **Mobile-first:** Padding base `sm` (8px), gap `sm` (8px)
- **Container queries** para ajustar padding/gap en contenedores estrechos

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Fondo vs texto ≥ 4.5:1; borde ≥ 3:1 si informativo
- [ ] **Focus visible:** Solo si interactivo; anillo tokenizado `--btc-focus-ring-*`
- [ ] **Touch target:** N/A (contenedor); hijos interactivos ≥ 44×44px
- [ ] **ARIA:** `role="region"` + label si es landmark; `role="none"` si solo layout
- [ ] **Teclado:** No es focusable por sí mismo
- [ ] **Reduced motion:** Transiciones de sombra/fondo respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Landmarks correctos (`section`, `aside`, `main`) en lugar de roles genéricos
- [ ] **Color no solo:** Estado nunca solo por color

---

## Ejemplos de Uso

### Panel Básico (Surface)

```html
<div class="btc-box btc-box--surface btc-box--p-md btc-box--radius-md">
  <p>Contenido en panel surface</p>
</div>
```

### Tarjeta Elevada (Raised)

```html
<article
  class="btc-box btc-box--raised btc-box--p-lg btc-box--radius-lg btc-box--shadow-1"
>
  <header>
    <h3 class="btc-heading">Título de la tarjeta</h3>
  </header>
  <div class="btc-text">Descripción o contenido principal.</div>
  <footer
    class="btc-box btc-box--flex btc-box--gap-sm btc-box--justify-end btc-box--p-t-md"
  >
    <button class="btc-btn btc-btn--secondary">Cancelar</button>
    <button class="btc-btn btc-btn--primary">Confirmar</button>
  </footer>
</article>
```

### Layout Grid Responsivo

```html
<div
  class="btc-box btc-box--grid btc-box--gap-md btc-box--grid-cols-1 btc-box--grid-cols-2@md btc-box--grid-cols-3@lg"
>
  <div class="btc-box btc-box--surface btc-box--p-md">Item 1</div>
  <div class="btc-box btc-box--surface btc-box--p-md">Item 2</div>
  <div class="btc-box btc-box--surface btc-box--p-md">Item 3</div>
</div>
```

---

## Migración desde Legacy (si aplica)

| Token Legacy | Token v1.0.0                     | Nota               |
| ------------ | -------------------------------- | ------------------ |
| `--card-*`   | `--btc-box-*` (variante raised)  | Unificado bajo Box |
| `--panel-*`  | `--btc-box-*` (variante surface) | Unificado bajo Box |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Espaciado, Radios, Sombras, Colores
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/box.md) — Ejemplos interactivos (ficha #55)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
