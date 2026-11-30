# Drawer

`btc-drawer` — Panel lateral deslizable (overlay) para navegación, formularios, filtros o contenido contextual, con soporte multi-posición (left/right/top/bottom) y tamaños responsivos.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/drawer.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Superficie contenedora que **desliza desde el borde de la viewport** superponiendo contenido principal. Usos: navegación móvil (sidebar), filtros laterales, carrito lateral, formularios multi-paso, confirmaciones, paneles de detalle. Diferencia vs `Dialog`: Drawer = anclado a borde, puede ser no-modal, altura/full-width variable; Dialog = centrado, siempre modal, foco atrapado obligatorio. Diferencia vs `Sidebar`: Drawer = overlay temporal; Sidebar = layout persistente.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div
  class="btc-drawer"
  id="drawer-filtros"
  role="dialog"
  aria-modal="true"
  aria-label="Filtros de búsqueda"
  data-placement="right"
  data-size="md"
  hidden
>
  <!-- Overlay backdrop -->
  <div class="btc-drawer__backdrop" aria-hidden="true" tabindex="-1"></div>

  <!-- Panel principal -->
  <div class="btc-drawer__panel" role="document">
    <!-- Header opcional -->
    <header class="btc-drawer__header">
      <h2 class="btc-drawer__title">Filtros</h2>
      <button
        type="button"
        class="btc-drawer__close"
        aria-label="Cerrar filtros"
      >
        <svg class="btc-icon"><use href="#i-x" /></svg>
      </button>
    </header>

    <!-- Contenido scrollable -->
    <div
      class="btc-drawer__content"
      role="region"
      aria-label="Contenido de filtros"
    >
      <slot>Contenido del drawer</slot>
    </div>

    <!-- Footer opcional (acciones) -->
    <footer class="btc-drawer__footer">
      <button
        type="button"
        class="btc-btn btc-btn--secondary btc-drawer__cancel"
      >
        Limpiar
      </button>
      <button type="button" class="btc-btn btc-btn--primary btc-drawer__apply">
        Aplicar
      </button>
    </footer>
  </div>
</div>

<!-- Trigger externo -->
<button
  type="button"
  class="btc-btn btc-btn--secondary"
  data-drawer-trigger="drawer-filtros"
  aria-haspopup="dialog"
  aria-controls="drawer-filtros"
>
  <svg class="btc-icon"><use href="#i-filter" /></svg>
  <span>Filtros</span>
</button>
```

| Parte    | Clase BEM              | Descripción                                               | Obligatoria |
| -------- | ---------------------- | --------------------------------------------------------- | ----------- |
| Root     | `btc-drawer`           | Contenedor overlay + panel, `role="dialog"`, `aria-modal` | ✅          |
| Backdrop | `btc-drawer__backdrop` | Capa semitransparente, click para cerrar                  | ✅          |
| Panel    | `btc-drawer__panel`    | Panel deslizable, `role="document"`                       | ✅          |
| Header   | `btc-drawer__header`   | Título + botón cerrar (sticky top)                        | ❌          |
| Title    | `btc-drawer__title`    | Título del drawer                                         | ❌          |
| Close    | `btc-drawer__close`    | Botón cerrar (icono X)                                    | ❌          |
| Content  | `btc-drawer__content`  | Área scrollable, `role="region"`                          | ✅          |
| Footer   | `btc-drawer__footer`   | Acciones (sticky bottom)                                  | ❌          |

---

## Variantes

| Variante     | Descripción                        | Tokens Clave                                       | Cuándo Usar                                   |
| ------------ | ---------------------------------- | -------------------------------------------------- | --------------------------------------------- |
| `right`      | Desliza desde derecha (default)    | `--btc-drawer-width-md`, `--btc-drawer-width-lg`   | Filtros, carrito, detalle                     |
| `left`       | Desliza desde izquierda            | `--btc-drawer-width-md`                            | Navegación móvil, menú principal              |
| `top`        | Desliza desde arriba               | `--btc-drawer-height-md`                           | Notificaciones, banners, pickers              |
| `bottom`     | Desliza desde abajo (bottom sheet) | `--btc-drawer-height-md`, `--btc-drawer-height-lg` | Acciones móviles, share sheet, confirmaciones |
| `full`       | Ancho/alto completo (mobile)       | `100vw` / `100vh`                                  | Formularios complejos, wizards en móvil       |
| `non-modal`  | Sin backdrop, no atrapa foco       | `--btc-drawer-backdrop-bg: transparent`            | Paneles informacionales, inspección           |
| `persistent` | No se cierra al click fuera/Escape | `data-persistent="true"`                           | Sidebar navegación desktop                    |

---

## Tokens del Componente

```css
/* Dimensiones panel */
--btc-drawer-width-sm: 280px;
--btc-drawer-width-md: 360px;
--btc-drawer-width-lg: 480px;
--btc-drawer-width-xl: 600px;
--btc-drawer-width-full: 100vw;

--btc-drawer-height-sm: 240px;
--btc-drawer-height-md: 400px;
--btc-drawer-height-lg: 600px;
--btc-drawer-height-full: 100vh;

/* Backdrop */
--btc-drawer-backdrop-bg: rgba(0, 0, 0, 0.4);
--btc-drawer-backdrop-backdrop-filter: blur(2px);
--btc-drawer-backdrop-z: var(--z-btc-drawer-backdrop); /* 40 */

/* Panel */
--btc-drawer-panel-bg: var(--btc-bg-surface);
--btc-drawer-panel-shadow: var(--btc-shadow-3);
--btc-drawer-panel-z: var(--z-btc-drawer); /* 50 */
--btc-drawer-panel-radius: var(--btc-radius-xl) 0 0 var(--btc-radius-xl); /* right */
--btc-drawer-panel-radius-left: 0 var(--btc-radius-xl) var(--btc-radius-xl) 0; /* left */
--btc-drawer-panel-radius-top: 0 0 var(--btc-radius-xl) var(--btc-radius-xl); /* top */
--btc-drawer-panel-radius-bottom: var(--btc-radius-xl) var(--btc-radius-xl) 0 0; /* bottom */

/* Header */
--btc-drawer-header-padding: var(--btc-space-4) var(--btc-space-6);
--btc-drawer-header-border: var(--btc-border-subtle);
--btc-drawer-title-font-size: var(--btc-text-h4);
--btc-drawer-title-font-weight: var(--btc-font-weight-semibold);
--btc-drawer-close-size: 40px;
--btc-drawer-close-icon-size: var(--btc-icon-size-md);

/* Content */
--btc-drawer-content-padding: var(--btc-space-6);
--btc-drawer-content-max-height: calc(100vh - 120px); /* Header + footer */

/* Footer */
--btc-drawer-footer-padding: var(--btc-space-4) var(--btc-space-6);
--btc-drawer-footer-border: var(--btc-border-subtle);
--btc-drawer-footer-gap: var(--btc-space-3);

/* Animación */
--btc-drawer-duration: var(--btc-duration-base); /* 200ms */
--btc-drawer-easing: var(--btc-ease-standard);
--btc-drawer-transition:
  transform var(--btc-drawer-duration) var(--btc-drawer-easing),
  opacity var(--btc-drawer-duration) var(--btc-drawer-easing);

/* Estados */
--btc-drawer-backdrop-hidden-opacity: 0;
--btc-drawer-backdrop-visible-opacity: 1;
--btc-drawer-panel-hidden-translate-x: 100%; /* right */
--btc-drawer-panel-hidden-translate-x-left: -100%; /* left */
--btc-drawer-panel-hidden-translate-y: -100%; /* top */
--btc-drawer-panel-hidden-translate-y-bottom: 100%; /* bottom */
--btc-drawer-panel-visible-translate: 0;
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Drawer derecha (filtros) -->
<div
  class="btc-drawer"
  id="drawer-filtros"
  role="dialog"
  aria-modal="true"
  aria-label="Filtros de productos"
  data-placement="right"
  data-size="md"
  hidden
>
  <div class="btc-drawer__backdrop" aria-hidden="true" tabindex="-1"></div>
  <div class="btc-drawer__panel">
    <header class="btc-drawer__header">
      <h2 class="btc-drawer__title">Filtros</h2>
      <button
        type="button"
        class="btc-drawer__close"
        aria-label="Cerrar filtros"
      >
        <svg class="btc-icon"><use href="#i-x" /></svg>
      </button>
    </header>
    <div
      class="btc-drawer__content"
      role="region"
      aria-label="Opciones de filtrado"
    >
      <!-- Contenido: checkboxes, ranges, selects -->
      <fieldset class="btc-fieldset">
        <legend class="btc-legend">Categoría</legend>
        <div class="btc-checkbox-group">...</div>
      </fieldset>
      <fieldset class="btc-fieldset">
        <legend class="btc-legend">Rango de precio</legend>
        <div class="btc-slider btc-slider--range" data-min="0" data-max="1000">
          ...
        </div>
      </fieldset>
    </div>
    <footer class="btc-drawer__footer">
      <button
        type="button"
        class="btc-btn btc-btn--secondary btc-drawer__cancel"
      >
        Limpiar
      </button>
      <button type="button" class="btc-btn btc-btn--primary btc-drawer__apply">
        Aplicar (3)
      </button>
    </footer>
  </div>
</div>

<!-- Bottom sheet (acciones móvil) -->
<div
  class="btc-drawer btc-drawer--bottom"
  id="drawer-acciones"
  role="dialog"
  aria-modal="true"
  aria-label="Opciones de compartir"
  data-placement="bottom"
  data-size="sm"
  hidden
>
  <div class="btc-drawer__backdrop" aria-hidden="true" tabindex="-1"></div>
  <div class="btc-drawer__panel">
    <header class="btc-drawer__header">
      <h2 class="btc-drawer__title">Compartir</h2>
      <button type="button" class="btc-drawer__close" aria-label="Cerrar">
        <svg class="btc-icon"><use href="#i-x" /></svg>
      </button>
    </header>
    <div class="btc-drawer__content" role="region">
      <div class="btc-box btc-box--grid btc-box--gap-md btc-box--grid-cols-3">
        <button class="btc-btn btc-btn--ghost" type="button">
          <svg class="btc-icon"><use href="#i-share" /></svg
          ><span>Copiar enlace</span>
        </button>
        <button class="btc-btn btc-btn--ghost" type="button">
          <svg class="btc-icon"><use href="#i-mail" /></svg><span>Email</span>
        </button>
        <button class="btc-btn btc-btn--ghost" type="button">
          <svg class="btc-icon"><use href="#i-message-square" /></svg
          ><span>WhatsApp</span>
        </button>
      </div>
    </div>
  </div>
</div>

<!-- Trigger externo -->
<button
  type="button"
  class="btc-btn btc-btn--secondary"
  data-drawer-trigger="drawer-filtros"
  aria-haspopup="dialog"
  aria-controls="drawer-filtros"
>
  <svg class="btc-icon"><use href="#i-filter" /></svg>
  <span>Filtros</span>
  <span class="btc-badge" aria-label="3 filtros activos">3</span>
</button>
```

### Atributos ARIA Requeridos

| Elemento  | Atributo                         | Valor                                |
| --------- | -------------------------------- | ------------------------------------ |
| Root      | `role`                           | `dialog`                             |
| Root      | `aria-modal`                     | `true` (modal) / `false` (non-modal) |
| Root      | `aria-label` / `aria-labelledby` | Título accesible                     |
| Root      | `hidden`                         | Presente cuando cerrado              |
| Backdrop  | `aria-hidden`                    | `true`                               |
| Backdrop  | `tabindex`                       | `-1` (evita focus accidental)        |
| Panel     | `role`                           | `document`                           |
| Close btn | `type`                           | `button`                             |
| Close btn | `aria-label`                     | "Cerrar [título]"                    |
| Content   | `role`                           | `region`                             |
| Content   | `aria-label`                     | "Contenido de [título]"              |
| Trigger   | `aria-haspopup`                  | `dialog`                             |
| Trigger   | `aria-controls`                  | ID del drawer                        |
| Trigger   | `aria-expanded`                  | `true`/`false` (actualizado por JS)  |

---

## Estados Visuales

| Estado     | Descripción                    | CSS Selector                      | Tokens                                              |
| ---------- | ------------------------------ | --------------------------------- | --------------------------------------------------- |
| Hidden     | Cerrado                        | `.btc-drawer[hidden]`             | `display: none` (o opacity 0 + pointer-events none) |
| Opening    | Animando entrada               | `.btc-drawer--opening`            | Backdrop fade-in, panel translate(0)                |
| Open       | Abierto                        | `.btc-drawer:not([hidden])`       | Backdrop visible, panel en posición                 |
| Closing    | Animando salida                | `.btc-drawer--closing`            | Backdrop fade-out, panel translate(100%)            |
| Focus Trap | Foco en primer/último elemento | `.btc-drawer__panel:focus-within` | Focus management por JS                             |

---

## Responsive / Container Queries

```css
/* Mobile: full width/height por defecto */
@media (max-width: 640px) {
  .btc-drawer[data-placement='right'],
  .btc-drawer[data-placement='left'] {
    --btc-drawer-width-md: 100vw;
    --btc-drawer-width-lg: 100vw;
    --btc-drawer-panel-radius: 0;
  }
  .btc-drawer[data-placement='top'],
  .btc-drawer[data-placement='bottom'] {
    --btc-drawer-height-md: 100vh;
    --btc-drawer-height-lg: 100vh;
    --btc-drawer-panel-radius: 0;
  }
}

/* Tablet: tamaños md/lg */
@media (min-width: 641px) and (max-width: 1024px) {
  .btc-drawer[data-placement='right'] {
    --btc-drawer-width-md: 320px;
  }
  .btc-drawer[data-placement='left'] {
    --btc-drawer-width-md: 320px;
  }
}

/* Desktop: tamaños completos */
@media (min-width: 1025px) {
  .btc-drawer[data-placement='right'] {
    --btc-drawer-width-md: 360px;
    --btc-drawer-width-lg: 480px;
  }
  .btc-drawer[data-placement='left'] {
    --btc-drawer-width-md: 280px;
  } /* Sidebar nav */
}
```

- **Mobile-first:** ≤ 640px = full screen (bottom sheet / full drawer)
- **Touch target:** Close button ≥ 44×44px; footer buttons ≥ 44×44px

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Backdrop ≥ 3:1 vs contenido; panel border ≥ 3:1; textos ≥ 4.5:1
- [ ] **Focus visible:** Anillo tokenizado en close, footer buttons, contenido enfocable
- [ ] **Touch target:** Close button, footer actions ≥ 44×44px
- [ ] **ARIA:** `role="dialog"`, `aria-modal`, `aria-label`, `aria-controls` en trigger, focus management
- [ ] **Teclado:** `Escape` cierra (si modal); `Tab` cicla dentro del panel (focus trap); `Shift+Tab` inverso; trigger recibe foco al cerrar
- [ ] **Reduced motion:** Animaciones slide/fade respetan `prefers-reduced-motion` (duration × 0.01)
- [ ] **Screen reader:** Anuncia "Diálogo, [título], [contenido]"; backdrop oculto; focus trap anuncia "Fin del diálogo" al llegar al último elemento
- [ ] **Color no solo:** Estado abierto = panel visible + backdrop; no solo color

---

## Ejemplos de Uso

### Drawer Filtros (E-commerce)

```html
<button
  type="button"
  class="btc-btn btc-btn--secondary"
  id="btn-filtros"
  data-drawer-trigger="drawer-filtros"
  aria-haspopup="dialog"
  aria-controls="drawer-filtros"
  aria-expanded="false"
>
  <svg class="btc-icon"><use href="#i-filter" /></svg>
  <span>Filtros</span>
  <span class="btc-badge" id="badge-filtros" hidden>0</span>
</button>

<div
  class="btc-drawer"
  id="drawer-filtros"
  role="dialog"
  aria-modal="true"
  aria-label="Filtros de productos"
  data-placement="right"
  data-size="md"
  hidden
>
  <div class="btc-drawer__backdrop" aria-hidden="true" tabindex="-1"></div>
  <div class="btc-drawer__panel">
    <header class="btc-drawer__header">
      <h2 class="btc-drawer__title">Filtros</h2>
      <button
        type="button"
        class="btc-drawer__close"
        aria-label="Cerrar filtros"
      >
        <svg class="btc-icon"><use href="#i-x" /></svg>
      </button>
    </header>
    <div
      class="btc-drawer__content"
      role="region"
      aria-label="Opciones de filtrado"
    >
      <form id="form-filtros">
        <fieldset class="btc-fieldset">
          <legend class="btc-legend">Categoría</legend>
          <div class="btc-checkbox-group">
            <label class="btc-checkbox"
              ><input type="checkbox" name="cat" value="zapatos" /><span
                class="btc-checkbox__label"
                >Zapatos</span
              ></label
            >
            <label class="btc-checkbox"
              ><input type="checkbox" name="cat" value="ropa" /><span
                class="btc-checkbox__label"
                >Ropa</span
              ></label
            >
          </div>
        </fieldset>
        <fieldset class="btc-fieldset">
          <legend class="btc-legend">Precio</legend>
          <div
            class="btc-slider btc-slider--range"
            data-min="0"
            data-max="500"
            data-step="10"
            data-value-min="0"
            data-value-max="500"
          ></div>
          <div class="btc-box btc-box--flex btc-box--gap-sm">
            <output>0€</output><output>500€</output>
          </div>
        </fieldset>
        <fieldset class="btc-fieldset">
          <legend class="btc-legend">Marca</legend>
          <select class="btc-select" name="marca" multiple>
            <option value="">Todas</option>
            ...
          </select>
        </fieldset>
      </form>
    </div>
    <footer class="btc-drawer__footer">
      <button
        type="button"
        class="btc-btn btc-btn--secondary btc-drawer__cancel"
      >
        Limpiar
      </button>
      <button type="button" class="btc-btn btc-btn--primary btc-drawer__apply">
        Aplicar <span class="btc-badge" id="badge-aplicar">0</span>
      </button>
    </footer>
  </div>
</div>

<script>
  const trigger = document.getElementById('btn-filtros');
  const drawer = document.getElementById('drawer-filtros');
  const backdrop = drawer.querySelector('.btc-drawer__backdrop');
  const closeBtn = drawer.querySelector('.btc-drawer__close');
  const cancelBtn = drawer.querySelector('.btc-drawer__cancel');
  const applyBtn = drawer.querySelector('.btc-drawer__apply');
  const form = drawer.querySelector('#form-filtros');
  let lastFocused = null;

  function openDrawer() {
    lastFocused = document.activeElement;
    drawer.hidden = false;
    // Forzar reflow para animación
    requestAnimationFrame(() => {
      drawer.classList.add('btc-drawer--opening');
      backdrop.classList.add('btc-drawer__backdrop--visible');
      drawer
        .querySelector('.btc-drawer__panel')
        .classList.add('btc-drawer__panel--visible');
    });
    trigger.setAttribute('aria-expanded', 'true');
    trapFocus(drawer.querySelector('.btc-drawer__panel'));
    closeBtn.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('btc-drawer--opening');
    drawer.classList.add('btc-drawer--closing');
    backdrop.classList.remove('btc-drawer__backdrop--visible');
    drawer
      .querySelector('.btc-drawer__panel')
      .classList.remove('btc-drawer__panel--visible');
    trigger.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      drawer.hidden = true;
      drawer.classList.remove('btc-drawer--closing');
      if (lastFocused) lastFocused.focus();
    }, 200); // match --btc-drawer-duration
  }

  function trapFocus(panel) {
    const focusable = panel.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    panel.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  trigger.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  cancelBtn.addEventListener('click', () => {
    form.reset();
    closeDrawer();
  });
  applyBtn.addEventListener('click', () => {
    const data = new FormData(form);
    const active = [...data.entries()].filter(([k, v]) => v).length;
    document.getElementById('badge-filtros').textContent = active;
    document.getElementById('badge-filtros').hidden = active === 0;
    document.getElementById('badge-aplicar').textContent = active;
    closeDrawer();
  });
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });
</script>
```

### Bottom Sheet Compartir (Móvil)

```html
<button
  type="button"
  class="btc-btn btc-btn--primary"
  data-drawer-trigger="drawer-share"
  aria-haspopup="dialog"
  aria-controls="drawer-share"
>
  <svg class="btc-icon"><use href="#i-share" /></svg> Compartir
</button>

<div
  class="btc-drawer btc-drawer--bottom"
  id="drawer-share"
  role="dialog"
  aria-modal="true"
  aria-label="Compartir producto"
  data-placement="bottom"
  data-size="md"
  hidden
>
  <div class="btc-drawer__backdrop" aria-hidden="true" tabindex="-1"></div>
  <div class="btc-drawer__panel">
    <header class="btc-drawer__header">
      <h2 class="btc-drawer__title">Compartir "Producto X"</h2>
      <button type="button" class="btc-drawer__close" aria-label="Cerrar">
        <svg class="btc-icon"><use href="#i-x" /></svg>
      </button>
    </header>
    <div class="btc-drawer__content" role="region">
      <div
        class="btc-box btc-box--grid btc-box--gap-md btc-box--grid-cols-3 btc-box--p-md"
      >
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-link" /></svg
          ><span>Copiar enlace</span>
        </button>
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-mail" /></svg><span>Email</span>
        </button>
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-message-square" /></svg
          ><span>WhatsApp</span>
        </button>
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-twitter" /></svg
          ><span>X (Twitter)</span>
        </button>
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-facebook" /></svg
          ><span>Facebook</span>
        </button>
        <button class="btc-btn btc-btn--ghost btc-btn--icon-top" type="button">
          <svg class="btc-icon"><use href="#i-download" /></svg
          ><span>Descargar QR</span>
        </button>
      </div>
    </div>
  </div>
</div>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy                                  | Token v1.0.0 | Nota                                                    |
| -------------------------------------------------- | ------------ | ------------------------------------------------------- |
| `.sidebar-mobile` / `.offcanvas` / `.bottom-sheet` | `btc-drawer` | Unificado: placement, size, modal/non-modal, persistent |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Navegación, Overlay, Z-index
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/drawer.md) — Ejemplos interactivos (ficha #64)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón Dialog, Overlay, Focus Trap
