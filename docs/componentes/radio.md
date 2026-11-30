# Radio

`btc-radio` — Campo de formulario para selección única entre opciones mutuamente excluyentes, con label, descripción y estados tokenizados.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/radio.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Permite al usuario elegir **exactamente una** opción de un conjunto visible. Diferencia clave vs `Select`: todas las opciones son visibles simultáneamente (≤ 7 recomendado). Usa `input[type="radio"]` nativo para máxima accesibilidad; el componente añade estilo tokenizado, label clicable, descripción opcional y estados visuales consistentes.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<label class="btc-radio">
  <input type="radio" class="btc-radio__input" name="grupo" value="opcion" />
  <span class="btc-radio__control" aria-hidden="true">
    <span class="btc-radio__dot"></span>
  </span>
  <span class="btc-radio__label">
    <span class="btc-radio__label-text"><slot /></span>
    <span class="btc-radio__description"><slot name="description" /></span>
  </span>
</label>
```

| Parte           | Clase BEM                | Descripción                                             | Obligatoria |
| --------------- | ------------------------ | ------------------------------------------------------- | ----------- |
| Root/Label      | `btc-radio`              | Contenedor clicable, maneja layout y estados            | ✅          |
| Input nativo    | `btc-radio__input`       | `type="radio"`, `name` compartido, `value` único        | ✅          |
| Control visual  | `btc-radio__control`     | Círculo exterior + punto interior (oculta input nativo) | ✅          |
| Punto activo    | `btc-radio__dot`         | Disco relleno cuando `:checked`                         | ✅          |
| Label           | `btc-radio__label`       | Contenedor de texto                                     | ✅          |
| Texto principal | `btc-radio__label-text`  | Texto de la opción                                      | ✅          |
| Descripción     | `btc-radio__description` | Texto secundario opcional                               | ❌          |

---

## Variantes

| Variante  | Descripción                               | Tokens Clave                                                       | Cuándo Usar                             |
| --------- | ----------------------------------------- | ------------------------------------------------------------------ | --------------------------------------- |
| `default` | Radio estándar con label a la derecha     | `--btc-radio-size`, `--btc-border-default`, `--btc-action-primary` | Uso general                             |
| `inline`  | Radio + label en una línea (gap reducido) | `--btc-space-2`                                                    | Listas compactas, tablas                |
| `stacked` | Radio arriba, label abajo (centrado)      | `--btc-space-1`                                                    | Opciones con iconos/imágenes            |
| `card`    | Opción como tarjeta clicable completa     | `--btc-bg-raised`, `--btc-border-default`, `--btc-border-focus`    | Selección visual rica (planes, tamaños) |

---

## Tokens del Componente

```css
/* Shape */
--btc-radio-size: 20px; /* Diámetro del control */
--btc-radio-dot-size: 10px; /* Diámetro del punto interno */
--btc-radio-border-width: 2px; /* Grosor del anillo */
--btc-radio-gap: var(--btc-space-3); /* Espacio control-label */

/* Colores */
--btc-radio-border-color: var(--btc-border-default);
--btc-radio-border-hover: var(--btc-border-strong);
--btc-radio-border-focus: var(--btc-border-focus);
--btc-radio-border-checked: var(--btc-action-primary);
--btc-radio-dot-color: var(--btc-action-primary);
--btc-radio-bg: var(--btc-bg-surface);
--btc-radio-bg-hover: var(--btc-bg-raised);
--btc-radio-bg-checked: var(--btc-bg-surface);

/* Estados */
--btc-radio-disabled-opacity: 0.4;
--btc-radio-error-border: var(--btc-error);
--btc-radio-error-bg: var(--btc-error-bg);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Grupo de radios básico -->
<fieldset class="btc-fieldset">
  <legend class="btc-legend">Opción de envío</legend>

  <div class="btc-radio-group btc-radio-group--gap-md">
    <label class="btc-radio">
      <input
        type="radio"
        class="btc-radio__input"
        name="envio"
        value="estandar"
        checked
      />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Estándar (3-5 días)</span>
        <span class="btc-radio__description">Gratis para pedidos > 50€</span>
      </span>
    </label>

    <label class="btc-radio">
      <input
        type="radio"
        class="btc-radio__input"
        name="envio"
        value="express"
      />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Express (24h)</span>
        <span class="btc-radio__description">4,99€</span>
      </span>
    </label>
  </div>
</fieldset>

<!-- Variante card (plan de precios) -->
<div class="btc-radio-group btc-radio-group--cards btc-radio-group--gap-md">
  <label class="btc-radio btc-radio--card">
    <input type="radio" class="btc-radio__input" name="plan" value="basic" />
    <div class="btc-radio__card-content">
      <h4 class="btc-heading">Básico</h4>
      <p class="btc-price">9€/mes</p>
    </div>
  </label>
  <label class="btc-radio btc-radio--card">
    <input
      type="radio"
      class="btc-radio__input"
      name="plan"
      value="pro"
      checked
    />
    <div class="btc-radio__card-content">
      <h4 class="btc-heading">Pro</h4>
      <p class="btc-price">29€/mes</p>
    </div>
  </label>
</div>
```

### Atributos ARIA Requeridos

| Elemento | Atributo           | Valor                                                             |
| -------- | ------------------ | ----------------------------------------------------------------- |
| Input    | `type`             | `radio`                                                           |
| Input    | `name`             | Idéntico en todo el grupo (requerido para exclusión mutua nativa) |
| Input    | `value`            | Único por opción                                                  |
| Input    | `aria-describedby` | ID de descripción si existe                                       |
| Label    | `for`              | ID del input (si no envuelve)                                     |
| Fieldset | `role`             | `radiogroup` (implícito en `<fieldset>`)                          |
| Legend   | —                  | Label accesible del grupo                                         |

---

## Estados Visuales

| Estado          | Descripción                | CSS Selector                                            | Tokens                                     |
| --------------- | -------------------------- | ------------------------------------------------------- | ------------------------------------------ |
| Default         | Reposo, no seleccionado    | `.btc-radio`                                            | Border `--btc-border-default`, bg surface  |
| Hover           | Ratón encima               | `.btc-radio:hover`                                      | Border `--btc-border-strong`, bg raised    |
| Focus           | Teclado/foco en input      | `.btc-radio__input:focus-visible + .btc-radio__control` | Anillo `--btc-focus-ring-*`, border focus  |
| Checked         | Seleccionado               | `.btc-radio__input:checked + .btc-radio__control`       | Border `--btc-action-primary`, dot visible |
| Checked + Hover | Seleccionado + hover       | `.btc-radio__input:checked:hover + .btc-radio__control` | Border `--btc-action-hover`                |
| Disabled        | Deshabilitado              | `.btc-radio__input:disabled ~ *`                        | Opacidad 0.4, cursor not-allowed           |
| Error           | Validación fallida (grupo) | `.btc-radio-group--error .btc-radio__control`           | Border `--btc-error`, bg `--btc-error-bg`  |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-radio {
    --btc-radio-gap: var(--btc-space-2);
    --btc-radio-size: 18px;
  }
  .btc-radio__description {
    display: none; /* Ocultar descripción en móvil estrecho */
  }
}
```

- **Mobile-first:** Gap `sm` (8px), tamaño 18px en ≤ 480px
- **Touch target:** Label completo ≥ 44×44px (padding interno si necesario)

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Border ≥ 3:1 vs fondo; dot ≥ 4.5:1 vs fondo
- [ ] **Focus visible:** Anillo tokenizado `--btc-focus-ring-*` en control visual
- [ ] **Touch target:** Área clicable (label) ≥ 44×44px
- [ ] **ARIA:** `name` compartido, `value` único, `fieldset` + `legend`, `aria-describedby` si hay descripción
- [ ] **Teclado:** `Tab` entra al grupo, `ArrowUp/Down` navega opciones, `Space` selecciona
- [ ] **Reduced motion:** Transiciones de border/bg respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Radio button, [label], [descripción], checked/unchecked, 1 of N"
- [ ] **Color no solo:** Estado checked = border color + dot visible (no solo color)

---

## Ejemplos de Uso

### Básico en Fieldset

```html
<fieldset class="btc-fieldset">
  <legend class="btc-legend">Tipo de cuenta</legend>
  <div class="btc-radio-group">
    <label class="btc-radio">
      <input
        type="radio"
        class="btc-radio__input"
        name="cuenta"
        value="personal"
        checked
      />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Personal</span>
      </span>
    </label>
    <label class="btc-radio">
      <input
        type="radio"
        class="btc-radio__input"
        name="cuenta"
        value="empresa"
      />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Empresa</span>
      </span>
    </label>
  </div>
</fieldset>
```

### Con Descripción y Error

```html
<fieldset class="btc-fieldset" aria-invalid="true">
  <legend class="btc-legend">Frecuencia</legend>
  <div
    class="btc-radio-group btc-radio-group--error"
    role="radiogroup"
    aria-describedby="freq-error"
  >
    <label class="btc-radio">
      <input type="radio" class="btc-radio__input" name="freq" value="diaria" />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Diaria</span>
        <span class="btc-radio__description">Notificación cada día</span>
      </span>
    </label>
    <label class="btc-radio">
      <input
        type="radio"
        class="btc-radio__input"
        name="freq"
        value="semanal"
      />
      <span class="btc-radio__control" aria-hidden="true"
        ><span class="btc-radio__dot"></span
      ></span>
      <span class="btc-radio__label">
        <span class="btc-radio__label-text">Semanal</span>
        <span class="btc-radio__description">Resumen los lunes</span>
      </span>
    </label>
  </div>
  <p id="freq-error" class="btc-form-error">Selecciona una frecuencia</p>
</fieldset>
```

---

## Migración desde Legacy (si aplica)

| Token Legacy | Token v1.0.0    | Nota                  |
| ------------ | --------------- | --------------------- |
| `--radio-*`  | `--btc-radio-*` | Prefijo estandarizado |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/radio.md) — Ejemplos interactivos (ficha #56)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón RadioGroup, Fieldset
