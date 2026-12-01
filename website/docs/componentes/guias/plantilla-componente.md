---
title: 'Plantilla para Documentar un Componente'
sidebar_label: 'Plantilla para Documentar un Componente'
---

# Plantilla para Documentar un Componente

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Uso:** Copiar este archivo y completar cada sección. Eliminar secciones no aplicables.
>
> **Convención de nombres:** Ver [`convencion-nombres.md`](/docs/guias/convencion-nombres) — prefijo `--btc-`, categorías singular, semánticos = `var(primitiva)`

---

## Nombre del Componente

`btc-<nombre-kebab-case>` — `<Descripción en una línea>`

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [ ] Documentado en el portal (`website/docs/componentes/`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

¿Qué problema resuelve? ¿Cuándo usarlo vs. alternativas?

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-<componente>">
  <span class="btc-<componente>__icon" aria-hidden="true"
    ><slot name="icon"
  /></span>
  <span class="btc-<componente>__label"><slot /></span>
  <span class="btc-<componente>__trailing"><slot name="trailing" /></span>
  <span class="btc-<componente>__indicator" aria-hidden="true"></span>
  <!-- loading, dropdown arrow, etc -->
</div>
```

| Parte      | Clase BEM                     | Descripción                         | Obligatoria |
| ---------- | ----------------------------- | ----------------------------------- | ----------- |
| Contenedor | `btc-<componente>`            | Root, maneja layout y estados       | ✅          |
| Icono      | `btc-<componente>__icon`      | Leading icon, tamaño tokenizado     | ❌          |
| Label      | `btc-<componente>__label`     | Texto principal                     | ✅          |
| Trailing   | `btc-<componente>__trailing`  | Contenido al final (badge, chevron) | ❌          |
| Indicador  | `btc-<componente>__indicator` | Loading spinner, dropdown arrow     | ❌          |

---

## Variantes

| Variante    | Descripción | Tokens Clave | Cuándo Usar |
| ----------- | ----------- | ------------ | ----------- |
| `default`   |             |              |             |
| `primary`   |             |              |             |
| `secondary` |             |              |             |
| `quiet`     |             |              |             |
| `danger`    |             |              |             |

---

## Tokens del Componente

```css
/* Shape */
--btc-<componente>-<propiedad>: <valor>;

/* Estados */
--btc-<componente>-hover-<propiedad>: <valor>;
--btc-<componente>-focus-<propiedad>: <valor>;
--btc-<componente>-active-<propiedad>: <valor>;
--btc-<componente>-disabled-<propiedad>: <valor>;
--btc-<componente>-error-<propiedad>: <valor>;

/* Tamaños/Densidad */
--btc-<componente>-size-sm: <valor>;
--btc-<componente>-size-md: <valor>;
--btc-<componente>-size-lg: <valor>;
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Ejemplo mínimo accesible -->
<div class="btc-<componente>" role="<rol-aria>">
  <slot name="icon" />
  <span class="btc-<componente>__label"><slot /></span>
  <slot name="trailing" />
</div>
```

### Atributos ARIA Requeridos

| Elemento    | Atributo                                           | Valor                                               |
| ----------- | -------------------------------------------------- | --------------------------------------------------- |
| Contenedor  | `role`                                             | `button` / `dialog` / `tooltip` / `region` / `none` |
| Interactivo | `tabindex`                                         | `0` / `-1`                                          |
| Estado      | `aria-pressed` / `aria-expanded` / `aria-selected` | `true` / `false`                                    |
| Descripción | `aria-label` / `aria-labelledby`                   | Requerido si no hay texto visible                   |

---

## Estados Visuales

| Estado   | Descripción        | CSS Selector                      | Tokens       |
| -------- | ------------------ | --------------------------------- | ------------ |
| Default  | Reposo             | `.btc-<componente>`               | Base         |
| Hover    | Ratón encima       | `.btc-<componente>:hover`         | `hover-*`    |
| Focus    | Teclado/foco       | `.btc-<componente>:focus-visible` | `focus-*`    |
| Active   | Click/press        | `.btc-<componente>:active`        | `active-*`   |
| Disabled | Deshabilitado      | `.btc-<componente>[disabled]`     | `disabled-*` |
| Error    | Validación fallida | `.btc-<componente>--error`        | `error-*`    |
| Loading  | Cargando           | `.btc-<componente>--loading`      | —            |

---

## Responsive / Container Queries

```css
/* Ejemplo: breakpoint interno */
@container (max-width: 480px) {
  .btc-<componente > {
    --btc-<componente>-padding: var(--btc-space-3);
  }
}
```

- **Mobile-first:** Estilos base para ≤ 480px
- **Container queries** sobre media queries para componentes
- **Touch targets:** Mínimo 44×44px en todos los breakpoints

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Texto ≥ 4.5:1, UI ≥ 3:1 (WCAG AA)
- [ ] **Focus visible:** Anillo de foco tokenizado (`--btc-focus-ring-*`), nunca `outline: none`
- [ ] **Touch target:** ≥ 44×44px en elementos interactivos
- [ ] **ARIA:** Roles, estados, labels correctos
- [ ] **Teclado:** Navegación completa (Tab, Enter, Space, Escape, Arrows)
- [ ] **Reduced motion:** Respeta `prefers-reduced-motion` (duración × 0.01, easing → linear)
- [ ] **Screen reader:** Texto oculto solo para SR donde haga falta (`.sr-only`)
- [ ] **Color no solo:** Estado nunca comunicado solo por color (icono + texto + color)

---

## Ejemplos de Uso

### Básico

```html
<button class="btc-btn btc-btn--primary">Acción principal</button>
```

### Con Icono

```html
<button class="btc-btn btc-btn--secondary">
  <svg class="od-icon i-16" aria-hidden="true"><use href="#i-plus" /></svg>
  <span>Crear</span>
</button>
```

### Estado Cargando

```html
<button class="btc-btn btc-btn--primary btc-btn--loading" disabled>
  <span class="btc-spinner" aria-hidden="true"></span>
  Guardando...
</button>
```

---

## Migración desde Legacy (si aplica)

| Token Legacy  | Token v1.2.0  | Nota                                          |
| ------------- | ------------- | --------------------------------------------- |
| `--btc-<old>` | `--btc-<new>` | Ver aliases legacy en `src/styles/tokens.css` |

---

## Referencias

- [`DESIGN.md#components`](/docs/design#components)
- [`TOKENS.md`](/docs/tokens/referencia) — Buscar sección del componente
- `globals.css` — `@layer components` implementation
- [Portal — documentación viva](../../componentes/index.md) — Ejemplos interactivos
- [`patrones.md`](/docs/patrones) — Patrones compuestos donde participa
- [`convencion-nombres.md`](/docs/guias/convencion-nombres) — **Convención canónica de tokens**
