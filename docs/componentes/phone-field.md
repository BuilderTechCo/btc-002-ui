# PhoneField

`btc-phone-field` — Campo de formulario para números de teléfono con selector de país, formateo automático, validación E.164 y auto-detección de país por IP/locale.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/phone-field.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Entrada especializada para **números de teléfono internacionales** con: selector de país (bandera + código ISO + prefijo), formateo en tiempo real según patrón del país, validación libphonenumber, auto-detección de país, y normalización a formato E.164 para backend. Diferencia vs `TextField` + `Select`: UX integrada, formateo visual mientras se escribe, validación real de número posible/válido.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-phone-field">
  <label class="btc-label" for="telefono">Teléfono</label>
  <div class="btc-phone-field__wrapper">
    <!-- Selector de país -->
    <div
      class="btc-phone-field__country"
      role="combobox"
      aria-expanded="false"
      aria-haspopup="listbox"
      aria-label="Código de país"
      tabindex="0"
    >
      <button
        type="button"
        class="btc-phone-field__country-btn"
        aria-label="Seleccionar país"
      >
        <span class="btc-phone-field__flag" aria-hidden="true" data-flag="es"
          >🇪🇸</span
        >
        <span class="btc-phone-field__dial-code">+34</span>
        <svg class="btc-icon btc-phone-field__chevron" aria-hidden="true">
          <use href="#i-chevron-down" />
        </svg>
      </button>
      <ul class="btc-phone-field__country-list" role="listbox" hidden>
        <!-- Opciones generadas por JS: <li role="option" data-iso="es" data-dial="+34">🇪🇸 España (+34)</li> -->
      </ul>
    </div>

    <span class="btc-phone-field__separator" aria-hidden="true">|</span>

    <!-- Input número nacional -->
    <input
      type="tel"
      class="btc-phone-field__input"
      id="telefono"
      name="telefono"
      inputmode="tel"
      autocomplete="tel"
      placeholder="600 000 000"
      aria-describedby="telefono-hint telefono-error"
      aria-invalid="false"
    />
  </div>

  <!-- Valor E.164 oculto para envío -->
  <input
    type="hidden"
    name="telefono_e164"
    class="btc-phone-field__e164"
    value=""
  />

  <span id="telefono-hint" class="btc-hint">Formato: 600 000 000</span>
  <span id="telefono-error" class="btc-error" aria-live="polite" hidden></span>
</div>
```

| Parte        | Clase BEM                       | Descripción                                     | Obligatoria |
| ------------ | ------------------------------- | ----------------------------------------------- | ----------- |
| Root         | `btc-phone-field`               | Contenedor completo                             | ✅          |
| Label        | `btc-label`                     | Label asociado                                  | ✅          |
| Wrapper      | `btc-phone-field__wrapper`      | Country selector + input (flex)                 | ✅          |
| Country      | `btc-phone-field__country`      | Combobox custom para país                       | ✅          |
| Country btn  | `btc-phone-field__country-btn`  | Botón trigger (bandera + código + chevron)      | ✅          |
| Flag         | `btc-phone-field__flag`         | Emoji bandera o SVG                             | ✅          |
| Dial code    | `btc-phone-field__dial-code`    | Prefijo internacional (+34)                     | ✅          |
| Chevron      | `btc-phone-field__chevron`      | Icono dropdown                                  | ✅          |
| Country list | `btc-phone-field__country-list` | `<ul role="listbox">` opciones                  | ✅          |
| Separator    | `btc-phone-field__separator`    | Divisor visual                                  | ✅          |
| Input        | `btc-phone-field__input`        | `type="tel"`, número nacional formateado        | ✅          |
| E.164 hidden | `btc-phone-field__e164`         | `type="hidden"`, valor normalizado para backend | ✅          |
| Hint/Error   | `btc-hint` / `btc-error`        | Textos ayuda/validación                         | ❌          |

---

## Variantes

| Variante      | Descripción                      | Tokens Clave                                           | Cuándo Usar                     |
| ------------- | -------------------------------- | ------------------------------------------------------ | ------------------------------- |
| `default`     | Selector país + input nacional   | `--btc-phone-field-country-width`, `--btc-btn-size-sm` | Formularios generales           |
| `compact`     | Solo input (país fijo/oculto)    | `--btc-phone-field-country-width: 0`                   | País conocido, espacio limitado |
| `with-flags`  | Banderas SVG en lista (no emoji) | `--btc-phone-field-flag-size`                          | Consistencia visual, sin emoji  |
| `auto-detect` | Geo-IP/locale para país inicial  | `--btc-phone-field-auto-detect`                        | Primera visita, onboarding      |

---

## Tokens del Componente

```css
/* Wrapper */
--btc-phone-field-wrapper-gap: 0;
--btc-phone-field-country-width: 100px; /* Ancho fijo selector país */
--btc-phone-field-country-min-width: 80px;
--btc-phone-field-separator-width: 1px;
--btc-phone-field-separator-color: var(--btc-border-default);

/* Country button */
--btc-phone-field-country-btn-padding: var(--btc-space-2) var(--btc-space-3);
--btc-phone-field-country-btn-bg: var(--btc-bg-raised);
--btc-phone-field-country-btn-border: var(--btc-border-default);
--btc-phone-field-country-btn-hover-bg: var(--btc-bg-surface);
--btc-phone-field-country-btn-focus-ring: var(--btc-focus-ring-width)
  var(--btc-focus-ring-offset) var(--btc-focus-ring-color);
--btc-phone-field-flag-size: 1.25em; /* Emoji size */
--btc-phone-field-dial-code-font-size: var(--btc-text-body);
--btc-phone-field-dial-code-font-weight: var(--btc-font-weight-medium);
--btc-phone-field-chevron-size: var(--btc-icon-size-sm);

/* Country list (dropdown) */
--btc-phone-field-list-max-height: 240px;
--btc-phone-field-list-bg: var(--btc-bg-surface);
--btc-phone-field-list-border: var(--btc-border-default);
--btc-phone-field-list-radius: var(--btc-radius-md);
--btc-phone-field-list-shadow: var(--btc-shadow-2);
--btc-phone-field-option-padding: var(--btc-space-2) var(--btc-space-3);
--btc-phone-field-option-font-size: var(--btc-text-body);
--btc-phone-field-option-hover-bg: var(--btc-bg-raised);
--btc-phone-field-option-selected-bg: var(--btc-action-primary-outline-bg);
--btc-phone-field-option-flag-size: 1.25em;
--btc-phone-field-option-gap: var(--btc-space-2);

/* Input */
--btc-phone-field-input-flex: 1;
--btc-phone-field-input-placeholder-color: var(--btc-text-muted);

/* Estados */
--btc-phone-field-wrapper-focus-border: var(--btc-border-focus);
--btc-phone-field-wrapper-error-border: var(--btc-error);
--btc-phone-field-wrapper-error-bg: var(--btc-error-bg);
--btc-phone-field-disabled-opacity: 0.4;
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Estándar con auto-detección -->
<div class="btc-phone-field" id="field-phone" data-auto-detect="true">
  <label class="btc-label" for="phone">Teléfono móvil</label>
  <div class="btc-phone-field__wrapper">
    <div
      class="btc-phone-field__country"
      role="combobox"
      aria-expanded="false"
      aria-haspopup="listbox"
      aria-label="Código de país"
      tabindex="0"
    >
      <button
        type="button"
        class="btc-phone-field__country-btn"
        aria-label="Seleccionar país"
      >
        <span class="btc-phone-field__flag" aria-hidden="true" data-flag="es"
          >🇪🇸</span
        >
        <span class="btc-phone-field__dial-code">+34</span>
        <svg class="btc-icon btc-phone-field__chevron" aria-hidden="true">
          <use href="#i-chevron-down" />
        </svg>
      </button>
      <ul class="btc-phone-field__country-list" role="listbox" hidden>
        <!-- Opciones inyectadas por JS (libphonenumber metadata) -->
      </ul>
    </div>
    <span class="btc-phone-field__separator" aria-hidden="true">|</span>
    <input
      type="tel"
      class="btc-phone-field__input"
      id="phone"
      name="phone"
      inputmode="tel"
      autocomplete="tel"
      placeholder="600 000 000"
      aria-describedby="phone-hint phone-error"
    />
  </div>
  <input
    type="hidden"
    name="phone_e164"
    class="btc-phone-field__e164"
    value=""
  />
  <span id="phone-hint" class="btc-hint">Formato español: 600 000 000</span>
  <span id="phone-error" class="btc-error" aria-live="polite" hidden></span>
</div>

<!-- Compacto (país fijo España) -->
<div class="btc-phone-field btc-phone-field--compact" data-country="es">
  <label class="btc-label" for="phone-es">Teléfono</label>
  <div class="btc-phone-field__wrapper">
    <input
      type="tel"
      class="btc-phone-field__input"
      id="phone-es"
      name="phone"
      inputmode="tel"
      autocomplete="tel"
      placeholder="600 000 000"
      data-country="es"
    />
  </div>
  <input
    type="hidden"
    name="phone_e164"
    class="btc-phone-field__e164"
    value=""
  />
</div>
```

### Atributos ARIA Requeridos

| Elemento       | Atributo           | Valor                        |
| -------------- | ------------------ | ---------------------------- |
| Country        | `role`             | `combobox`                   |
| Country        | `aria-expanded`    | `true`/`false`               |
| Country        | `aria-haspopup`    | `listbox`                    |
| Country        | `aria-label`       | "Código de país"             |
| Country btn    | `type`             | `button`                     |
| Country list   | `role`             | `listbox`                    |
| Country option | `role`             | `option`                     |
| Country option | `aria-selected`    | `true`/`false`               |
| Country option | `data-iso`         | Código ISO-2 (es, us, fr...) |
| Country option | `data-dial`        | Prefijo (+34, +1, +33...)    |
| Input          | `type`             | `tel`                        |
| Input          | `inputmode`        | `tel`                        |
| Input          | `autocomplete`     | `tel`                        |
| Input          | `aria-describedby` | hint + error                 |
| Hidden E.164   | `type`             | `hidden`                     |

---

## Estados Visuales

| Estado       | Descripción                | CSS Selector                                        | Tokens                                    |
| ------------ | -------------------------- | --------------------------------------------------- | ----------------------------------------- |
| Default      | Reposo                     | `.btc-phone-field__wrapper`                         | Border default, country bg raised         |
| Hover        | Ratón en wrapper           | `.btc-phone-field__wrapper:hover`                   | Border strong                             |
| Focus        | Teclado en input o country | `.btc-phone-field:focus-within`                     | Border focus, anillo en elemento enfocado |
| Country Open | Dropdown abierto           | `.btc-phone-field__country--open`                   | List visible, chevron rotado              |
| Valid        | Número válido              | `.btc-phone-field--valid`                           | Sin estilos extra (opcional: icono check) |
| Invalid      | Número inválido            | `.btc-phone-field--error .btc-phone-field__wrapper` | Border error, bg error-bg                 |
| Disabled     | Deshabilitado              | `.btc-phone-field--disabled`                        | Opacidad 0.4, pointer-events none         |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-phone-field__wrapper {
    flex-direction: column;
    --btc-phone-field-wrapper-gap: var(--btc-space-2);
  }
  .btc-phone-field__country {
    width: 100%;
    --btc-phone-field-country-width: auto;
  }
  .btc-phone-field__separator {
    display: none;
  }
  .btc-phone-field__country-list {
    width: 100%;
  }
}
```

- **Mobile-first:** ≤ 480px apila country encima de input, ancho completo
- **Touch target:** Country button ≥ 44×44px; opciones list ≥ 44px altura

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Country button border ≥ 3:1; input border ≥ 3:1; list options ≥ 4.5:1
- [ ] **Focus visible:** Anillo tokenizado en country button e input; focus-within en wrapper
- [ ] **Touch target:** Country button, list options ≥ 44×44px
- [ ] **ARIA:** Combobox pattern completo (`role="combobox"`, `aria-expanded`, `aria-haspopup`, `role="listbox"`, `role="option"`, `aria-selected`)
- [ ] **Teclado:** `Tab` a country, `Enter`/`Space` abre lista, `ArrowUp/Down` navega, `Enter` selecciona, `Escape` cierra, `Tab` a input
- [ ] **Reduced motion:** Dropdown open/close respeta `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Combo box, Código de país, [país actual], [lista países]"; input anuncia "Campo teléfono, [valor formateado], [hint]"
- [ ] **Color no solo:** Error = border + texto; válido = icono check opcional + ausencia error

---

## Ejemplos de Uso

### Completo con libphonenumber-js

```html
<div class="btc-phone-field" id="field-phone" data-auto-detect="true">
  <!-- HTML como arriba -->
</div>

<script type="module">
  import { parsePhoneNumberFromString, getCountries, CountryCode } from 'libphonenumber-js';
  import { AsYouType } from 'libphonenumber-js';

  const field = document.getElementById('field-phone');
  const countryBtn = field.querySelector('.btc-phone-field__country-btn');
  const countryList = field.querySelector('.btc-phone-field__country-list');
  const flagEl = field.querySelector('.btc-phone-field__flag');
  const dialCodeEl = field.querySelector('.btc-phone-field__dial-code');
  const input = field.querySelector('.btc-phone-field__input');
  const e164Input = field.querySelector('.btc-phone-field__e164');
  const hintEl = field.querySelector('.btc-hint');
  const errorEl = field.querySelector('.btc-error');

  let currentCountry = 'ES'; // ISO-2 uppercase
  let asYouType = new AsYouType(currentCountry);

  // Cargar lista de países (top 20 + resto)
  const commonCountries = ['ES', 'US', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'BO', 'PY', 'UY', 'CR', 'PA', 'DO', 'PR', 'CU', 'GT', 'HN', 'SV', 'NI'];
  const allCountries = getCountries();

  function renderCountryList() {
    countryList.innerHTML = '';
    [...commonCountries, ...allCountries.filter(c => !commonCountries.includes(c))].forEach(iso => {
      const li = document.createElement('li');
      li.role = 'option';
      li.dataset.iso = iso;
      li.dataset.dial = '+' + getCountryCallingCode(iso);
      li.setAttribute('aria-selected', iso === currentCountry);
      li.innerHTML = `<span class="btc-phone-field__option-flag" aria-hidden="true">${getFlagEmoji(iso)}</span> <span>${getCountryName(iso)}</span> <span class="btc-phone-field__option-dial">+${getCountryCallingCode(iso)}</span>`;
      li.addEventListener('click', () => selectCountry(iso));
      countryList.appendChild(li);
    });
  }

  function selectCountry(iso) {
    currentCountry = iso;
    const dial = '+' + getCountryCallingCode(iso);
    flagEl.textContent = getFlagEmoji(iso);
    flagEl.dataset.flag = iso.toLowerCase();
    dialCodeEl.textContent = dial;
    asYouType = new AsYouType(iso);
    input.placeholder = asYouType.input('') || 'Número nacional';
    hintEl.textContent = `Formato ${getCountryName(iso)}: ${asYouType.input('123456789').replace(/\d/g, '9')}`;
    validateInput();
    closeDropdown();
    updateE164();
  }

  function getCountryCallingCode(iso) {
    try { return parsePhoneNumberFromString('+1', iso as CountryCode)?.countryCallingCode || '1'; } catch { return '1'; }
  }

  function getFlagEmoji(iso) {
    return iso.toUpperCase().replace(/./g, c => String.fromCodePoint(c.charCodeAt(0) + 127397));
  }

  function getCountryName(iso) {
    const names = { ES: 'España', US: 'Estados Unidos', MX: 'México', AR: 'Argentina', CO: 'Colombia' };
    return names[iso] || iso;
  }

  let dropdownOpen = false;
  function toggleDropdown() {
    dropdownOpen = !dropdownOpen;
    countryBtn.setAttribute('aria-expanded', dropdownOpen);
    countryList.hidden = !dropdownOpen;
    countryBtn.querySelector('.btc-phone-field__chevron').style.transform = dropdownOpen ? 'rotate(180deg)' : '';
  }
  function closeDropdown() { dropdownOpen = false; countryBtn.setAttribute('aria-expanded', 'false'); countryList.hidden = true; countryBtn.querySelector('.btc-phone-field__chevron').style.transform = ''; }

  countryBtn.addEventListener('click', toggleDropdown);
  countryBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDropdown(); }
    if (e.key === 'Escape') closeDropdown();
  });
  document.addEventListener('click', (e) => { if (!field.contains(e.target)) closeDropdown(); });

  input.addEventListener('input', (e) => {
    const formatted = asYouType.input(e.target.value);
    e.target.value = formatted;
    validateInput();
    updateE164();
  });

  input.addEventListener('blur', () => {
    validateInput(true);
  });

  function validateInput(showError = false) {
    const phone = parsePhoneNumberFromString(input.value, currentCountry as CountryCode);
    const valid = phone && phone.isValid();
    const possible = phone && phone.isPossible();

    field.classList.toggle('btc-phone-field--error', !valid && input.value.length > 0);
    errorEl.hidden = valid || input.value.length === 0;
    if (!valid && input.value.length > 0) {
      errorEl.textContent = possible ? 'Número inválido para este país' : 'Número incompleto';
    }
    input.setAttribute('aria-invalid', (!valid && input.value.length > 0).toString());
  }

  function updateE164() {
    const phone = parsePhoneNumberFromString(input.value, currentCountry as CountryCode);
    e164Input.value = phone && phone.isValid() ? phone.number : '';
  }

  // Auto-detección por locale
  if (field.dataset.autoDetect === 'true') {
    const userLocale = navigator.language.split('-')[1] || 'ES';
    if (allCountries.includes(userLocale.toUpperCase())) {
      selectCountry(userLocale.toUpperCase());
    }
  }

  renderCountryList();
</script>
```

### Solo Validación E.164 (Backend)

```html
<!-- El input hidden .btc-phone-field__e164 se envía automáticamente con el form -->
<form action="/api/registrar" method="POST">
  <div class="btc-phone-field" data-auto-detect="true">
    <!-- ... -->
  </div>
  <button type="submit" class="btc-btn btc-btn--primary">Registrar</button>
</form>

<!-- Backend recibe: phone_e164="+34600000000" (formato E.164 listo para BD) -->
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy                      | Token v1.0.0      | Nota                                                        |
| -------------------------------------- | ----------------- | ----------------------------------------------------------- |
| `TextField type="tel"` + `Select` país | `btc-phone-field` | Componente integrado con libphonenumber, E.164, auto-detect |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/phone-field.md) — Ejemplos interactivos (ficha #63)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón FormField, Combobox
- libphonenumber-js: https://github.com/catamphetamine/libphonenumber-js
