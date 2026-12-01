# Icon

`btc-icon` — Componente primitivo para renderizar iconos SVG del sistema con tamaño, color y peso de trazo tokenizados.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/icon.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Renderiza iconos SVG (Lucide u otros) usando exclusivamente tokens del sistema para tamaño (`--btc-icon-size-*`), color (`--btc-text-*`, `--btc-action-*`) y peso de trazo (`--btc-icon-stroke-*`). No incluye lógica de negocio ni estado interactivo; es un primitivo de presentación pura.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<span class="btc-icon" aria-hidden="true">
  <svg class="btc-icon__svg" aria-hidden="true"><use href="#i-<nombre>" /></svg>
</span>
```

| Parte      | Clase BEM       | Descripción                                | Obligatoria |
| ---------- | --------------- | ------------------------------------------ | ----------- |
| Contenedor | `btc-icon`      | Root, maneja tamaño y color                | ✅          |
| SVG        | `btc-icon__svg` | Elemento SVG inline, hereda `currentColor` | ✅          |

---

## Variantes

| Variante   | Descripción                                    | Tokens Clave                                                           | Cuándo Usar                           |
| ---------- | ---------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- |
| `default`  | Tamaño md, color `text-primary`, stroke normal | `--btc-icon-size-md`, `--btc-text-primary`, `--btc-icon-stroke-normal` | Uso general                           |
| `sm`       | Tamaño sm                                      | `--btc-icon-size-sm`                                                   | Espacios reducidos, botones compactos |
| `lg`       | Tamaño lg                                      | `--btc-icon-size-lg`                                                   | Encabezados, tarjetas destacadas      |
| `xl`       | Tamaño xl                                      | `--btc-icon-size-xl`                                                   | Hero, empty states                    |
| `brand`    | Color `text-brand`                             | `--btc-text-brand`                                                     | Iconos de marca/identidad             |
| `on-brand` | Color `text-on-brand`                          | `--btc-text-on-brand`                                                  | Sobre fondos de marca                 |
| `muted`    | Color `text-muted`                             | `--btc-text-muted`                                                     | Iconos decorativos/secundarios        |
| `action`   | Color `action-primary`                         | `--btc-action-primary`                                                 | Iconos dentro de botones primarios    |
| `error`    | Color `error`                                  | `--btc-error`                                                          | Iconos de estado error                |
| `success`  | Color `success`                                | `--btc-success`                                                        | Iconos de estado éxito                |
| `warning`  | Color `warning`                                | `--btc-warning`                                                        | Iconos de estado advertencia          |

---

## Tokens del Componente

```css
/* Shape */
--btc-icon-size-xs: var(--btc-icon-size-xs); /* 12px */
--btc-icon-size-sm: var(--btc-icon-size-sm); /* 16px */
--btc-icon-size-md: var(--btc-icon-size-md); /* 20px */
--btc-icon-size-lg: var(--btc-icon-size-lg); /* 24px */
--btc-icon-size-xl: var(--btc-icon-size-xl); /* 32px */
--btc-icon-size-2xl: var(--btc-icon-size-2xl); /* 40px */

--btc-icon-stroke-thin: var(--btc-icon-stroke-thin); /* 1.5 */
--btc-icon-stroke-normal: var(--btc-icon-stroke-normal); /* 2 */
--btc-icon-stroke-bold: var(--btc-icon-stroke-bold); /* 2.5 */

/* Color se hereda via currentColor; usar clases utilitarias btc-text-* o btc-action-* */
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Ejemplo mínimo accesible (decorativo) -->
<span class="btc-icon btc-icon--md" aria-hidden="true">
  <svg class="btc-icon__svg" aria-hidden="true"><use href="#i-home" /></svg>
</span>

<!-- Con label visible para screen readers -->
<button class="btc-btn" aria-label="Configuración">
  <span class="btc-icon" aria-hidden="true">
    <svg class="btc-icon__svg"><use href="#i-settings" /></svg>
  </span>
</button>
```

### Atributos ARIA Requeridos

| Elemento          | Atributo      | Valor                                                        |
| ----------------- | ------------- | ------------------------------------------------------------ |
| Contenedor        | `aria-hidden` | `true` (siempre, salvo que sea el único contenido accesible) |
| SVG               | `aria-hidden` | `true`                                                       |
| Padre interactivo | `aria-label`  | Requerido si el icono es el único contenido                  |

---

## Estados Visuales

| Estado   | Descripción   | CSS Selector                               | Tokens                       |
| -------- | ------------- | ------------------------------------------ | ---------------------------- |
| Default  | Reposo        | `.btc-icon`                                | Base (hereda `currentColor`) |
| Hover    | Ratón encima  | `.btc-icon:hover`                          | Hereda del padre interactivo |
| Focus    | Teclado/foco  | `.btc-icon:focus-visible`                  | Hereda del padre interactivo |
| Disabled | Deshabilitado | `.btc-icon[disabled], .btc-icon--disabled` | `opacity: 0.4`               |

---

## Responsive / Container Queries

```css
/* El tamaño se controla via variantes de clase, no container queries */
@container (max-width: 320px) {
  .btc-icon--auto {
    --btc-icon-size: var(--btc-icon-size-sm);
  }
}
```

- **Mobile-first:** Tamaño base `md` (20px)
- **Touch targets:** El contenedor padre debe garantizar 44×44px si es interactivo

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Icono decorativo → no aplica; icono informativo ≥ 3:1 vs fondo
- [ ] **Focus visible:** Delegado al padre interactivo (botón, enlace)
- [ ] **Touch target:** Padre interactivo ≥ 44×44px
- [ ] **ARIA:** `aria-hidden="true"` en iconos decorativos; `aria-label` en padre si es único contenido
- [ ] **Teclado:** No es focusable por sí mismo
- [ ] **Reduced motion:** No aplica (sin animación propia)
- [ ] **Screen reader:** Oculto por defecto; texto alternativo en padre
- [ ] **Color no solo:** Si comunica estado, acompañar con texto o icono semántico

---

## Ejemplos de Uso

### Básico (decorativo)

```html
<span class="btc-icon" aria-hidden="true">
  <svg class="btc-icon__svg"><use href="#i-user" /></svg>
</span>
```

### Tamaño Grande + Color Marca

```html
<span class="btc-icon btc-icon--xl btc-text-brand" aria-hidden="true">
  <svg class="btc-icon__svg"><use href="#i-logo" /></svg>
</span>
```

### Dentro de Botón (accesible)

```html
<button class="btc-btn btc-btn--secondary" aria-label="Añadir elemento">
  <span class="btc-icon btc-icon--sm" aria-hidden="true">
    <svg class="btc-icon__svg"><use href="#i-plus" /></svg>
  </span>
  <span class="btc-btn__label">Añadir</span>
</button>
```

### Estado Error

```html
<span class="btc-icon btc-icon--md btc-text-error" aria-hidden="true">
  <svg class="btc-icon__svg"><use href="#i-alert-circle" /></svg>
</span>
```

---

## Migración desde Legacy (si aplica)

| Token Legacy      | Token v1.0.0          | Nota                  |
| ----------------- | --------------------- | --------------------- |
| `--icon-size-*`   | `--btc-icon-size-*`   | Prefijo estandarizado |
| `--icon-stroke-*` | `--btc-icon-stroke-*` | Prefijo estandarizado |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Iconografía
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/icon.md) — Ejemplos interactivos (ficha #54)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
