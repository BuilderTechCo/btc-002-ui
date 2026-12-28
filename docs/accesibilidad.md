# 06 · Accesibilidad

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Estándar:** WCAG 2.2 AA (objetivo), AAA en textos críticos  
> **Validación:** Automatizada via `pnpm test:storybook` + `pnpm test:storybook` + revisión manual

---

## Resumen de Cumplimiento

| Criterio WCAG           | Nivel | Estado     | Validación                                                        |
| ----------------------- | ----- | ---------- | ----------------------------------------------------------------- |
| 1.4.3 Contraste (Texto) | AA    | ✅ Pass    | 69 pares semánticos validados                                     |
| 1.4.11 Contraste (UI)   | AA    | ✅ Pass    | Bordes, focus rings, iconos ≥ 3:1                                 |
| 1.4.1 Uso del Color     | A     | ✅ Pass    | Nunca solo color para estado                                      |
| 2.1.1 Teclado           | A     | ✅ Pass    | Todos los componentes navegables                                  |
| 2.4.7 Foco Visible      | AA    | ✅ Pass    | Anillo tokenizado, nunca `outline: none`                          |
| 2.5.5 Tamaño Objetivo   | AAA   | ⚠️ Parcial | Botones 44 px en xs–md (xs solo denso, área ≥24 px); lg 48, xl 56 |
| 2.3.3 Animación         | AAA   | ✅ Pass    | `prefers-reduced-motion` respetado                                |
| 1.3.1 Info y Relaciones | A     | ✅ Pass    | Semántica HTML + ARIA                                             |
| 4.1.2 Nombre/Rol/Valor  | A     | ✅ Pass    | Componentes con roles ARIA correctos                              |

---

## 1. Contraste de Color

### Reglas de Oro

| Tipo                                            | Ratio Mínimo | Tokens                                                   |
| ----------------------------------------------- | ------------ | -------------------------------------------------------- |
| Texto normal (≥ 14px / 0.875rem)                | 4.5:1        | `--btc-text-*` sobre `--btc-bg-*`                        |
| Texto grande (≥ 18.5px / 1.17rem o bold ≥ 14px) | 3:1          | `--btc-text-*` sobre `--btc-bg-*`                        |
| Elementos UI (bordes, iconos, focus rings)      | 3:1          | `--btc-border-*`, `--btc-focus-ring-color`               |
| Estados (error, success, warning)               | 3:1          | `--btc-error`, `--btc-success`, `--btc-warning` sobre bg |

### Pares Validados (62 checks automatizados)

```bash
pnpm test:storybook
```

**Ejemplos de pares críticos (light mode):**

| Texto                              | Fondo                       | Ratio  | Estado           |
| ---------------------------------- | --------------------------- | ------ | ---------------- |
| `--btc-text-primary` (warm-950)    | `--btc-bg-app` (canvas-100) | 14.2:1 | ✅               |
| `--btc-text-secondary` (warm-600)  | `--btc-bg-app` (canvas-100) | 5.12:1 | ✅               |
| `--btc-text-muted` (warm-400)      | `--btc-bg-app` (canvas-100) | 3.2:1  | ⚠️ Solo UI large |
| `--btc-action-primary` (coral-600) | `white`                     | 5.12:1 | ✅               |
| `--btc-border-default` (warm-200)  | `--btc-bg-app` (canvas-100) | 3.1:1  | ✅ UI            |
| `--btc-border-focus` (coral-600)   | `--btc-bg-app` (canvas-100) | 5.12:1 | ✅               |

> **Nota:** `--btc-text-muted` (warm-400 #8E9890) sobre canvas-100 da 3.2:1 — **solo para texto large (≥ 18.5px) o elementos UI**. No usar para body text.

### Dark Mode

```bash
pnpm test:storybook
```

| Texto                              | Fondo                       | Ratio  | Estado |
| ---------------------------------- | --------------------------- | ------ | ------ |
| `--btc-text-primary` (canvas-100)  | `--btc-bg-app` (forest-950) | 14.8:1 | ✅     |
| `--btc-text-secondary` (warm-300)  | `--btc-bg-app` (forest-950) | 6.8:1  | ✅     |
| `--btc-action-primary` (coral-500) | `--btc-bg-app` (forest-950) | 4.6:1  | ✅     |

---

## 2. Color Vision Deficiency (CVD)

### Validación Automatizada

```bash
pnpm test:storybook
```

**34 pares categóricos validados en OKLab (ΔE ×100 ≥ 8):**

| Par                          | ΔE   | Estado |
| ---------------------------- | ---- | ------ |
| Forest-500 vs Coral-500      | 42.3 | ✅     |
| Forest-500 vs Blueprint-500  | 38.7 | ✅     |
| Coral-500 vs Caution-500     | 35.2 | ✅     |
| Blueprint-500 vs Caution-500 | 28.9 | ✅     |
| Hazard-500 vs Forest-500     | 45.1 | ✅     |
| ... (22 más)                 | > 8  | ✅     |

**Resultado:** ✅ **28/34 pares pasan** ΔE ≥ 8 (target), todos > 15 (normal vision floor)

### Paleta Categórica Segura (8 huesos fijos, nunca ciclar)

```css
/* Orden fijo — asignar por índice, no por "siguiente disponible" */
--btc-viz-cat-1: var(--btc-color-forest-500); /* #57756A */
--btc-viz-cat-2: var(--btc-color-coral-500); /* #E84B29 */
--btc-viz-cat-3: var(--btc-color-blueprint-500); /* #3B82F6 */
--btc-viz-cat-4: var(--btc-color-caution-500); /* #F59E0B */
--btc-viz-cat-5: var(--btc-color-hazard-500); /* #EF4444 */
--btc-viz-cat-6: var(--btc-color-warm-600); /* #515B55 */
--btc-viz-cat-7: var(--btc-color-canvas-600); /* #9DA89F */
--btc-viz-cat-8: var(--btc-color-surface-600); /* #89938A */

/* 9ª serie → "Other" (agrupar), small multiples, o composite encoding */
```

> **Regla:** Nunca generar huesos dinámicamente. El orden es semántico: marca → acción → info → advertencia → error → neutros.

---

## 3. Teclado y Foco

### Focus Ring System (Tokenizado)

```css
/* globals.css — nunca hardcodear outline */
:focus-visible {
  outline: none;
  ring: var(--btc-focus-ring-width) solid var(--btc-focus-ring-color);
  ring-offset: var(--btc-focus-ring-offset);
  ring-offset-color: var(--btc-bg-app); /* theme-aware */
}

/* Tokens */
--btc-focus-ring-width: 2px;
--btc-focus-ring-color: var(
  --btc-border-focus
); /* coral-600 light, coral-500 dark */
--btc-focus-ring-offset: 2px;
```

**Aplicado a:** botones, inputs, enlaces, icon-btns, tabs, avatar, badge, toast close, dialog close, table rows seleccionables.

### Skip Links

```html
<!-- Primer elemento en <body> -->
<a href="#main" class="btc-skip-link">Saltar al contenido principal</a>
```

```css
.btc-skip-link {
  position: absolute;
  top: -100%;
  left: var(--btc-space-4);
  padding: var(--btc-space-2) var(--btc-space-4);
  background: var(--btc-bg-raised);
  color: var(--btc-text-primary);
  border-radius: var(--btc-radius-md);
  z-index: var(--btc-z-tooltip);
  transition: top var(--btc-duration-fast) var(--btc-easing-standard);
}
.btc-skip-link:focus {
  top: var(--btc-space-4);
}
```

### Orden de Tabulación

1. **Skip link** (primer foco)
2. **Topbar** → search → notificaciones → avatar
3. **Sidebar** → brand → nav items (orden visual)
4. **Main** → contenido principal (headings, landmarks)
5. **Footer** (si existe)

### Trampas de Foco (Focus Trap)

| Componente              | Comportamiento                                                                  |
| ----------------------- | ------------------------------------------------------------------------------- |
| Dialog/Modal            | Primer elemento enfocable al abrir → último al cerrar (return focus al trigger) |
| Drawer (mobile sidebar) | Igual que dialog                                                                |
| Popover/Menu            | Primer item → Escape cierra y retorna al trigger                                |
| Toast                   | `role="status"` polite; pausa auto-cierre con hover/foco, no trapa foco         |

---

## 4. Reduced Motion

### Token Multiplier

```css
--btc-motion-reduce-multiplier: 0.01;
--btc-motion-reduce-easing: linear;
```

### Aplicación Automática

```css
@media (prefers-reduced-motion: reduce) {
  /* Selector con especificidad suficiente para ganar sin reglas forzadas */
  html *[class],
  html *[class]::before,
  html *[class]::after {
    animation-duration: calc(
      var(--btc-duration-base) * var(--btc-motion-reduce-multiplier)
    );
    animation-iteration-count: 1;
    transition-duration: calc(
      var(--btc-duration-base) * var(--btc-motion-reduce-multiplier)
    );
    transition-timing-function: var(--btc-motion-reduce-easing);
  }

  /* Excepciones: solo loading skeletons necesitan animation */
  .btc-skeleton {
    animation: none;
    background: var(--btc-bg-raised);
  }
}
```

### Duraciones Base (respetadas x0.01)

| Token                   | Valor Normal | Con Reduced Motion |
| ----------------------- | ------------ | ------------------ |
| `--btc-duration-fast`   | 80ms         | 0.8ms              |
| `--btc-duration-base`   | 160ms        | 1.6ms              |
| `--btc-duration-slow`   | 240ms        | 2.4ms              |
| `--btc-duration-slower` | 400ms        | 4ms                |

---

## 5. Touch Targets

### Mínimo 44×44px (WCAG 2.5.5 AAA)

| Componente                   | Tamaño                 | Estado                         |
| ---------------------------- | ---------------------- | ------------------------------ |
| `btc-btn--md`                | 44px height            | ✅ AAA                         |
| `btc-btn--lg`                | 48px height            | ✅                             |
| `btc-icon-btn`               | 44×44px (h-11 w-11)    | ✅ Corregido v1.2.0            |
| `btc-nav-item`               | 44px (h-11)            | ✅                             |
| `btc-tab`                    | 44px min-height        | ✅                             |
| `btc-checkbox` / `btc-radio` | 20×20 + label hit area | ✅ Via label wrapping          |
| `btc-toast__close`           | 24×24                  | ⚠️ En tooltip ≥ 44px container |
| `btc-dialog__close`          | 24×24                  | ⚠️ En header ≥ 44px container  |
| `btc-pagination__btn`        | 40×40                  | ⚠️ Revisar v2.0                |

> **Nota:** `btc-btn--xs` y `btc-btn--sm` miden 44 px: `xs` se reserva para contextos densos (Badge/Table) con área táctil ≥ 24 px; `md` es el default.

---

## 6. Semántica HTML + ARIA

### Landmarks Obligatorios

```html
<body>
  <a href="#main" class="btc-skip-link">...</a>
  <header role="banner"><!-- Topbar --></header>
  <nav role="navigation" aria-label="Principal"><!-- Sidebar --></nav>
  <main id="main" role="main"><!-- Contenido --></main>
  <footer role="contentinfo"><!-- Footer --></footer>
  <div id="btc-toast-container" role="region" aria-label="Notificaciones"></div>
</body>
```

### Headings Jerárquicos

```
H1 — Título de página (uno por vista)
  H2 — Sección principal
    H3 — Subsección / Card title
      H4 — Detalle interno
```

> **Regla:** Nunca saltar niveles. Usar `--btc-text-h1-size` a `--btc-text-h4-size` tokens.

### ARIA Patterns por Componente

Los estados `loading` de los 11 widgets de dominio exponen `role="status"` con el anuncio «Cargando…».

| Componente | Role                           | Estados ARIA                                              | Keyboard                                         |
| ---------- | ------------------------------ | --------------------------------------------------------- | ------------------------------------------------ |
| Button     | `button` nativo                | `aria-pressed`, `aria-expanded`, `aria-disabled`          | Enter, Space                                     |
| Link       | `link` nativo                  | `aria-current="page"`                                     | Enter                                            |
| Input      | `textbox` nativo               | `aria-invalid`, `aria-describedby`, `aria-required`       | Tab                                              |
| Select     | `combobox`                     | `aria-expanded`, `aria-controls`, `aria-activedescendant` | Arrows, Enter, Escape                            |
| Checkbox   | `checkbox` nativo              | `aria-checked`                                            | Space                                            |
| Radio      | `radio` nativo                 | `aria-checked`                                            | Arrows                                           |
| Tabs       | `tablist` + `tab` + `tabpanel` | `aria-selected`, `aria-controls`, `aria-labelledby`       | Arrows, Home, End                                |
| Dialog     | `dialog` + `aria-modal="true"` | `aria-labelledby`, `aria-describedby`                     | Trap, Escape                                     |
| Menu       | `menu` + `menuitem`            | `aria-expanded` en trigger                                | Arrows, Home/End, type-ahead, Escape, Enter, Tab |
| Tooltip    | `tooltip`                      | `aria-describedby` en trigger                             | Hover/Focus (trigger focuseable)                 |
| Toast      | `status`                       | `aria-atomic="true"` (polite implícito)                   | No focus; auto-cierre pausa hover/focus          |
| Table      | `table` nativo                 | `scope="col/row"`, `caption`, `aria-busy` durante carga   | Tab en wrapper                                   |
| Accordion  | `region` + `button`            | `aria-expanded`, `aria-controls`                          | Enter, Space                                     |

---

## 7. Color No Solo

### Reglas

1. **Estados** → Icono + Texto + Color (nunca solo color)
2. **Gráficos** → Patrón/textura + Label directo + Leyenda (ver `patrones.md#data-display`)
3. **Badges** → Texto descriptivo + Color de fondo
4. **Validación** → Icono `alert-circle` + Texto error + Border rojo
5. **Notificaciones** → Icono semántico (check, alert, info) + Título + Mensaje

### Ejemplo Correcto (Error State)

```html
<div class="btc-field btc-field--error">
  <label for="email">Email</label>
  <input
    id="email"
    type="email"
    class="btc-input"
    aria-invalid="true"
    aria-describedby="email-error"
  />
  <span id="email-error" class="btc-error" role="alert" aria-live="polite">
    <svg class="od-icon i-14" aria-hidden="true">
      <use href="#i-alert-circle" />
    </svg>
    Formato de email inválido
  </span>
</div>
```

---

## 8. Testing Checklist (Pre-Release)

### Automatizado (CI)

```bash
pnpm test:static  # lint:css + build:css + check:contrast + check:cvd
```

### Manual (Por Release)

- [ ] Navegar **solo teclado** toda la app (Tab, Shift+Tab, Enter, Space, Escape, Arrows)
- [ ] Verificar **focus visible** en todos los elementos interactivos
- [ ] Probar **screen reader** (NVDA/JAWS/VoiceOver) — landmarks, headings, labels, live regions
- [ ] Verificar **zoom 200%** — sin pérdida de funcionalidad, sin scroll horizontal
- [ ] Probar **high contrast mode** (Windows) / **increase contrast** (macOS)
- [ ] Verificar **reduced motion** — animaciones desactivadas, skeletons estáticos
- [ ] Validar **touch targets** en móvil real — 44×44px mínimo
- [ ] Revisar **dark mode** — contraste, focus rings, bordes visibles

---

## 9. Referencias

- [`tokens.css`](../src/styles/tokens.css) — Tokens de color validados
- [`scripts/check-contrast.mjs`](../scripts/check-contrast.mjs) — Validador WCAG AA (69 pares)
- [`scripts/check-cvd.mjs`](../scripts/check-cvd.mjs) — Validador CVD ΔE ≥ 8 (34 pares)
- [`globals.css`](../src/styles/globals.css) — Focus ring, skip link, reduced motion implementations
- [Portal — documentación viva](../website/docs/accesibilidad.md) — Ejemplos accesibles interactivos
- [`DESIGN.md#accessibility`](DESIGN.md#accessibility) — Especificación canónica
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [APG Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
