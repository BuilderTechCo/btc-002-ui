# NumberField

`btc-number-field` — Campo de formulario para entrada numérica con stepper, validación de rango, formato y localización.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/number-field.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Entrada exclusiva para **valores numéricos** con controles de incremento/decremento (stepper), validación de `min`/`max`/`step`, formateo automático (separador de miles, decimales) y soporte de localización. Diferencia vs `TextField` con `type="number"`: stepper visible, formateo en tiempo real, mejor UX táctil/teclado, y validación visual integrada.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-number-field">
  <label class="btc-label" for="cantidad">Cantidad</label>
  <div class="btc-number-field__wrapper">
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--decrement"
      aria-label="Disminuir"
    >
      <svg class="btc-icon"><use href="#i-minus" /></svg>
    </button>
    <input
      type="text"
      class="btc-number-field__input"
      id="cantidad"
      name="cantidad"
      inputmode="decimal"
      autocomplete="off"
      aria-describedby="cantidad-hint cantidad-error"
    />
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--increment"
      aria-label="Aumentar"
    >
      <svg class="btc-icon"><use href="#i-plus" /></svg>
    </button>
  </div>
  <span id="cantidad-hint" class="btc-hint">Mín. 1, máx. 100</span>
  <span id="cantidad-error" class="btc-error" aria-live="polite" hidden></span>
</div>
```

| Parte   | Clase BEM                          | Descripción                               | Obligatoria |
| ------- | ---------------------------------- | ----------------------------------------- | ----------- |
| Root    | `btc-number-field`                 | Contenedor del campo completo             | ✅          |
| Label   | `btc-label`                        | Label asociado via `for`/`id`             | ✅          |
| Wrapper | `btc-number-field__wrapper`        | Contenedor input + botones (flex)         | ✅          |
| Botón - | `btc-number-field__btn--decrement` | Decrementa valor (`-step`)                | ✅          |
| Input   | `btc-number-field__input`          | `type="text"`, `inputmode="decimal"`      | ✅          |
| Botón + | `btc-number-field__btn--increment` | Incrementa valor (`+step`)                | ✅          |
| Hint    | `btc-hint`                         | Texto ayuda (min/max/step)                | ❌          |
| Error   | `btc-error`                        | Mensaje validación (`aria-live="polite"`) | ❌          |

---

## Variantes

| Variante        | Descripción                                    | Tokens Clave                           | Cuándo Usar                          |
| --------------- | ---------------------------------------------- | -------------------------------------- | ------------------------------------ |
| `default`       | Entero, step=1, botones a derecha              | `--btc-btn-size-sm`, `--btc-space-0`   | Cantidades, contadores               |
| `decimal`       | Decimales, step=0.01/0.1, separador miles      | `--btc-number-field-decimal-separator` | Precios, medidas                     |
| `currency`      | Prefijo símbolo moneda, 2 decimales fijos      | `--btc-number-field-currency-symbol`   | Precios, montos                      |
| `percentage`    | Sufijo %                                       | `--btc-number-field-suffix`            | Porcentajes, tasas                   |
| `compact`       | Solo input + botones ícono (sin label externo) | `--btc-btn-size-xs`                    | Tablas, grids densos                 |
| `slider-paired` | Input sincronizado con Slider                  | `--btc-slider-*`                       | Rangos visuales + precisión numérica |

---

## Tokens del Componente

```css
/* Wrapper layout */
--btc-number-field-wrapper-gap: 0; /* Botones pegados al input */
--btc-number-field-btn-size: var(--btc-btn-size-sm); /* 32px altura */
--btc-number-field-btn-width: 36px; /* Ancho fijo botones */
--btc-number-field-btn-bg: var(--btc-bg-raised);
--btc-number-field-btn-border: var(--btc-border-subtle);
--btc-number-field-btn-hover-bg: var(--btc-bg-surface);
--btc-number-field-btn-active-bg: var(--btc-bg-app);
--btc-number-field-btn-icon-size: var(--btc-icon-size-sm);
--btc-number-field-btn-icon-color: var(--btc-text-secondary);
--btc-number-field-btn-disabled-opacity: 0.4;

/* Input */
--btc-number-field-input-padding-inline: var(--btc-space-3);
--btc-number-field-input-font-size: var(--btc-text-body);
--btc-number-field-input-text-align: right; /* Números alineados a derecha */
--btc-number-field-input-font-family: var(
  --font-btc-mono
); /* Monospace para alineación */

/* Formato */
--btc-number-field-decimal-separator: ','; /* Locale ES */
--btc-number-field-thousands-separator: '.';
--btc-number-field-currency-symbol: '€';
--btc-number-field-currency-position: 'suffix'; /* 'prefix' | 'suffix' */
--btc-number-field-suffix: '%';

/* Estados (hereda de Field + específicos) */
--btc-number-field-btn-disabled-color: var(--btc-text-muted);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Entero básico -->
<div class="btc-number-field">
  <label class="btc-label" for="cantidad">Cantidad</label>
  <div class="btc-number-field__wrapper">
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--decrement"
      aria-label="Disminuir"
      disabled
    >
      <svg class="btc-icon"><use href="#i-minus" /></svg>
    </button>
    <input
      type="text"
      class="btc-number-field__input"
      id="cantidad"
      name="cantidad"
      value="1"
      inputmode="numeric"
      min="1"
      max="100"
      step="1"
      autocomplete="off"
      aria-describedby="cantidad-hint"
    />
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--increment"
      aria-label="Aumentar"
    >
      <svg class="btc-icon"><use href="#i-plus" /></svg>
    </button>
  </div>
  <span id="cantidad-hint" class="btc-hint">Entre 1 y 100</span>
</div>

<!-- Precio con moneda -->
<div class="btc-number-field btc-number-field--currency">
  <label class="btc-label" for="precio">Precio</label>
  <div class="btc-number-field__wrapper">
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--decrement"
      aria-label="Disminuir precio"
    >
      <svg class="btc-icon"><use href="#i-minus" /></svg>
    </button>
    <input
      type="text"
      class="btc-number-field__input"
      id="precio"
      name="precio"
      value="0,00"
      inputmode="decimal"
      min="0"
      step="0.01"
      data-currency="EUR"
      autocomplete="off"
    />
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--increment"
      aria-label="Aumentar precio"
    >
      <svg class="btc-icon"><use href="#i-plus" /></svg>
    </button>
  </div>
</div>

<!-- Porcentaje -->
<div class="btc-number-field btc-number-field--percentage">
  <label class="btc-label" for="descuento">Descuento</label>
  <div class="btc-number-field__wrapper">
    <input
      type="text"
      class="btc-number-field__input"
      id="descuento"
      name="descuento"
      value="0"
      inputmode="numeric"
      min="0"
      max="100"
      step="1"
      data-suffix="%"
      autocomplete="off"
    />
    <span class="btc-number-field__suffix" aria-hidden="true">%</span>
  </div>
</div>
```

### Atributos ARIA Requeridos

| Elemento | Atributo               | Valor                                       |
| -------- | ---------------------- | ------------------------------------------- |
| Input    | `type`                 | `text` (no `number` — controlamos formateo) |
| Input    | `inputmode`            | `numeric` (enteros) / `decimal` (decimales) |
| Input    | `min` / `max` / `step` | Valores numéricos para validación nativa    |
| Input    | `aria-describedby`     | IDs de hint + error                         |
| Input    | `aria-invalid`         | `true` si error                             |
| Botones  | `type`                 | `button` (no submit)                        |
| Botones  | `aria-label`           | "Disminuir [label]" / "Aumentar [label]"    |
| Botones  | `disabled`             | Cuando valor = min/max                      |

---

## Estados Visuales

| Estado       | Descripción              | CSS Selector                                          | Tokens                     |
| ------------ | ------------------------ | ----------------------------------------------------- | -------------------------- |
| Default      | Reposo                   | `.btc-number-field__wrapper`                          | Border default, bg surface |
| Hover        | Ratón en wrapper/botones | `.btc-number-field__wrapper:hover`                    | Border strong              |
| Focus        | Teclado en input         | `.btc-number-field__input:focus-visible`              | Anillo focus, border focus |
| Focus Within | Foco en cualquier parte  | `.btc-number-field:focus-within`                      | Anillo en wrapper          |
| Disabled     | Input deshabilitado      | `.btc-number-field__input:disabled`                   | Opacidad 0.4, bg muted     |
| Readonly     | Solo lectura             | `.btc-number-field__input[readonly]`                  | Cursor default, bg muted   |
| Error        | Validación fallida       | `.btc-number-field--error .btc-number-field__wrapper` | Border error, bg error-bg  |
| Min Reached  | Valor = min              | `.btc-number-field__btn--decrement:disabled`          | Opacidad 0.4               |
| Max Reached  | Valor = max              | `.btc-number-field__btn--increment:disabled`          | Opacidad 0.4               |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-number-field__btn {
    --btc-number-field-btn-width: 40px; /* Mayor área táctil */
  }
  .btc-number-field--compact .btc-label {
    display: none; /* Label via aria-label en input */
  }
}
```

- **Mobile-first:** Botones 40px ancho en ≤ 480px (touch target)
- **Touch target:** Botones ≥ 44×44px en móvil

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Input border ≥ 3:1; botones icono ≥ 3:1 vs bg; texto ≥ 4.5:1
- [ ] **Focus visible:** Anillo tokenizado `--btc-focus-ring-*` en input + wrapper focus-within
- [ ] **Touch target:** Botones ± ≥ 44×44px en móvil
- [ ] **ARIA:** `inputmode`, `min`/`max`/`step`, `aria-describedby`, `aria-invalid`, `aria-label` en botones
- [ ] **Teclado:** `Tab` a input, `ArrowUp/Down` incrementa/decrementa, `Home`/`End` min/max, `Enter`/`Blur` formatea
- [ ] **Reduced motion:** Sin animaciones propias
- [ ] **Screen reader:** Anuncia "Campo numérico, [label], [valor], [hint], [error]"; botones "Disminuir/Aumentar [label]"
- [ ] **Color no solo:** Error = border + icono + texto; min/max = botón disabled + tooltip

---

## Ejemplos de Uso

### Básico con Validación JS

```html
<div class="btc-number-field" id="field-edad">
  <label class="btc-label" for="edad">Edad</label>
  <div class="btc-number-field__wrapper">
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--decrement"
      aria-label="Disminuir edad"
      disabled
    >
      <svg class="btc-icon"><use href="#i-minus" /></svg>
    </button>
    <input
      type="text"
      class="btc-number-field__input"
      id="edad"
      name="edad"
      value="18"
      inputmode="numeric"
      min="18"
      max="120"
      step="1"
      autocomplete="off"
      aria-describedby="edad-hint edad-error"
    />
    <button
      type="button"
      class="btc-number-field__btn btc-number-field__btn--increment"
      aria-label="Aumentar edad"
    >
      <svg class="btc-icon"><use href="#i-plus" /></svg>
    </button>
  </div>
  <span id="edad-hint" class="btc-hint">Entre 18 y 120 años</span>
  <span id="edad-error" class="btc-error" aria-live="polite" hidden></span>
</div>

<script>
  const field = document.getElementById('field-edad');
  const input = field.querySelector('.btc-number-field__input');
  const btnDec = field.querySelector('.btc-number-field__btn--decrement');
  const btnInc = field.querySelector('.btc-number-field__btn--increment');
  const errorEl = field.querySelector('.btc-error');

  function updateButtons() {
    const val = parseFloat(input.value) || 0;
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    btnDec.disabled = val <= min;
    btnInc.disabled = val >= max;
  }

  function formatValue(val) {
    return val.toLocaleString('es-ES'); // Separador miles
  }

  function parseValue(str) {
    return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
  }

  input.addEventListener('input', (e) => {
    // Permitir solo dígitos, separadores, signo menos
    const clean = e.target.value.replace(/[^\d.,-]/g, '');
    e.target.value = clean;
    updateButtons();
  });

  input.addEventListener('blur', () => {
    const val = parseValue(input.value);
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);

    if (val < min || val > max || isNaN(val)) {
      field.classList.add('btc-number-field--error');
      errorEl.textContent = `Valor debe estar entre ${min} y ${max}`;
      errorEl.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      field.classList.remove('btc-number-field--error');
      errorEl.hidden = true;
      input.removeAttribute('aria-invalid');
      input.value = formatValue(val);
    }
    updateButtons();
  });

  btnDec.addEventListener('click', () => {
    const val = parseValue(input.value);
    const step = parseFloat(input.step) || 1;
    const min = parseFloat(input.min);
    const newVal = Math.max(min, val - step);
    input.value = formatValue(newVal);
    updateButtons();
    input.dispatchEvent(new Event('blur'));
  });

  btnInc.addEventListener('click', () => {
    const val = parseValue(input.value);
    const step = parseFloat(input.step) || 1;
    const max = parseFloat(input.max);
    const newVal = Math.min(max, val + step);
    input.value = formatValue(newVal);
    updateButtons();
    input.dispatchEvent(new Event('blur'));
  });

  // Teclado ArrowUp/Down
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      btnInc.click();
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      btnDec.click();
    }
    if (e.key === 'Home') {
      e.preventDefault();
      input.value = formatValue(parseFloat(input.min));
      updateButtons();
    }
    if (e.key === 'End') {
      e.preventDefault();
      input.value = formatValue(parseFloat(input.max));
      updateButtons();
    }
  });

  updateButtons();
</script>
```

### Moneda (EUR)

```html
<div class="btc-number-field btc-number-field--currency">
  <label class="btc-label" for="importe">Importe</label>
  <div class="btc-number-field__wrapper">
    <input
      type="text"
      class="btc-number-field__input"
      id="importe"
      name="importe"
      value="0,00"
      inputmode="decimal"
      min="0"
      step="0.01"
      data-currency="EUR"
      autocomplete="off"
    />
  </div>
</div>

<script>
  // Formateo a 2 decimales fijos + símbolo €
  const input = document.getElementById('importe');
  input.addEventListener('blur', () => {
    const val = parseFloat(input.value.replace(',', '.')) || 0;
    input.value =
      val.toLocaleString('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + ' €';
  });
  input.addEventListener('focus', () => {
    input.value = input.value
      .replace(' €', '')
      .replace(/\./g, '')
      .replace(',', '.');
  });
</script>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy         | Token v1.0.0       | Nota                            |
| ------------------------- | ------------------ | ------------------------------- |
| `TextField type="number"` | `btc-number-field` | Componente dedicado con stepper |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/number-field.md) — Ejemplos interactivos (ficha #59)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón FormField, Slider
