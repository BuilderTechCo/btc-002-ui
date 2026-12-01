# 05 · Patrones Compuestos

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `DESIGN.md`, `globals.css`  
> **Nota:** Patrones = combinaciones de componentes + tokens para resolver flujos comunes.

---

## Resumen de Patrones

| Patrón                                   | Componentes                                                               | Tokens Clave                                                      | Documentación |
| ---------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------- |
| **Forms**                                | Input, Label, Error, Hint, Fieldset, Button                               | `--btc-input-*`, `--btc-btn-*`, `--btc-space-*`, `--btc-focus-*`  | Abajo         |
| **Tables (Density-First)**               | Table, Th, Td, Tr, Thead, Tbody, Caption                                  | `--btc-density-*`, `--btc-table-*`, `--btc-font-mono`             | Abajo         |
| **States (Empty/Loading/Error/Success)** | Card, Icon, Text, Button, Spinner                                         | `--btc-state-*`, `--btc-elevation-*`, `--btc-space-*`             | Abajo         |
| **Navigation (App Shell)**               | Sidebar, Topbar, Brand, NavItem, NavGroup                                 | `--btc-layout-*`, `--btc-nav-*`, `--btc-sidebar-*`                | Abajo         |
| **Notifications**                        | Toast, Tooltip, Dialog, Popover                                           | `--btc-toast-*`, `--btc-tooltip-*`, `--btc-dialog-*`, `--btc-z-*` | Abajo         |
| **Data Display**                         | KPI (basic · goal · trend · compare · breakdown), Badge, Avatar, Progress | `--btc-text-display-*`, `--btc-viz-*`, `--btc-radius-*`           | Abajo         |

---

## 1. Forms — Patrón de Formulario

### Estructura Base

```html
<form class="btc-form" novalidate>
  <fieldset class="btc-fieldset">
    <legend class="btc-fieldset__legend">Datos personales</legend>

    <div class="btc-field">
      <label class="btc-label" for="email">Email</label>
      <input
        type="email"
        id="email"
        class="btc-input"
        placeholder="usuario@empresa.com"
        aria-describedby="email-hint email-error"
      />
      <span id="email-hint" class="btc-hint"
        >Usamos tu email para notificaciones importantes</span
      >
      <span id="email-error" class="btc-error" aria-live="polite"></span>
    </div>

    <div class="btc-field btc-field--error">
      <label class="btc-label" for="password">Contraseña</label>
      <input
        type="password"
        id="password"
        class="btc-input"
        aria-invalid="true"
        aria-describedby="password-error"
      />
      <span id="password-error" class="btc-error" aria-live="polite">
        <svg class="od-icon i-14" aria-hidden="true">
          <use href="#i-alert-circle" />
        </svg>
        La contraseña debe tener al menos 8 caracteres
      </span>
    </div>
  </fieldset>

  <div class="btc-form__actions">
    <button type="button" class="btc-btn btc-btn--ghost">Cancelar</button>
    <button type="submit" class="btc-btn btc-btn--primary">
      Guardar cambios
    </button>
  </div>
</form>
```

### Tokens de Form

```css
/* Field */
--btc-field-gap: var(--btc-space-2); /* 8px label-input */
--btc-field-margin-bottom: var(--btc-space-4); /* 16px entre campos */

/* Label */
--btc-label-font: var(--btc-text-control-size); /* clamp 14–16px */
--btc-label-weight: var(--btc-font-weight-medium); /* 500 */
--btc-label-color: var(--btc-text-primary);
--btc-label-required-suffix: '*';

/* Hint */
--btc-hint-font: var(--btc-text-caption-size);
--btc-hint-color: var(--btc-text-muted);

/* Error */
--btc-error-font: var(--btc-text-caption-size);
--btc-error-color: var(--btc-error);
--btc-error-icon-size: var(--btc-icon-size-sm); /* 16px */

/* Fieldset */
--btc-fieldset-border: var(--btc-border-subtle);
--btc-fieldset-radius: var(--btc-radius-lg);
--btc-fieldset-padding: var(--btc-space-6);
--btc-fieldset-legend-font: var(--btc-text-overline-size);
--btc-fieldset-legend-color: var(--btc-text-muted);

/* Actions */
--btc-form-actions-gap: var(--btc-space-3); /* 12px entre botones */
--btc-form-actions-padding-top: var(--btc-space-4);
--btc-form-actions-border-top: var(--btc-border-subtle);

/* Focus Ring (compartido) */
--btc-focus-ring-width: 2px;
--btc-focus-ring-color: var(--btc-border-focus);
--btc-focus-ring-offset: 2px;
```

### Reglas de Accesibilidad (Forms)

1. **Label visible siempre** — `placeholder` no sustituye a `<label>`
2. **`aria-describedby`** en input → hint + error (cuando existe)
3. **`aria-invalid="true"`** solo en estado error
4. **Error message** con `aria-live="polite"` + icono decorativo `aria-hidden="true"`
5. **Focus order** lógico: label → input → hint → error → siguiente campo
6. **Submit** deshabilitado hasta validación (opcional, según UX)
7. **Enter** en input → submit del form (nativo)

---

## 2. Tables — Density-First

### Estructura Base

```html
<div
  class="btc-table-wrapper"
  role="region"
  aria-label="Lista de usuarios"
  tabindex="0"
>
  <table class="btc-table">
    <caption class="btc-table__caption">
      Usuarios activos (42)
    </caption>
    <thead>
      <tr>
        <th scope="col" class="btc-th">ID</th>
        <th scope="col" class="btc-th">Nombre</th>
        <th scope="col" class="btc-th">Email</th>
        <th scope="col" class="btc-th">Rol</th>
        <th scope="col" class="btc-th">Estado</th>
        <th scope="col" class="btc-th">
          <span class="sr-only">Acciones</span>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr class="btc-tr">
        <td class="btc-td"><code class="btc-mono">USR-0042</code></td>
        <td class="btc-td">María González</td>
        <td class="btc-td">maria@empresa.com</td>
        <td class="btc-td">
          <span class="btc-badge btc-badge--info">Admin</span>
        </td>
        <td class="btc-td">
          <span class="btc-badge btc-badge--success">Activo</span>
        </td>
        <td class="btc-td">
          <button class="btc-icon-btn" aria-label="Editar María González">
            <svg class="od-icon i-16"><use href="#i-edit" /></svg>
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### Density Selector (Container Query)

```html
<!-- Control de densidad (ubicado en toolbar arriba de la tabla) -->
<div class="btc-density-select" role="group" aria-label="Densidad de tabla">
  <button
    class="btc-btn btc-btn--ghost btc-density-btn"
    data-density="compact"
    aria-pressed="false"
  >
    <svg class="od-icon i-14"><use href="#i-grid" /></svg>
    <span>Compacta</span>
  </button>
  <button
    class="btc-btn btc-btn--ghost btc-density-btn"
    data-density="comfortable"
    aria-pressed="true"
  >
    <svg class="od-icon i-14"><use href="#i-grid" /></svg>
    <span>Cómoda</span>
  </button>
  <button
    class="btc-btn btc-btn--ghost btc-density-btn"
    data-density="spacious"
    aria-pressed="false"
  >
    <svg class="od-icon i-14"><use href="#i-grid" /></svg>
    <span>Espaciosa</span>
  </button>
</div>
```

```css
/* Aplicado via JS: <table class="btc-table" data-density="comfortable"> */
.btc-table[data-density='compact'] {
  --btc-table-cell-padding-y: calc(
    var(--btc-space-3) * var(--btc-density-compact)
  );
  --btc-table-cell-padding-x: calc(
    var(--btc-space-4) * var(--btc-density-compact)
  );
}
.btc-table[data-density='comfortable'] {
  --btc-table-cell-padding-y: var(--btc-space-3);
  --btc-table-cell-padding-x: var(--btc-space-4);
}
.btc-table[data-density='spacious'] {
  --btc-table-cell-padding-y: calc(
    var(--btc-space-3) * var(--btc-density-spacious)
  );
  --btc-table-cell-padding-x: calc(
    var(--btc-space-4) * var(--btc-density-spacious)
  );
}
```

### Tokens de Tabla (Resumen)

```css
/* Density */
--btc-density-compact: 0.75;
--btc-density-comfortable: 1;
--btc-density-spacious: 1.25;

/* Header */
--btc-table-header-bg: var(--btc-bg-surface);
--btc-table-header-text: var(--btc-text-muted);
--btc-table-header-font: var(--btc-text-overline-size);
--btc-table-header-weight: var(--btc-font-weight-semibold);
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
--btc-table-cell-padding-x: var(--btc-space-4);
--btc-table-cell-padding-y: var(--btc-space-3);
--btc-table-cell-font: var(--btc-text-body-size);
--btc-table-cell-mono: var(--btc-font-mono);

/* Empty State */
--btc-table-empty-padding: var(--btc-space-12);
--btc-table-empty-icon-size: 48px;
--btc-table-empty-text: var(--btc-text-muted);
```

### Reglas de Accesibilidad (Tables)

1. **`<caption>`** visible o `.sr-only` — describe el contenido
2. **`scope="col"`** en `<th>`, `scope="row"` en primera `<td>` si es header de fila
3. **Wrapper scrollable** con `tabindex="0"` + `role="region"` + `aria-label`
4. **Header sticky** (`position: sticky; top: 0`) para tablas largas
5. **Empty state** con icono + texto + CTA (no solo "No hay datos")
6. **Acciones** en última columna con `aria-label` descriptivo por fila

---

## 3. States — Empty / Loading / Error / Success

### Empty State

```html
<div class="btc-empty-state" role="status">
  <svg class="btc-empty-state__icon" aria-hidden="true">
    <use href="#i-inbox" />
  </svg>
  <h3 class="btc-empty-state__title">No hay proyectos aún</h3>
  <p class="btc-empty-state__description">
    Crea tu primer proyecto para empezar a organizar el trabajo.
  </p>
  <button class="btc-btn btc-btn--primary btc-empty-state__action">
    <svg class="od-icon i-16" aria-hidden="true"><use href="#i-plus" /></svg>
    Crear proyecto
  </button>
</div>
```

```css
--btc-empty-state-padding: var(--btc-space-12);
--btc-empty-state-icon-size: 64px;
--btc-empty-state-icon-color: var(--btc-text-muted);
--btc-empty-state-title-font: var(--btc-text-h3-size);
--btc-empty-state-title-color: var(--btc-text-primary);
--btc-empty-state-desc-font: var(--btc-text-body-size);
--btc-empty-state-desc-color: var(--btc-text-secondary);
--btc-empty-state-gap: var(--btc-space-4);
--btc-empty-state-action-margin-top: var(--btc-space-6);
```

### Loading State (Skeleton)

```html
<div class="btc-skeleton" aria-busy="true" aria-label="Cargando contenido">
  <div class="btc-skeleton__line btc-skeleton__line--title"></div>
  <div class="btc-skeleton__line"></div>
  <div class="btc-skeleton__line btc-skeleton__line--short"></div>
  <div class="btc-skeleton__line"></div>
  <div class="btc-skeleton__line btc-skeleton__line--short"></div>
</div>
```

```css
--btc-skeleton-bg: linear-gradient(
  90deg,
  var(--btc-bg-surface) 25%,
  var(--btc-bg-raised) 50%,
  var(--btc-bg-surface) 75%
);
--btc-skeleton-bg-size: 200% 100%;
--btc-skeleton-animation: shimmer 1.5s infinite linear;
--btc-skeleton-radius: var(--btc-radius-md);
--btc-skeleton-line-height: 16px;
--btc-skeleton-gap: var(--btc-space-3);

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .btc-skeleton {
    animation: none;
    background: var(--btc-bg-raised);
  }
}
```

### Error State (Inline / Toast / Dialog)

```html
<!-- Inline (en form) -->
<div class="btc-inline-error" role="alert" aria-live="assertive">
  <svg class="od-icon i-16" aria-hidden="true">
    <use href="#i-alert-circle" />
  </svg>
  <span>No se pudo guardar. Intenta de nuevo.</span>
  <button class="btc-icon-btn" aria-label="Descartar error">
    <svg class="od-icon i-14"><use href="#i-x" /></svg>
  </button>
</div>

<!-- Toast (global) -->
<div class="btc-toast btc-toast--error" role="alert" aria-live="assertive">
  <svg class="btc-toast__icon" aria-hidden="true">
    <use href="#i-alert-triangle" />
  </svg>
  <div class="btc-toast__content">
    <strong class="btc-toast__title">Error al guardar</strong>
    <p class="btc-toast__message">
      El servidor no responde. Revisa tu conexión.
    </p>
  </div>
  <button class="btc-toast__close" aria-label="Cerrar notificación">
    <svg class="od-icon i-14"><use href="#i-x" /></svg>
  </button>
</div>
```

### Success State

```html
<div class="btc-toast btc-toast--success" role="status" aria-live="polite">
  <svg class="btc-toast__icon" aria-hidden="true">
    <use href="#i-check-circle" />
  </svg>
  <div class="btc-toast__content">
    <strong class="btc-toast__title">Guardado correctamente</strong>
    <p class="btc-toast__message">Los cambios se han aplicado.</p>
  </div>
</div>
```

---

## 4. Navigation — App Shell

### Estructura Base

```html
<div class="btc-app-shell">
  <!-- Sidebar -->
  <aside
    class="btc-sidebar"
    role="navigation"
    aria-label="Navegación principal"
  >
    <div class="btc-sidebar__brand">
      <a
        href="/"
        class="btc-sidebar__brand-link"
        aria-label="BuilderTech Prospect, inicio"
      >
        <svg class="btc-sidebar__brand-mark" aria-hidden="true">
          <use href="#i-logo" />
        </svg>
        <span class="btc-sidebar__brand-text">BuilderTech</span>
      </a>
    </div>
    <nav class="btc-sidebar__nav">
      <div class="btc-nav-group">
        <span class="btc-nav-group__label">General</span>
        <a
          href="/dashboard"
          class="btc-nav-item btc-nav-item--active"
          aria-current="page"
        >
          <svg class="od-icon i-20" aria-hidden="true">
            <use href="#i-home" />
          </svg>
          <span>Dashboard</span>
        </a>
        <a href="/projects" class="btc-nav-item">
          <svg class="od-icon i-20" aria-hidden="true">
            <use href="#i-folder" />
          </svg>
          <span>Proyectos</span>
        </a>
      </div>
      <div class="btc-nav-group">
        <span class="btc-nav-group__label">Configuración</span>
        <a href="/settings" class="btc-nav-item">
          <svg class="od-icon i-20" aria-hidden="true">
            <use href="#i-settings" />
          </svg>
          <span>Ajustes</span>
        </a>
      </div>
    </nav>
    <button
      class="btc-sidebar__toggle"
      aria-label="Colapsar barra lateral"
      aria-expanded="false"
    >
      <svg class="od-icon i-20" aria-hidden="true">
        <use href="#i-chevron-left" />
      </svg>
    </button>
  </aside>

  <!-- Topbar -->
  <header class="btc-topbar" role="banner">
    <div class="btc-topbar__start">
      <button
        class="btc-icon-btn"
        aria-label="Menú"
        aria-expanded="false"
        aria-controls="sidebar"
      >
        <svg class="od-icon i-20"><use href="#i-menu" /></svg>
      </button>
      <h1 class="btc-topbar__title">Dashboard</h1>
    </div>
    <div class="btc-topbar__end">
      <div class="btc-topbar__search" role="search">
        <svg class="od-icon i-18" aria-hidden="true">
          <use href="#i-search" />
        </svg>
        <input
          type="search"
          class="btc-input btc-input--compact"
          placeholder="Buscar..."
          aria-label="Buscar"
        />
      </div>
      <button
        class="btc-icon-btn"
        aria-label="Notificaciones"
        aria-expanded="false"
      >
        <svg class="od-icon i-20"><use href="#i-bell" /></svg>
        <span
          class="btc-badge btc-badge--dot"
          aria-label="3 notificaciones no leídas"
        ></span>
      </button>
      <div
        class="btc-avatar"
        role="button"
        tabindex="0"
        aria-label="Menú de usuario, María González"
        aria-expanded="false"
        aria-haspopup="menu"
      >
        <img src="/avatar.png" alt="" aria-hidden="true" />
      </div>
    </div>
  </header>

  <!-- Main -->
  <main class="btc-main" role="main">
    <slot />
  </main>
</div>
```

### Tokens de Navigation

```css
/* App Shell */
--btc-layout-sidebar-width: 280px;
--btc-layout-sidebar-collapsed-width: 76px;
--btc-layout-topbar-height: 64px;
--btc-layout-main-padding: var(--btc-space-6);
--btc-layout-main-max-width: 1440px;

/* Sidebar */
--btc-sidebar-bg: var(--btc-bg-surface);
--btc-sidebar-border: var(--btc-border-subtle);
--btc-sidebar-brand-height: 64px;
--btc-sidebar-brand-mark-size: 32px;
--btc-sidebar-brand-mark-bg: var(--btc-action-primary);
--btc-sidebar-transition: var(--btc-duration-base) var(--btc-easing-standard);

/* Nav Item */
--btc-nav-item-height: 44px;
--btc-nav-item-padding-x: 12px;
--btc-nav-item-radius: var(--btc-radius-md);
--btc-nav-item-font: var(--btc-text-body-size);
--btc-nav-item-color: var(--btc-text-secondary);
--btc-nav-item-hover-bg: var(--btc-bg-raised);
--btc-nav-item-hover-color: var(--btc-text-primary);
--btc-nav-item-active-bg: color-mix(
  in srgb,
  var(--btc-bg-brand) 10%,
  transparent
);
--btc-nav-item-active-color: var(--btc-text-brand);
--btc-nav-item-icon-size: 20px;
--btc-nav-item-gap: 12px;

/* Nav Group */
--btc-nav-group-label-font: var(--btc-text-overline-size);
--btc-nav-group-label-color: var(--btc-text-muted);
--btc-nav-group-margin-top: var(--btc-space-4);
--btc-nav-group-padding-x: 12px;

/* Topbar */
--btc-topbar-bg: var(--btc-bg-app);
--btc-topbar-border: var(--btc-border-subtle);
--btc-topbar-title-font: var(--btc-text-h3-size);
--btc-topbar-search-width: 280px;
--btc-topbar-search-compact-width: 200px;
```

### Responsive Breakpoints

```css
/* Mobile: Sidebar off-canvas (drawer) */
@media (max-width: 1024px) {
  .btc-sidebar {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: var(--btc-z-drawer);
    transform: translateX(-100%);
    transition: transform var(--btc-duration-base) var(--btc-easing-standard);
  }
  .btc-sidebar--open {
    transform: translateX(0);
  }
  .btc-main {
    margin-left: 0;
  }
  .btc-topbar__search {
    display: none; /* Solo en mobile, o colapsado */
  }
}

/* Tablet: Sidebar colapsado por defecto */
@media (min-width: 1025px) and (max-width: 1440px) {
  .btc-sidebar--collapsed .btc-nav-item span,
  .btc-sidebar--collapsed .btc-nav-group__label,
  .btc-sidebar--collapsed .btc-sidebar__brand-text {
    display: none;
  }
}
```

---

## 5. Notifications — Toast / Tooltip / Dialog / Popover

### Toast System

```html
<!-- Container (fixed, una sola instancia en app) -->
<div
  id="btc-toast-container"
  class="btc-toast-container"
  role="region"
  aria-label="Notificaciones"
  aria-live="polite"
></div>

<!-- Toast individual (inyectado via JS) -->
<div class="btc-toast btc-toast--success" role="status" data-toast-id="1">
  <svg class="btc-toast__icon" aria-hidden="true">
    <use href="#i-check-circle" />
  </svg>
  <div class="btc-toast__content">
    <strong class="btc-toast__title">Proyecto creado</strong>
    <p class="btc-toast__message">"Rediseño Dashboard" ya está listo.</p>
  </div>
  <button class="btc-toast__close" aria-label="Cerrar">
    <svg class="od-icon i-14"><use href="#i-x" /></svg>
  </button>
  <div class="btc-toast__progress" aria-hidden="true"></div>
</div>
```

```css
/* Container */
--btc-toast-container-z: var(--btc-z-toast); /* 600 */
--btc-toast-container-gap: var(--btc-space-3);
--btc-toast-container-padding: var(--btc-space-4);
--btc-toast-container-max-width: 400px;

/* Toast */
--btc-toast-bg: var(--btc-bg-raised);
--btc-toast-border: var(--btc-border-default);
--btc-toast-radius: var(--btc-radius-md);
--btc-toast-padding: var(--btc-space-4);
--btc-toast-shadow: var(--btc-elevation-5);
--btc-toast-gap: var(--btc-space-3);
--btc-toast-icon-size: 20px;
--btc-toast-title-font: var(--btc-text-body-size);
--btc-toast-title-weight: var(--btc-font-weight-semibold);
--btc-toast-message-font: var(--btc-text-body-size);
--btc-toast-message-color: var(--btc-text-secondary);
--btc-toast-close-size: 24px;
--btc-toast-progress-height: 3px;
--btc-toast-auto-dismiss: 5000ms; /* 5s */

/* Variantes (border-left accent) */
--btc-toast-success-border-color: var(--btc-success);
--btc-toast-warning-border-color: var(--btc-warning);
--btc-toast-error-border-color: var(--btc-error);
--btc-toast-info-border-color: var(--btc-info);
```

### Tooltip

```html
<button class="btc-btn btc-btn--ghost" aria-describedby="tooltip-help">
  <svg class="od-icon i-16"><use href="#i-help-circle" /></svg>
</button>
<div id="tooltip-help" class="btc-tooltip" role="tooltip">
  <div class="btc-tooltip__arrow" aria-hidden="true"></div>
  <p class="btc-tooltip__text">Ayuda contextual breve (máx 2 líneas)</p>
</div>
```

```css
--btc-tooltip-bg: var(--btc-text-primary);
--btc-tooltip-text: var(--btc-bg-app);
--btc-tooltip-radius: var(--btc-radius-sm);
--btc-tooltip-padding: 8px 12px;
--btc-tooltip-font-size: var(--btc-text-caption-size);
--btc-tooltip-z: var(--btc-z-tooltip); /* 500 */
--btc-tooltip-delay: 200ms;
--btc-tooltip-offset: 8px;
--btc-tooltip-arrow-size: 6px;
--btc-tooltip-max-width: 280px;
```

### Dialog / Modal

```html
<div
  class="btc-dialog-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  tabindex="-1"
>
  <div class="btc-dialog" role="document">
    <header class="btc-dialog__header">
      <h2 id="dialog-title" class="btc-dialog__title">Confirmar eliminación</h2>
      <button
        class="btc-icon-btn btc-dialog__close"
        aria-label="Cerrar diálogo"
      >
        <svg class="od-icon i-20"><use href="#i-x" /></svg>
      </button>
    </header>
    <div class="btc-dialog__body">
      <p>
        Esta acción no se puede deshacer. El proyecto "Rediseño Dashboard" se
        eliminará permanentemente.
      </p>
    </div>
    <footer class="btc-dialog__footer">
      <button class="btc-btn btc-btn--ghost" data-dialog-action="cancel">
        Cancelar
      </button>
      <button class="btc-btn btc-btn--danger" data-dialog-action="confirm">
        Eliminar
      </button>
    </footer>
  </div>
</div>
```

```css
/* Overlay */
--btc-dialog-overlay-bg: rgba(var(--btc-color-forest-950-rgb), 0.4);
--btc-dialog-overlay-z: var(--btc-z-modal); /* 300 */

/* Dialog */
--btc-dialog-bg: var(--btc-bg-raised);
--btc-dialog-border: var(--btc-border-default);
--btc-dialog-radius: var(--btc-radius-lg);
--btc-dialog-shadow: var(--btc-elevation-4);
--btc-dialog-max-width: 480px;
--btc-dialog-max-height: 85vh;
--btc-dialog-header-padding: var(--btc-space-4) var(--btc-space-5);
--btc-dialog-header-border: var(--btc-border-subtle);
--btc-dialog-title-font: var(--btc-text-h3-size);
--btc-dialog-body-padding: var(--btc-space-5);
--btc-dialog-footer-padding: var(--btc-space-4) var(--btc-space-5);
--btc-dialog-footer-border: var(--btc-border-subtle);
--btc-dialog-footer-gap: var(--btc-space-3);

/* Focus trap: JS maneja primer/último elemento enfocable */
```

---

## 6. Data Display — KPIs, Badges, Avatars, Progress

### KPI de etapa (Signature Component)

```html
<!-- Hero Number -->
<article class="btc-stat-tile btc-stat-tile--hero">
  <div class="btc-stat-tile__header">
    <span class="btc-stat-tile__label">Ingresos mensuales</span>
    <span class="btc-stat-tile__trend btc-stat-tile__trend--up">
      <svg class="od-icon i-14" aria-hidden="true">
        <use href="#i-trending-up" />
      </svg>
      +12.5%
    </span>
  </div>
  <div class="btc-stat-tile__value">$127,430</div>
  <div class="btc-stat-tile__sub">vs mes anterior</div>
</article>

<!-- Sparkline -->
<article class="btc-stat-tile btc-stat-tile--sparkline">
  <div class="btc-stat-tile__header">
    <span class="btc-stat-tile__label">Usuarios activos</span>
    <span class="btc-stat-tile__value">2,847</span>
  </div>
  <svg
    class="btc-stat-tile__sparkline"
    aria-hidden="true"
    role="img"
    aria-label="Gráfico de línea: subida progresiva de 1,200 a 2,847 en 30 días"
  >
    <polyline
      points="0,40 10,35 20,38 30,32 40,28 50,22 60,18 70,15 80,12 90,8 100,5"
      fill="none"
      stroke="var(--btc-viz-seq-5)"
      stroke-width="2"
    />
  </svg>
  <div class="btc-stat-tile__sub">+34% en 30 días</div>
</article>

<!-- Status Badge -->
<article class="btc-stat-tile btc-stat-tile--status">
  <div class="btc-stat-tile__header">
    <span class="btc-stat-tile__label">Estado del sistema</span>
    <span class="btc-badge btc-badge--success btc-badge--large">Operativo</span>
  </div>
  <div class="btc-stat-tile__value">99.99%</div>
  <div class="btc-stat-tile__sub">Uptime 30 días</div>
</article>

<!-- Action Tile -->
<article class="btc-stat-tile btc-stat-tile--action">
  <div class="btc-stat-tile__header">
    <span class="btc-stat-tile__label">Nuevo proyecto</span>
  </div>
  <p class="btc-stat-tile__description">
    Inicia un proyecto desde plantilla o en blanco.
  </p>
  <div class="btc-stat-tile__actions">
    <button class="btc-btn btc-btn--primary btc-btn--full-width">
      Crear proyecto
    </button>
    <button class="btc-btn btc-btn--ghost btc-btn--full-width">
      Ver plantillas
    </button>
  </div>
</article>
```

```css
/* Base KPI */
--btc-stat-tile-bg: var(--btc-bg-surface);
--btc-stat-tile-border: var(--btc-border-subtle);
--btc-stat-tile-radius: var(--btc-radius-md);
--btc-stat-tile-padding: var(--btc-space-6);
--btc-stat-tile-gap: var(--btc-space-3);

/* Hero */
--btc-stat-tile-hero-label-font: var(--btc-text-overline-size);
--btc-stat-tile-hero-value-font: var(--btc-text-display-2xl-size);
--btc-stat-tile-hero-value-weight: var(--btc-font-weight-bold);
--btc-stat-tile-hero-trend-font: var(--btc-text-caption-size);
--btc-stat-tile-hero-sub-font: var(--btc-text-caption-size);
--btc-stat-tile-hero-sub-color: var(--btc-text-muted);

/* Sparkline */
--btc-stat-tile-sparkline-height: 48px;
--btc-stat-tile-sparkline-stroke: var(--btc-viz-seq-5);
--btc-stat-tile-sparkline-stroke-width: 2;

/* Status */
--btc-stat-tile-status-badge-size: large; /* custom badge size */

/* Action */
--btc-stat-tile-action-desc-font: var(--btc-text-body-size);
--btc-stat-tile-action-desc-color: var(--btc-text-secondary);
--btc-stat-tile-action-gap: var(--btc-space-3);
```

### Badge

```html
<span class="btc-badge btc-badge--success">Éxito</span>
<span class="btc-badge btc-badge--warning">Pendiente</span>
<span class="btc-badge btc-badge--error">Error</span>
<span class="btc-badge btc-badge--info">Info</span>
<span class="btc-badge btc-badge--neutral">Neutral</span>
<span class="btc-badge btc-badge--dot" aria-label="3 notificaciones"></span>
```

```css
--btc-badge-height: 24px;
--btc-badge-padding-x: 8px;
--btc-badge-radius: 999px; /* pill */
--btc-badge-font: var(--btc-text-caption-size);
--btc-badge-weight: var(--btc-font-weight-medium);
--btc-badge-gap: 6px; /* icon-text */

/* Variantes (bg + text + border) */
--btc-badge-success-bg: var(--btc-success-bg);
--btc-badge-success-text: var(--btc-success);
--btc-badge-success-border: var(--btc-success-border);

--btc-badge-warning-bg: var(--btc-warning-bg);
--btc-badge-warning-text: var(--btc-warning);
--btc-badge-warning-border: var(--btc-warning-border);

--btc-badge-error-bg: var(--btc-error-bg);
--btc-badge-error-text: var(--btc-error);
--btc-badge-error-border: var(--btc-error-border);

--btc-badge-info-bg: var(--btc-info-bg);
--btc-badge-info-text: var(--btc-info);
--btc-badge-info-border: var(--btc-info-border);

--btc-badge-neutral-bg: var(--btc-bg-surface);
--btc-badge-neutral-text: var(--btc-text-secondary);
--btc-badge-neutral-border: var(--btc-border-default);

/* Dot badge (notification count) */
--btc-badge-dot-size: 8px;
--btc-badge-dot-bg: var(--btc-error);
```

### Avatar

```html
<div class="btc-avatar" aria-label="María González">
  <img src="/avatar.png" alt="" aria-hidden="true" />
  <span
    class="btc-avatar__status btc-avatar__status--online"
    aria-hidden="true"
  ></span>
</div>

<div class="btc-avatar btc-avatar--lg" aria-label="Equipo Diseño">
  <span class="btc-avatar__initials">ED</span>
</div>

<div
  class="btc-avatar-group"
  role="group"
  aria-label="Colaboradores del proyecto"
>
  <div class="btc-avatar" aria-label="María"><img src="..." alt="" /></div>
  <div class="btc-avatar" aria-label="Juan"><img src="..." alt="" /></div>
  <div class="btc-avatar" aria-label="Ana"><img src="..." alt="" /></div>
  <div class="btc-avatar btc-avatar--more" aria-label="3 más">+3</div>
</div>
```

```css
--btc-avatar-size-sm: 32px;
--btc-avatar-size-md: 40px;
--btc-avatar-size-lg: 48px;
--btc-avatar-size-xl: 64px;
--btc-avatar-radius: 999px;
--btc-avatar-border: 2px solid var(--btc-bg-app);
--btc-avatar-bg: var(--btc-bg-surface);
--btc-avatar-font: var(--btc-text-body-size);
--btc-avatar-font-weight: var(--btc-font-weight-semibold);
--btc-avatar-color: var(--btc-text-primary);
--btc-avatar-status-size: 10px;
--btc-avatar-status-border: 2px solid var(--btc-bg-app);
--btc-avatar-group-overlap: -8px;
--btc-avatar-more-bg: var(--btc-bg-surface);
--btc-avatar-more-color: var(--btc-text-secondary);
```

### Progress

```html
<!-- Linear -->
<div
  class="btc-progress"
  role="progressbar"
  aria-valuenow="65"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-label="Progreso de subida"
>
  <div class="btc-progress__track">
    <div class="btc-progress__fill" style="width: 65%"></div>
  </div>
  <span class="btc-progress__label">65%</span>
</div>

<!-- Circular -->
<svg
  class="btc-progress-circle"
  role="progressbar"
  aria-valuenow="65"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-label="Completado 65%"
>
  <circle
    class="btc-progress-circle__track"
    cx="24"
    cy="24"
    r="20"
    fill="none"
    stroke="var(--btc-border-subtle)"
    stroke-width="4"
  />
  <circle
    class="btc-progress-circle__fill"
    cx="24"
    cy="24"
    r="20"
    fill="none"
    stroke="var(--btc-action-primary)"
    stroke-width="4"
    stroke-dasharray="125.6"
    stroke-dashoffset="44"
    stroke-linecap="round"
    transform="rotate(-90 24 24)"
  />
</svg>
```

```css
/* Linear */
--btc-progress-height: 6px;
--btc-progress-radius: 999px;
--btc-progress-track-bg: var(--btc-bg-surface);
--btc-progress-fill-bg: var(--btc-action-primary);
--btc-progress-fill-radius: 999px;
--btc-progress-transition: var(--btc-duration-slow) var(--btc-easing-standard);
--btc-progress-label-font: var(--btc-text-caption-size);
--btc-progress-label-color: var(--btc-text-secondary);
--btc-progress-gap: var(--btc-space-2);

/* Circular */
--btc-progress-circle-size: 48px;
--btc-progress-circle-stroke-width: 4;
--btc-progress-circle-track-stroke: var(--btc-border-subtle);
--btc-progress-circle-fill-stroke: var(--btc-action-primary);
--btc-progress-circle-radius: 20; /* (size - stroke) / 2 */
```

---

## Referencias

- [`DESIGN.md#patterns`](DESIGN.md#patterns)
- [`componentes/README.md`](componentes/README.md) — Tokens de cada componente individual
- [`globals.css`](../src/styles/globals.css) — `@layer components` + `@layer utilities` implementados
- [Portal — documentación viva](../website/docs/patrones.md) — Ejemplos interactivos de todos los patrones
- [`accesibilidad.md`](accesibilidad.md) — Reglas transversales de accesibilidad
