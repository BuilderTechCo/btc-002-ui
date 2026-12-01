---
title: '02 · Fundamentos — Iconografía'
sidebar_label: '02 · Fundamentos — Iconografía'
---

# 02 · Fundamentos — Iconografía

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Estado:** ✅ **Completo** — Tokens definidos en `tokens.css` y mapeados en `globals.css`  
> **Fuente:** `tokens.css` (líneas ~149-160), `globals.css` @theme inline

---

## Tokens de Iconografía

### Tamaños

| Token                 | Valor | Uso                                       |
| --------------------- | ----- | ----------------------------------------- |
| `--btc-icon-size-xs`  | 14px  | Texto inline, badges, chips               |
| `--btc-icon-size-sm`  | 16px  | Botones, inputs, toolbar (default)        |
| `--btc-icon-size-md`  | 18px  | UI default, navegación                    |
| `--btc-icon-size-lg`  | 20px  | Empty states, cards                       |
| `--btc-icon-size-xl`  | 24px  | Hero, marketing, ilustraciones            |
| `--btc-icon-size-2xl` | 32px  | Large empty states, ilustraciones grandes |

### Stroke Width

| Token                      | Valor | Uso                           |
| -------------------------- | ----- | ----------------------------- |
| `--btc-icon-stroke-thin`   | 1.5   | Iconos delicados, decorativos |
| `--btc-icon-stroke-normal` | 1.75  | **Default** — UI general      |
| `--btc-icon-stroke-bold`   | 2.25  | Estados de énfasis, loading   |

---

## Utilidades Tailwind v4 (via `@theme inline`)

```css
/* globals.css — @theme inline */
--size-btc-icon-xs: var(--btc-icon-size-xs);
--size-btc-icon-sm: var(--btc-icon-size-sm);
--size-btc-icon-md: var(--btc-icon-size-md);
--size-btc-icon-lg: var(--btc-icon-size-lg);
--size-btc-icon-xl: var(--btc-icon-size-xl);
--size-btc-icon-2xl: var(--btc-icon-size-2xl);

--stroke-width-btc-icon-thin: var(--btc-icon-stroke-thin);
--stroke-width-btc-icon-normal: var(--btc-icon-stroke-normal);
--stroke-width-btc-icon-bold: var(--btc-icon-stroke-bold);
```

### Clases Disponibles

| Clase               | Valor |
| ------------------- | ----- |
| `size-btc-icon-xs`  | 14px  |
| `size-btc-icon-sm`  | 16px  |
| `size-btc-icon-md`  | 18px  |
| `size-btc-icon-lg`  | 20px  |
| `size-btc-icon-xl`  | 24px  |
| `size-btc-icon-2xl` | 32px  |

| Clase                    | Valor |
| ------------------------ | ----- |
| `stroke-btc-icon-thin`   | 1.5   |
| `stroke-btc-icon-normal` | 1.75  |
| `stroke-btc-icon-bold`   | 2.25  |

---

## Sistema de Entrega: SVG Sprite

El DS usa **SVG inline con sprite** (symbols):

```html
<!-- Definición del sprite (una vez por app, típicamente en layout raíz) -->
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
  <symbol id="i-check" viewBox="0 0 24 24">
    <path d="M20 6L9 17l-5-5" />
  </symbol>
  <symbol id="i-chevron-right" viewBox="0 0 24 24">
    <path d="M9 18l6-6-6-6" />
  </symbol>
  <!-- ... más iconos ... -->
</svg>

<!-- Uso en componentes -->
<svg class="od-icon i-16" aria-hidden="true">
  <use href="#i-check" />
</svg>
```

### Clase Base `.od-icon` (repo de origen)

```css
.od-icon {
  stroke: currentColor;
  fill: none;
  stroke-width: var(--btc-icon-stroke-normal, 1.75);
  stroke-linecap: round;
  stroke-linejoin: round;
  vertical-align: -0.15em;
  display: inline-block;
  width: var(--od-icon-size, 1em);
  height: var(--od-icon-size, 1em);
  flex: none;
}

/* Tamaños via custom property (legacy, migrar a utilidades Tailwind) */
.i-14 {
  --od-icon-size: 14px;
}
.i-16 {
  --od-icon-size: 16px;
}
.i-18 {
  --od-icon-size: 18px;
}
.i-20 {
  --od-icon-size: 20px;
}
.i-24 {
  --od-icon-size: 24px;
}
.i-32 {
  --od-icon-size: 32px;
}
```

> **Migración recomendada:** Usar utilidades Tailwind `size-btc-icon-*` en lugar de clases `.i-*`.

---

## Icon Set Mínimo Requerido

Para que el DS funcione, el sprite debe incluir al menos:

| ID                  | Nombre          | Uso                            |
| ------------------- | --------------- | ------------------------------ |
| `i-check`           | Check           | Success, completado, selección |
| `i-x`               | Close           | Cerrar, cancelar, remover      |
| `i-chevron-right`   | Chevron Right   | Accordion, breadcrumbs, next   |
| `i-chevron-left`    | Chevron Left    | Back, sidebar collapse         |
| `i-chevron-up`      | Chevron Up      | Sort asc, expand               |
| `i-chevron-down`    | Chevron Down    | Sort desc, dropdown, collapse  |
| `i-search`          | Search          | Buscar, filtros                |
| `i-filter`          | Filter          | Filtros avanzados              |
| `i-plus`            | Plus            | Crear, añadir                  |
| `i-minus`           | Minus           | Quitar, restar                 |
| `i-edit`            | Edit            | Editar                         |
| `i-trash`           | Trash           | Eliminar                       |
| `i-eye`             | Eye             | Ver, preview                   |
| `i-eye-off`         | Eye Off         | Ocultar                        |
| `i-download`        | Download        | Exportar, descargar            |
| `i-upload`          | Upload          | Importar, subir                |
| `i-settings`        | Settings        | Configuración                  |
| `i-user`            | User            | Perfil, cuenta                 |
| `i-users`           | Users           | Equipo, miembros               |
| `i-bell`            | Bell            | Notificaciones                 |
| `i-home`            | Home            | Dashboard, inicio              |
| `i-folder`          | Folder          | Proyectos, carpetas            |
| `i-file`            | File            | Documentos                     |
| `i-alert-circle`    | Alert Circle    | Error, danger                  |
| `i-alert-triangle`  | Alert Triangle  | Warning, precaución            |
| `i-info`            | Info            | Información, ayuda             |
| `i-check-circle`    | Check Circle    | Success, confirmado            |
| `i-loader`          | Loader          | Loading states                 |
| `i-menu`            | Menu            | Mobile nav, hamburger          |
| `i-more-horizontal` | More Horizontal | Menú de acciones               |
| `i-link`            | Link            | Enlace externo                 |
| `i-external-link`   | External Link   | Abrir en nueva pestaña         |
| `i-copy`            | Copy            | Copiar al portapapeles         |
| `i-share`           | Share           | Compartir                      |
| `i-star`            | Star            | Favoritos, destacado           |
| `i-tag`             | Tag             | Etiquetas, labels              |
| `i-calendar`        | Calendar        | Fechas, programación           |
| `i-clock`           | Clock           | Tiempo, duración               |
| `i-mail`            | Mail            | Email, contacto                |
| `i-lock`            | Lock            | Protegido, privado             |
| `i-unlock`          | Unlock          | Público, desbloqueado          |

---

## Guía de Uso

### Accesibilidad

```html
<!-- Decorativo (tiene label visible al lado) -->
<button class="btn btn--primary">
  <svg class="od-icon i-16" aria-hidden="true"><use href="#i-plus"/></use></svg>
  Crear proyecto
</button>

<!-- Solo icono (necesita aria-label) -->
<button class="icon-btn" aria-label="Eliminar proyecto">
  <svg class="od-icon i-16" aria-hidden="true"><use href="#i-trash"/></svg>
</button>

<!-- Estado (icono + texto para color no solo) -->
<span class="badge badge--success" role="status">
  <svg class="od-icon i-12" aria-hidden="true"><use href="#i-check-circle"/></svg>
  Completado
</span>
```

### Tamaños por Contexto

| Contexto                  | Tamaño | Token / Clase                |
| ------------------------- | ------ | ---------------------------- |
| Inline con caption        | 14px   | `i-14` / `size-btc-icon-xs`  |
| Botón md, input, nav item | 16px   | `i-16` / `size-btc-icon-sm`  |
| Nav sidebar, tabs         | 20px   | `i-20` / `size-btc-icon-lg`  |
| Empty state, card hero    | 24px   | `i-24` / `size-btc-icon-xl`  |
| Large illustration        | 32px   | `i-32` / `size-btc-icon-2xl` |

### Outline vs Filled

El DS usa **solo outline** (stroke, no fill) para consistencia:

- **Outline**: Default para todos los iconos UI
- **Filled**: Solo para estados muy específicos (ej: `i-check-circle` filled para success confirmado)

---

## Referencias

- `tokens.css` — Tokens primitivos (líneas 149-160)
- `globals.css` — `@theme inline` mappings + `.od-icon` base
- [Portal — documentación viva](/docs/fundamentos/iconografia) — Ejemplos de uso en componentes reales
- [`patrones.md`](../patrones.md) — Iconos en patrones (forms, tables, states, nav)
- [`accesibilidad.md`](../accesibilidad.md) — Reglas ARIA para iconos
