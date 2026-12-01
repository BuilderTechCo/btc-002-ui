# Steps

`btc-steps` — Componente de navegación para mostrar progreso en flujos multi-paso (wizard, onboarding, checkout) con estado actual, completados y pendientes.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/steps.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Visualiza **dónde está el usuario en un proceso secuencial** de 3-7 pasos. Cada paso muestra: número/índice, título, descripción opcional, y estado (completado, actual, pendiente, error). Permite navegación clickable a pasos completados (opcional). Diferencia vs `Breadcrumbs`: Steps = flujo lineal guiado con estado; Breadcrumbs = jerarquía de navegación histórica.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<nav class="btc-steps" aria-label="Progreso de registro" role="navigation">
  <ol class="btc-steps__list" role="list">
    <li class="btc-steps__item btc-steps__item--completed">
      <button
        type="button"
        class="btc-steps__button"
        aria-current="false"
        aria-label="Paso 1: Datos personales (completado)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">
          <svg class="btc-icon"><use href="#i-check" /></svg>
        </span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Datos personales</span>
          <span class="btc-steps__description">Nombre, email, teléfono</span>
        </span>
      </button>
    </li>

    <li class="btc-steps__item btc-steps__item--current">
      <span
        class="btc-steps__button"
        aria-current="step"
        aria-label="Paso 2: Dirección (actual)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">2</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Dirección</span>
          <span class="btc-steps__description"
            >Calle, ciudad, código postal</span
          >
        </span>
      </span>
    </li>

    <li class="btc-steps__item btc-steps__item--pending">
      <span
        class="btc-steps__button"
        aria-current="false"
        aria-label="Paso 3: Pago (pendiente)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">3</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Pago</span>
          <span class="btc-steps__description"
            >Tarjeta, PayPal, transferencia</span
          >
        </span>
      </span>
    </li>

    <li class="btc-steps__item btc-steps__item--pending">
      <span
        class="btc-steps__button"
        aria-current="false"
        aria-label="Paso 4: Confirmación (pendiente)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">4</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Confirmación</span>
          <span class="btc-steps__description">Revisar y confirmar pedido</span>
        </span>
      </span>
    </li>
  </ol>

  <!-- Conector visual entre pasos -->
  <div class="btc-steps__connector" aria-hidden="true">
    <div class="btc-steps__connector-fill" style="width: 25%;"></div>
  </div>
</nav>
```

| Parte         | Clase BEM                   | Descripción                                           | Obligatoria |
| ------------- | --------------------------- | ----------------------------------------------------- | ----------- |
| Root          | `btc-steps`                 | Contenedor principal, `role="navigation"`             | ✅          |
| Lista         | `btc-steps__list`           | `<ol role="list">` semántica                          | ✅          |
| Item          | `btc-steps__item`           | Cada paso, con modificador de estado                  | ✅          |
| Botón/Label   | `btc-steps__button`         | Clickable si completado; `<span>` si actual/pendiente | ✅          |
| Indicador     | `btc-steps__indicator`      | Número o icono check (círculo)                        | ✅          |
| Contenido     | `btc-steps__content`        | Wrapper título + descripción                          | ✅          |
| Título        | `btc-steps__title`          | Nombre del paso                                       | ✅          |
| Descripción   | `btc-steps__description`    | Detalle opcional                                      | ❌          |
| Conector      | `btc-steps__connector`      | Línea horizontal entre indicadores                    | ✅          |
| Conector fill | `btc-steps__connector-fill` | Proporción completada                                 | ✅          |

---

## Variantes

| Variante    | Descripción                               | Tokens Clave                                         | Cuándo Usar                               |
| ----------- | ----------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| `default`   | Horizontal, conector línea, números       | `--btc-steps-indicator-size`, `--btc-action-primary` | Checkout, wizards estándar                |
| `vertical`  | Vertical, conector lateral                | `--btc-steps-connector-width`, `--btc-space-6`       | Paneles laterales, formularios largos     |
| `compact`   | Solo indicador + título (sin descripción) | `--btc-text-body`, `--btc-space-2`                   | Mobile, headers de wizard                 |
| `minimal`   | Solo indicadores + conector (sin textos)  | `--btc-steps-indicator-size-sm`                      | Progress bar visual, espacio muy limitado |
| `clickable` | Pasos completados navegables (`<button>`) | `--btc-btn-ghost-*`                                  | UX "volver a paso anterior"               |

---

## Tokens del Componente

```css
/* Indicador (círculo/número) */
--btc-steps-indicator-size: 36px;
--btc-steps-indicator-size-sm: 28px;
--btc-steps-indicator-border-width: 2px;
--btc-steps-indicator-radius: var(--btc-radius-full);
--btc-steps-indicator-font-size: var(--btc-text-body);
--btc-steps-indicator-font-weight: var(--btc-font-weight-semibold);

/* Estados indicador */
--btc-steps-indicator-completed-bg: var(--btc-success);
--btc-steps-indicator-completed-border: var(--btc-success);
--btc-steps-indicator-completed-color: var(--btc-text-on-brand);
--btc-steps-indicator-current-bg: var(--btc-action-primary);
--btc-steps-indicator-current-border: var(--btc-action-primary);
--btc-steps-indicator-current-color: var(--btc-text-on-brand);
--btc-steps-indicator-pending-bg: var(--btc-bg-surface);
--btc-steps-indicator-pending-border: var(--btc-border-default);
--btc-steps-indicator-pending-color: var(--btc-text-muted);
--btc-steps-indicator-error-bg: var(--btc-error);
--btc-steps-indicator-error-border: var(--btc-error);
--btc-steps-indicator-error-color: var(--btc-text-on-brand);

/* Conector */
--btc-steps-connector-height: 2px;
--btc-steps-connector-bg: var(--btc-border-default);
--btc-steps-connector-fill-bg: var(--btc-action-primary);
--btc-steps-connector-radius: var(--btc-radius-full);
--btc-steps-connector-gap: var(--btc-space-2); /* Espacio indicador-conector */

/* Textos */
--btc-steps-title-font-size: var(--btc-text-body);
--btc-steps-title-font-weight: var(--btc-font-weight-medium);
--btc-steps-title-completed-color: var(--btc-text-primary);
--btc-steps-title-current-color: var(--btc-text-primary);
--btc-steps-title-pending-color: var(--btc-text-muted);
--btc-steps-description-font-size: var(--btc-text-caption);
--btc-steps-description-color: var(--btc-text-muted);

/* Layout */
--btc-steps-item-gap: var(--btc-space-8); /* Horizontal */
--btc-steps-item-gap-vertical: var(--btc-space-6);
--btc-steps-content-gap: var(--btc-space-2);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Horizontal estándar (checkout 4 pasos) -->
<nav class="btc-steps" aria-label="Proceso de compra" role="navigation">
  <ol class="btc-steps__list" role="list">
    <li class="btc-steps__item btc-steps__item--completed">
      <button
        type="button"
        class="btc-steps__button"
        aria-label="Paso 1: Carrito (completado)"
      >
        <span class="btc-steps__indicator" aria-hidden="true"
          ><svg class="btc-icon"><use href="#i-check" /></svg
        ></span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Carrito</span>
          <span class="btc-steps__description">Revisar productos</span>
        </span>
      </button>
    </li>
    <li class="btc-steps__item btc-steps__item--completed">
      <button
        type="button"
        class="btc-steps__button"
        aria-label="Paso 2: Envío (completado)"
      >
        <span class="btc-steps__indicator" aria-hidden="true"
          ><svg class="btc-icon"><use href="#i-check" /></svg
        ></span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Envío</span>
          <span class="btc-steps__description">Dirección y método</span>
        </span>
      </button>
    </li>
    <li class="btc-steps__item btc-steps__item--current">
      <span
        class="btc-steps__button"
        aria-current="step"
        aria-label="Paso 3: Pago (actual)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">3</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Pago</span>
          <span class="btc-steps__description">Método de pago</span>
        </span>
      </span>
    </li>
    <li class="btc-steps__item btc-steps__item--pending">
      <span
        class="btc-steps__button"
        aria-label="Paso 4: Confirmar (pendiente)"
      >
        <span class="btc-steps__indicator" aria-hidden="true">4</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Confirmar</span>
          <span class="btc-steps__description">Revisar pedido</span>
        </span>
      </span>
    </li>
  </ol>
  <div class="btc-steps__connector" aria-hidden="true">
    <div class="btc-steps__connector-fill" style="width: 50%;"></div>
  </div>
</nav>

<!-- Vertical (onboarding lateral) -->
<nav class="btc-steps btc-steps--vertical" aria-label="Onboarding">
  <ol class="btc-steps__list" role="list">
    <li class="btc-steps__item btc-steps__item--completed">
      <button type="button" class="btc-steps__button">
        <span class="btc-steps__indicator"
          ><svg class="btc-icon"><use href="#i-check" /></svg
        ></span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Bienvenida</span>
          <span class="btc-steps__description">Conoce la plataforma</span>
        </span>
      </button>
    </li>
    <li class="btc-steps__item btc-steps__item--current">
      <span class="btc-steps__button" aria-current="step">
        <span class="btc-steps__indicator">2</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Perfil</span>
          <span class="btc-steps__description">Completa tu perfil</span>
        </span>
      </span>
    </li>
    <li class="btc-steps__item btc-steps__item--pending">
      <span class="btc-steps__button">
        <span class="btc-steps__indicator">3</span>
        <span class="btc-steps__content">
          <span class="btc-steps__title">Preferencias</span>
          <span class="btc-steps__description">Configura notificaciones</span>
        </span>
      </span>
    </li>
  </ol>
  <div class="btc-steps__connector" aria-hidden="true">
    <div class="btc-steps__connector-fill" style="height: 33%;"></div>
  </div>
</nav>
```

### Atributos ARIA Requeridos

| Elemento           | Atributo       | Valor                                 |
| ------------------ | -------------- | ------------------------------------- |
| Root               | `role`         | `navigation`                          |
| Root               | `aria-label`   | "Progreso de [nombre flujo]"          |
| List               | `role`         | `list` (implícito en `<ol>`)          |
| Item completed     | `aria-current` | `false` (en button)                   |
| Item current       | `aria-current` | `step` (en button/span)               |
| Item pending       | `aria-current` | `false`                               |
| Button (completed) | `type`         | `button`                              |
| Button (completed) | `aria-label`   | "Paso N: [título] (completado)"       |
| Current/Pending    | `aria-label`   | "Paso N: [título] (actual/pendiente)" |
| Connector          | `aria-hidden`  | `true`                                |

---

## Estados Visuales

| Estado          | Descripción           | CSS Selector                                           | Tokens                                     |
| --------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------ |
| Completed       | Paso finalizado       | `.btc-steps__item--completed .btc-steps__indicator`    | Bg success, border success, icono check    |
| Current         | Paso activo           | `.btc-steps__item--current .btc-steps__indicator`      | Bg primary, border primary, número         |
| Pending         | Paso futuro           | `.btc-steps__item--pending .btc-steps__indicator`      | Bg surface, border default, número muted   |
| Error           | Paso con error        | `.btc-steps__item--error .btc-steps__indicator`        | Bg error, border error, icono alert        |
| Connector Fill  | Progreso completado   | `.btc-steps__connector-fill`                           | Width/height % = (completed / total) * 100 |
| Clickable Hover | Paso completado hover | `.btc-steps__item--completed .btc-steps__button:hover` | Bg quiet, indicator border strong          |

---

## Responsive / Container Queries

```css
@container (max-width: 640px) {
  .btc-steps {
    --btc-steps-indicator-size: 28px;
    --btc-steps-title-font-size: var(--btc-text-caption);
    --btc-steps-description-font-size: 0; /* Ocultar descripción */
    --btc-steps-item-gap: var(--btc-space-4);
  }
  .btc-steps--vertical {
    --btc-steps-item-gap-vertical: var(--btc-space-4);
  }
}

@container (max-width: 480px) {
  .btc-steps:not(.btc-steps--vertical) {
    /* Transformar a minimal: solo indicadores + conector */
    .btc-steps__content {
      display: none;
    }
    --btc-steps-indicator-size: 24px;
    --btc-steps-item-gap: var(--btc-space-2);
  }
}
```

- **Mobile-first:** ≤ 640px oculta descripción, reduce tamaños; ≤ 480px modo minimal
- **Vertical:** En móvil ≤ 640px puede apilarse verticalmente si espacio horizontal insuficiente

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Indicador completed/current ≥ 4.5:1 vs fondo; pending ≥ 3:1; textos ≥ 4.5:1
- [ ] **Focus visible:** En botones navegables (completed clickable), anillo tokenizado
- [ ] **Touch target:** Botones completados ≥ 44×44px (padding en button)
- [ ] **ARIA:** `aria-current="step"` en actual; `aria-label` descriptivo en cada paso; `role="navigation"` + label en root
- [ ] **Teclado:** `Tab` navega botones completados; `Enter`/`Space` activa navegación
- [ ] **Reduced motion:** Transición conector-fill respeta `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Navegación, Progreso de [flujo], Lista de 4 items, Item 1: Paso 1 [título], completado, botón"; actual anuncia "actual"
- [ ] **Color no solo:** Estado = icono check/número + color + aria-current; conector = proporción visual + semántica lista ordenada

---

## Ejemplos de Uso

### Checkout con Navegación Clickable

```html
<nav
  class="btc-steps btc-steps--clickable"
  id="steps-checkout"
  aria-label="Proceso de compra"
>
  <ol class="btc-steps__list" role="list">
    <!-- Items generados por JS desde array de pasos -->
  </ol>
  <div class="btc-steps__connector" aria-hidden="true">
    <div class="btc-steps__connector-fill"></div>
  </div>
</nav>

<script>
  const STEPS = [
    {
      id: 'cart',
      title: 'Carrito',
      description: 'Revisar productos',
      url: '/checkout/cart',
    },
    {
      id: 'shipping',
      title: 'Envío',
      description: 'Dirección y método',
      url: '/checkout/shipping',
    },
    {
      id: 'payment',
      title: 'Pago',
      description: 'Método de pago',
      url: '/checkout/payment',
    },
    {
      id: 'confirm',
      title: 'Confirmar',
      description: 'Revisar pedido',
      url: '/checkout/confirm',
    },
  ];

  const currentStep = 'payment'; // Desde router/estado
  const stepsNav = document.getElementById('steps-checkout');
  const list = stepsNav.querySelector('.btc-steps__list');
  const connectorFill = stepsNav.querySelector('.btc-steps__connector-fill');

  STEPS.forEach((step, i) => {
    const isCurrent = step.id === currentStep;
    const isCompleted =
      STEPS.indexOf(STEPS.find((s) => s.id === currentStep)) > i;
    const isPending = !isCurrent && !isCompleted;

    const li = document.createElement('li');
    li.className = `btc-steps__item ${isCompleted ? 'btc-steps__item--completed' : isCurrent ? 'btc-steps__item--current' : 'btc-steps__item--pending'}`;

    const button =
      isCompleted || isCurrent
        ? document.createElement('button')
        : document.createElement('span');
    button.className = 'btc-steps__button';
    button.setAttribute(
      'aria-label',
      `Paso ${i + 1}: ${step.title} (${isCompleted ? 'completado' : isCurrent ? 'actual' : 'pendiente'})`,
    );
    if (isCurrent) button.setAttribute('aria-current', 'step');
    else button.setAttribute('aria-current', 'false');
    if (isCompleted) button.type = 'button';

    button.innerHTML = `
    <span class="btc-steps__indicator" aria-hidden="true">
      ${isCompleted ? '<svg class="btc-icon"><use href="#i-check"/></svg>' : i + 1}
    </span>
    <span class="btc-steps__content">
      <span class="btc-steps__title">${step.title}</span>
      <span class="btc-steps__description">${step.description}</span>
    </span>
  `;

    if (isCompleted) {
      button.addEventListener('click', () => (window.location.href = step.url));
    }

    li.appendChild(button);
    list.appendChild(li);
  });

  const completedCount = STEPS.findIndex((s) => s.id === currentStep);
  const total = STEPS.length;
  const progressPct = (completedCount / (total - 1)) * 100; // Excluir paso actual del % completado
  connectorFill.style.width = `${progressPct}%`;
</script>
```

### Wizard con Validación por Paso

```html
<div class="btc-wizard">
  <nav class="btc-steps" id="wizard-steps" aria-label="Registro de usuario">
    <!-- Steps generados -->
  </nav>

  <div class="btc-wizard__panel" role="tabpanel" aria-labelledby="wizard-steps">
    <!-- Contenido del paso actual -->
    <form id="form-paso-1">...</form>
  </div>

  <div
    class="btc-wizard__actions btc-box btc-box--flex btc-box--justify-end btc-box--gap-sm"
  >
    <button
      type="button"
      class="btc-btn btc-btn--secondary btc-wizard__prev"
      hidden
    >
      Anterior
    </button>
    <button type="button" class="btc-btn btc-btn--primary btc-wizard__next">
      Siguiente
    </button>
  </div>
</div>

<script>
  // Lógica wizard: validar paso actual -> marcar completed -> avanzar -> actualizar steps
  // Paso con error: .btc-steps__item--error (indicador rojo, no permite avanzar)
</script>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy              | Token v1.0.0 | Nota                                        |
| ------------------------------ | ------------ | ------------------------------------------- |
| `.stepper` / `.progress-steps` | `btc-steps`  | Unificado con conector, vertical, clickable |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Navegación
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/steps.md) — Ejemplos interactivos (ficha #62)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón Wizard, Navigation
