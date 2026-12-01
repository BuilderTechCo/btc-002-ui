# Slider

`btc-slider` — Control de rango para selección de valor numérico continuo mediante arrastre, con thumb, track, etiquetas opcionales y soporte de rango dual.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/slider.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Permite al usuario **seleccionar un valor (o rango) numérico** deslizando un thumb sobre una track visual. Ideal para valores donde la precisión exacta no es crítica (volumen, brillo, rango de precios, edad). Diferencia vs `NumberField`: entrada analógica/visual, feedback inmediato, mejor para rangos amplios. Puede sincronizarse con `NumberField` para entrada precisa.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM (single) -->
<div
  class="btc-slider"
  role="slider"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="50"
  aria-label="Volumen"
  tabindex="0"
>
  <div class="btc-slider__track">
    <div class="btc-slider__track-fill" style="width: 50%;"></div>
  </div>
  <div class="btc-slider__thumb" tabindex="-1" aria-hidden="true">
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <output class="btc-slider__value" aria-hidden="true">50</output>
</div>

<!-- Rango dual (dual thumb) -->
<div
  class="btc-slider btc-slider--range"
  role="group"
  aria-label="Rango de precios"
>
  <div class="btc-slider__track">
    <div class="btc-slider__track-fill" style="left: 20%; width: 60%;"></div>
  </div>
  <div
    class="btc-slider__thumb btc-slider__thumb--min"
    role="slider"
    aria-valuemin="0"
    aria-valuemax="500"
    aria-valuenow="100"
    aria-label="Precio mínimo"
    tabindex="0"
  >
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <div
    class="btc-slider__thumb btc-slider__thumb--max"
    role="slider"
    aria-valuemin="100"
    aria-valuemax="500"
    aria-valuenow="400"
    aria-label="Precio máximo"
    tabindex="0"
  >
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <output class="btc-slider__value btc-slider__value--min" aria-hidden="true"
    >100€</output
  >
  <output class="btc-slider__value btc-slider__value--max" aria-hidden="true"
    >400€</output
  >
</div>
```

| Parte        | Clase BEM                 | Descripción                                                   | Obligatoria |
| ------------ | ------------------------- | ------------------------------------------------------------- | ----------- |
| Root         | `btc-slider`              | Contenedor, `role="slider"` (single) o `role="group"` (range) | ✅          |
| Track        | `btc-slider__track`       | Barra base                                                    | ✅          |
| Track fill   | `btc-slider__track-fill`  | Porción activa (valor/ rango)                                 | ✅          |
| Thumb        | `btc-slider__thumb`       | Mango arrastrable, `role="slider"`                            | ✅          |
| Thumb inner  | `btc-slider__thumb-inner` | Círculo interior (focus ring)                                 | ✅          |
| Value output | `btc-slider__value`       | Valor actual (opcional, `aria-hidden`)                        | ❌          |
| Labels       | `btc-slider__labels`      | Etiquetas min/max/pasos (opcional)                            | ❌          |

---

## Variantes

| Variante      | Descripción                           | Tokens Clave                                      | Cuándo Usar                     |
| ------------- | ------------------------------------- | ------------------------------------------------- | ------------------------------- |
| `default`     | Single thumb, valor único             | `--btc-slider-thumb-size`, `--btc-action-primary` | Volumen, brillo, porcentaje     |
| `range`       | Dual thumb, rango min/max             | `--btc-slider-thumb-size`, `--btc-action-primary` | Filtros precio, rangos fecha    |
| `with-labels` | Etiquetas min/max/pasos bajo track    | `--btc-text-caption`, `--btc-text-muted`          | Valores discretos (1-5, 10-100) |
| `with-output` | Muestra valor actual en tooltip/label | `--btc-bg-raised`, `--btc-text-on-brand`          | Precisión visual necesaria      |
| `discrete`    | Pasos marcados (ticks) en track       | `--btc-slider-tick-size`, `--btc-border-subtle`   | Valores categóricos ordinales   |
| `vertical`    | Orientación vertical                  | `--btc-slider-track-width`                        | Paneles laterales, equalizers   |

---

## Tokens del Componente

```css
/* Track */
--btc-slider-track-height: 4px;
--btc-slider-track-radius: var(--btc-radius-full);
--btc-slider-track-bg: var(--btc-border-subtle);
--btc-slider-track-fill-bg: var(--btc-action-primary);
--btc-slider-track-fill-radius: var(--btc-radius-full);

/* Thumb */
--btc-slider-thumb-size: 20px;
--btc-slider-thumb-border: 2px solid var(--btc-bg-surface);
--btc-slider-thumb-bg: var(--btc-action-primary);
--btc-slider-thumb-shadow: var(--btc-shadow-1);
--btc-slider-thumb-hover-size: 24px;
--btc-slider-thumb-focus-ring: var(--btc-focus-ring-width)
  var(--btc-focus-ring-offset) var(--btc-focus-ring-color);
--btc-slider-thumb-transition: transform var(--btc-duration-fast)
  var(--btc-ease-standard);

/* Ticks (discrete) */
--btc-slider-tick-size: 4px;
--btc-slider-tick-color: var(--btc-border-default);
--btc-slider-tick-active-color: var(--btc-action-primary);

/* Labels */
--btc-slider-label-font-size: var(--btc-text-caption);
--btc-slider-label-color: var(--btc-text-muted);
--btc-slider-label-gap: var(--btc-space-2);

/* Output/Tooltip */
--btc-slider-output-font-size: var(--btc-text-caption);
--btc-slider-output-bg: var(--btc-bg-raised);
--btc-slider-output-color: var(--btc-text-primary);
--btc-slider-output-radius: var(--btc-radius-sm);
--btc-slider-output-padding: var(--btc-space-1) var(--btc-space-2);

/* Estados */
--btc-slider-disabled-opacity: 0.4;
--btc-slider-disabled-track-bg: var(--btc-border-subtle);
--btc-slider-disabled-thumb-bg: var(--btc-text-muted);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Single básico -->
<div
  class="btc-slider"
  id="slider-volumen"
  role="slider"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="50"
  aria-label="Volumen"
  tabindex="0"
  data-min="0"
  data-max="100"
  data-step="1"
  data-value="50"
>
  <div class="btc-slider__track">
    <div class="btc-slider__track-fill" style="width: 50%;"></div>
  </div>
  <div class="btc-slider__thumb" tabindex="-1" aria-hidden="true">
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <output class="btc-slider__value" aria-hidden="true">50</output>
</div>

<!-- Rango con labels -->
<div
  class="btc-slider btc-slider--range btc-slider--with-labels"
  id="slider-precio"
  role="group"
  aria-label="Rango de precios"
  data-min="0"
  data-max="1000"
  data-step="10"
  data-value-min="200"
  data-value-max="800"
>
  <div class="btc-slider__track">
    <div class="btc-slider__track-fill" style="left: 20%; width: 60%;"></div>
  </div>
  <div
    class="btc-slider__thumb btc-slider__thumb--min"
    role="slider"
    aria-valuemin="0"
    aria-valuemax="800"
    aria-valuenow="200"
    aria-label="Precio mínimo"
    tabindex="0"
  >
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <div
    class="btc-slider__thumb btc-slider__thumb--max"
    role="slider"
    aria-valuemin="200"
    aria-valuemax="1000"
    aria-valuenow="800"
    aria-label="Precio máximo"
    tabindex="0"
  >
    <span class="btc-slider__thumb-inner"></span>
  </div>
  <output class="btc-slider__value btc-slider__value--min" aria-hidden="true"
    >200€</output
  >
  <output class="btc-slider__value btc-slider__value--max" aria-hidden="true"
    >800€</output
  >
  <div class="btc-slider__labels">
    <span class="btc-slider__label">0€</span>
    <span class="btc-slider__label">500€</span>
    <span class="btc-slider__label">1000€</span>
  </div>
</div>

<!-- Discreto (pasos) -->
<div
  class="btc-slider btc-slider--discrete"
  data-min="1"
  data-max="5"
  data-step="1"
  data-value="3"
  aria-label="Calificación"
>
  <div class="btc-slider__track">
    <div class="btc-slider__track-fill" style="width: 50%;"></div>
    <!-- Ticks generados por JS -->
    <span class="btc-slider__tick" style="left: 0%;" aria-hidden="true"></span>
    <span class="btc-slider__tick" style="left: 25%;" aria-hidden="true"></span>
    <span class="btc-slider__tick" style="left: 50%;" aria-hidden="true"></span>
    <span class="btc-slider__tick" style="left: 75%;" aria-hidden="true"></span>
    <span
      class="btc-slider__tick"
      style="left: 100%;"
      aria-hidden="true"
    ></span>
  </div>
  <div class="btc-slider__thumb" tabindex="-1" aria-hidden="true">
    <span class="btc-slider__thumb-inner"></span>
  </div>
</div>
```

### Atributos ARIA Requeridos

| Elemento       | Atributo        | Valor                    |
| -------------- | --------------- | ------------------------ |
| Root (single)  | `role`          | `slider`                 |
| Root (range)   | `role`          | `group`                  |
| Thumb (single) | `role`          | `slider` (en root)       |
| Thumb (range)  | `role`          | `slider` (en cada thumb) |
| Thumb          | `aria-valuemin` | Valor mínimo             |
| Thumb          | `aria-valuemax` | Valor máximo             |
| Thumb          | `aria-valuenow` | Valor actual             |
| Thumb          | `aria-label`    | Etiqueta descriptiva     |
| Thumb          | `tabindex`      | `0` (en thumb enfocable) |
| Track fill     | `aria-hidden`   | `true`                   |
| Output         | `aria-hidden`   | `true` (visual only)     |

---

## Estados Visuales

| Estado          | Descripción      | CSS Selector                                              | Tokens                                           |
| --------------- | ---------------- | --------------------------------------------------------- | ------------------------------------------------ |
| Default         | Reposo           | `.btc-slider`                                             | Track border-subtle, fill primary, thumb primary |
| Hover           | Ratón en thumb   | `.btc-slider__thumb:hover`                                | Thumb size 24px, shadow-2                        |
| Focus           | Teclado en thumb | `.btc-slider__thumb:focus-visible`                        | Anillo focus, thumb size 24px                    |
| Active          | Arrastrando      | `.btc-slider__thumb:active, .btc-slider__thumb--dragging` | Thumb size 28px, shadow-3                        |
| Disabled        | Deshabilitado    | `.btc-slider--disabled`                                   | Opacidad 0.4, track muted, thumb muted           |
| Discrete Active | Paso activo      | `.btc-slider__tick--active`                               | Color primary, size mayor                        |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-slider__thumb {
    --btc-slider-thumb-size: 24px; /* Mayor touch target */
  }
  .btc-slider__labels {
    display: none; /* Ocultar labels en móvil estrecho */
  }
}
```

- **Mobile-first:** Thumb 24px en ≤ 480px
- **Touch target:** Thumb ≥ 44×44px área de arrastre (thumb + padding invisible)
- **Vertical:** Track height = 100%, width = 4px

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Track fill ≥ 3:1 vs track bg; thumb ≥ 3:1 vs bg; focus ring ≥ 3:1
- [ ] **Focus visible:** Anillo tokenizado `--btc-focus-ring-*` en thumb
- [ ] **Touch target:** Área de arrastre ≥ 44×44px (thumb + zona invisible)
- [ ] **ARIA:** `role="slider"`/`group`, `aria-valuemin/max/now`, `aria-label`, `tabindex`
- [ ] **Teclado:** `ArrowRight/Up` incrementa, `ArrowLeft/Down` decrementa, `Home` min, `End` max, `PageUp/Down` ×10 step
- [ ] **Reduced motion:** Transiciones thumb respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Slider, [label], [valor], [min] a [max]"; en range "Mínimo [val], Máximo [val]"
- [ ] **Color no solo:** Valor = posición thumb + output numérico; focus = anillo + tamaño

---

## Ejemplos de Uso

### Single con Sincronización NumberField

```html
<div class="btc-box btc-box--flex btc-box--gap-lg btc-box--align-center">
  <div class="btc-box btc-box--flex-1">
    <label class="btc-label" for="slider-precio">Presupuesto</label>
    <div
      class="btc-slider"
      id="slider-precio"
      role="slider"
      aria-valuemin="0"
      aria-valuemax="5000"
      aria-valuenow="1000"
      aria-label="Presupuesto"
      tabindex="0"
      data-min="0"
      data-max="5000"
      data-step="100"
      data-value="1000"
    >
      <div class="btc-slider__track">
        <div class="btc-slider__track-fill" style="width: 20%;"></div>
      </div>
      <div class="btc-slider__thumb" tabindex="-1" aria-hidden="true">
        <span class="btc-slider__thumb-inner"></span>
      </div>
      <output class="btc-slider__value" aria-hidden="true">1.000€</output>
    </div>
  </div>
  <div
    class="btc-number-field btc-number-field--currency"
    style="width: 160px;"
  >
    <input
      type="text"
      class="btc-number-field__input"
      id="input-precio"
      value="1.000€"
      inputmode="decimal"
      min="0"
      max="5000"
      step="100"
      autocomplete="off"
    />
  </div>
</div>

<script>
  const slider = document.getElementById('slider-precio');
  const thumb = slider.querySelector('.btc-slider__thumb');
  const fill = slider.querySelector('.btc-slider__track-fill');
  const output = slider.querySelector('.btc-slider__value');
  const input = document.getElementById('input-precio');

  const min = parseFloat(slider.dataset.min);
  const max = parseFloat(slider.dataset.max);
  const step = parseFloat(slider.dataset.step);

  function updateSlider(val) {
    const pct = ((val - min) / (max - min)) * 100;
    fill.style.width = `${pct}%`;
    thumb.setAttribute('aria-valuenow', val);
    slider.setAttribute('aria-valuenow', val);
    output.textContent = `${val.toLocaleString('es-ES')}€`;
    input.value = `${val.toLocaleString('es-ES')}€`;
  }

  function updateFromInput(val) {
    const num =
      parseFloat(val.replace(/\./g, '').replace(',', '.').replace('€', '')) ||
      0;
    const clamped = Math.max(min, Math.min(max, Math.round(num / step) * step));
    updateSlider(clamped);
  }

  slider.addEventListener('keydown', (e) => {
    let val = parseFloat(slider.getAttribute('aria-valuenow'));
    const stepVal = e.shiftKey ? step * 10 : step;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      val = Math.min(max, val + stepVal);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      val = Math.max(min, val - stepVal);
    }
    if (e.key === 'Home') {
      e.preventDefault();
      val = min;
    }
    if (e.key === 'End') {
      e.preventDefault();
      val = max;
    }
    updateSlider(val);
  });

  let dragging = false;
  thumb.addEventListener('pointerdown', (e) => {
    dragging = true;
    thumb.setPointerCapture(e.pointerId);
    thumb.classList.add('btc-slider__thumb--dragging');
  });
  document.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = slider
      .querySelector('.btc-slider__track')
      .getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const val = Math.round(min + (pct * (max - min)) / step) * step;
    updateSlider(val);
  });
  document.addEventListener('pointerup', () => {
    if (dragging) {
      dragging = false;
      thumb.releasePointerCapture();
      thumb.classList.remove('btc-slider__thumb--dragging');
    }
  });

  input.addEventListener('blur', () => updateFromInput(input.value));
  input.addEventListener('input', () => updateFromInput(input.value));

  updateSlider(parseFloat(slider.dataset.value));
</script>
```

### Rango de Precios (Filtro)

```html
<div
  class="btc-slider btc-slider--range btc-slider--with-labels"
  id="slider-rango"
  role="group"
  aria-label="Rango de precios"
  data-min="0"
  data-max="1000"
  data-step="10"
  data-value-min="100"
  data-value-max="500"
>
  <!-- Track, thumbs, outputs, labels generados por JS -->
</div>

<script>
  // Similar al single pero con dos thumbs
  // thumbMin: aria-valuemax = valorMaxActual
  // thumbMax: aria-valuemin = valorMinActual
  // Validar que no se crucen
</script>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy             | Token v1.0.0 | Nota                                                |
| ----------------------------- | ------------ | --------------------------------------------------- |
| `<input type="range">` custom | `btc-slider` | Componente accesible con dual thumb, labels, output |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/slider.md) — Ejemplos interactivos (ficha #61)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón FormField, NumberField
