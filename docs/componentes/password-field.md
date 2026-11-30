# PasswordField

`btc-password-field` — Campo de formulario para contraseñas con toggle de visibilidad, medidor de fortaleza y validación de requisitos.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/password-field.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Entrada segura para **contraseñas** con botón para mostrar/ocultar texto, medidor de fortaleza (entropy/zxcvbn), lista de requisitos (longitud, mayúsculas, números, símbolos), y validación en tiempo real. Extiende `TextField` con funcionalidades específicas de seguridad.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-password-field">
  <label class="btc-label" for="password">Contraseña</label>
  <div class="btc-password-field__wrapper">
    <input
      type="password"
      class="btc-password-field__input"
      id="password"
      name="password"
      autocomplete="new-password"
      aria-describedby="password-hint password-strength password-error"
    />
    <button
      type="button"
      class="btc-password-field__toggle"
      aria-label="Mostrar contraseña"
      aria-pressed="false"
    >
      <span class="btc-password-field__toggle-icon" aria-hidden="true">
        <svg class="btc-icon"><use href="#i-eye" /></svg>
      </span>
      <span
        class="btc-password-field__toggle-icon btc-password-field__toggle-icon--hidden"
        aria-hidden="true"
      >
        <svg class="btc-icon"><use href="#i-eye-off" /></svg>
      </span>
    </button>
  </div>

  <!-- Medidor de fortaleza (opcional) -->
  <div
    class="btc-password-field__strength"
    id="password-strength"
    aria-live="polite"
    hidden
  >
    <div
      class="btc-password-field__strength-bar"
      role="progressbar"
      aria-valuenow="0"
      aria-valuemin="0"
      aria-valuemax="4"
      aria-label="Fortaleza de contraseña"
    >
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
    </div>
    <span class="btc-password-field__strength-label">Muy débil</span>
  </div>

  <!-- Requisitos (opcional) -->
  <ul
    class="btc-password-field__requirements"
    aria-label="Requisitos de contraseña"
  >
    <li
      class="btc-password-field__requirement"
      data-req="length"
      aria-label="Mínimo 8 caracteres: no cumplido"
    >
      <svg class="btc-icon"><use href="#i-x" /></svg>
      <span>Mínimo 8 caracteres</span>
    </li>
    <li
      class="btc-password-field__requirement"
      data-req="uppercase"
      aria-label="Una mayúscula: no cumplido"
    >
      <svg class="btc-icon"><use href="#i-x" /></svg>
      <span>Una mayúscula</span>
    </li>
    <li
      class="btc-password-field__requirement"
      data-req="number"
      aria-label="Un número: no cumplido"
    >
      <svg class="btc-icon"><use href="#i-x" /></svg>
      <span>Un número</span>
    </li>
    <li
      class="btc-password-field__requirement"
      data-req="symbol"
      aria-label="Un símbolo: no cumplido"
    >
      <svg class="btc-icon"><use href="#i-x" /></svg>
      <span>Un símbolo</span>
    </li>
  </ul>

  <span id="password-hint" class="btc-hint"
    >Mín. 8 caracteres, mayúscula, número, símbolo</span
  >
  <span id="password-error" class="btc-error" aria-live="polite" hidden></span>
</div>
```

| Parte             | Clase BEM                                 | Descripción                                      | Obligatoria |
| ----------------- | ----------------------------------------- | ------------------------------------------------ | ----------- |
| Root              | `btc-password-field`                      | Contenedor completo                              | ✅          |
| Label             | `btc-label`                               | Label asociado                                   | ✅          |
| Wrapper           | `btc-password-field__wrapper`             | Input + toggle (flex)                            | ✅          |
| Input             | `btc-password-field__input`               | `type="password"`, `autocomplete="new-password"` | ✅          |
| Toggle            | `btc-password-field__toggle`              | Botón show/hide, `aria-pressed`                  | ✅          |
| Icono ojo         | `btc-password-field__toggle-icon`         | Icono ojo (visible)                              | ✅          |
| Icono ojo tachado | `btc-password-field__toggle-icon--hidden` | Icono ojo tachado (oculto)                       | ✅          |
| Strength          | `btc-password-field__strength`            | Contenedor medidor                               | ❌          |
| Bar               | `btc-password-field__strength-bar`        | Barra segmentada (progressbar)                   | ❌          |
| Segment           | `btc-password-field__strength-segment`    | Cada segmento (25%)                              | ❌          |
| Label strength    | `btc-password-field__strength-label`      | Texto "Débil/Media/Fuerte"                       | ❌          |
| Requirements      | `btc-password-field__requirements`        | Lista `<ul>` de requisitos                       | ❌          |
| Requirement       | `btc-password-field__requirement`         | Item individual con icono check/x                | ❌          |
| Hint/Error        | `btc-hint` / `btc-error`                  | Textos ayuda/validación                          | ❌          |

---

## Variantes

| Variante            | Descripción                             | Tokens Clave                                    | Cuándo Usar                         |
| ------------------- | --------------------------------------- | ----------------------------------------------- | ----------------------------------- |
| `default`           | Input + toggle básico                   | `--btc-btn-size-sm`                             | Login simple                        |
| `with-strength`     | Incluye medidor de fortaleza            | `--btc-success`, `--btc-warning`, `--btc-error` | Registro, cambio contraseña         |
| `with-requirements` | Lista de requisitos checkables          | `--btc-success`, `--btc-text-muted`             | Registro, onboarding                |
| `full`              | Strength + requirements + hint          | Todos los anteriores                            | Formularios críticos (banca, admin) |
| `compact`           | Solo input + toggle (sin label externo) | `--btc-btn-size-xs`                             | Tablas, modales densos              |

---

## Tokens del Componente

```css
/* Wrapper */
--btc-password-field-wrapper-gap: 0;
--btc-password-field-toggle-size: var(--btc-btn-size-sm); /* 32px */
--btc-password-field-toggle-width: 40px;
--btc-password-field-toggle-bg: transparent;
--btc-password-field-toggle-hover-bg: var(--btc-bg-raised);
--btc-password-field-toggle-icon-size: var(--btc-icon-size-sm);
--btc-password-field-toggle-icon-color: var(--btc-text-secondary);
--btc-password-field-toggle-icon-active-color: var(--btc-text-primary);

/* Strength bar */
--btc-password-field-strength-gap: var(--btc-space-2);
--btc-password-field-strength-height: 6px;
--btc-password-field-strength-radius: var(--btc-radius-full);
--btc-password-field-strength-bg: var(--btc-bg-raised);
--btc-password-field-strength-segment-gap: 2px;
--btc-password-field-strength-very-weak: var(--btc-error);
--btc-password-field-strength-weak: var(--btc-warning);
--btc-password-field-strength-fair: var(--btc-info);
--btc-password-field-strength-good: var(--btc-success);
--btc-password-field-strength-strong: var(--btc-success);

/* Requirements */
--btc-password-field-req-gap: var(--btc-space-2);
--btc-password-field-req-font-size: var(--btc-text-caption);
--btc-password-field-req-icon-size: var(--btc-icon-size-xs);
--btc-password-field-req-unmet-color: var(--btc-text-muted);
--btc-password-field-req-unmet-icon: var(--btc-text-muted);
--btc-password-field-req-met-color: var(--btc-success);
--btc-password-field-req-met-icon: var(--btc-success);

/* Estados */
--btc-password-field-input-padding-inline-end: calc(
  var(--btc-space-3) + var(--btc-password-field-toggle-width)
);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Completo (registro) -->
<div class="btc-password-field btc-password-field--full" id="field-password">
  <label class="btc-label" for="password">Contraseña</label>
  <div class="btc-password-field__wrapper">
    <input
      type="password"
      class="btc-password-field__input"
      id="password"
      name="password"
      autocomplete="new-password"
      aria-describedby="password-hint password-strength password-error"
    />
    <button
      type="button"
      class="btc-password-field__toggle"
      aria-label="Mostrar contraseña"
      aria-pressed="false"
    >
      <span class="btc-password-field__toggle-icon" aria-hidden="true">
        <svg class="btc-icon"><use href="#i-eye" /></svg>
      </span>
      <span
        class="btc-password-field__toggle-icon btc-password-field__toggle-icon--hidden"
        aria-hidden="true"
      >
        <svg class="btc-icon"><use href="#i-eye-off" /></svg>
      </span>
    </button>
  </div>

  <div
    class="btc-password-field__strength"
    id="password-strength"
    aria-live="polite"
  >
    <div
      class="btc-password-field__strength-bar"
      role="progressbar"
      aria-valuenow="0"
      aria-valuemin="0"
      aria-valuemax="4"
      aria-label="Fortaleza de contraseña"
    >
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
      <span class="btc-password-field__strength-segment"></span>
    </div>
    <span class="btc-password-field__strength-label">Muy débil</span>
  </div>

  <ul
    class="btc-password-field__requirements"
    aria-label="Requisitos de contraseña"
  >
    <li class="btc-password-field__requirement" data-req="length">
      <svg class="btc-icon"><use href="#i-x" /></svg
      ><span>Mínimo 8 caracteres</span>
    </li>
    <li class="btc-password-field__requirement" data-req="uppercase">
      <svg class="btc-icon"><use href="#i-x" /></svg><span>Una mayúscula</span>
    </li>
    <li class="btc-password-field__requirement" data-req="number">
      <svg class="btc-icon"><use href="#i-x" /></svg><span>Un número</span>
    </li>
    <li class="btc-password-field__requirement" data-req="symbol">
      <svg class="btc-icon"><use href="#i-x" /></svg><span>Un símbolo</span>
    </li>
  </ul>

  <span id="password-hint" class="btc-hint"
    >Mín. 8 caracteres, mayúscula, número, símbolo</span
  >
  <span id="password-error" class="btc-error" aria-live="polite" hidden></span>
</div>
```

### Atributos ARIA Requeridos

| Elemento     | Atributo           | Valor                                                  |
| ------------ | ------------------ | ------------------------------------------------------ |
| Input        | `type`             | `password` (cambia a `text` al toggle)                 |
| Input        | `autocomplete`     | `new-password` (registro) / `current-password` (login) |
| Input        | `aria-describedby` | IDs de hint + strength + error                         |
| Toggle       | `type`             | `button`                                               |
| Toggle       | `aria-label`       | "Mostrar contraseña" / "Ocultar contraseña"            |
| Toggle       | `aria-pressed`     | `true` (visible) / `false` (oculto)                    |
| Strength bar | `role`             | `progressbar`                                          |
| Strength bar | `aria-valuenow`    | `0-4` (nivel)                                          |
| Strength bar | `aria-valuemin`    | `0`                                                    |
| Strength bar | `aria-valuemax`    | `4`                                                    |
| Requirements | `aria-label`       | "Requisitos de contraseña"                             |

---

## Estados Visuales

| Estado              | Descripción              | CSS Selector                                              | Tokens                                      |
| ------------------- | ------------------------ | --------------------------------------------------------- | ------------------------------------------- |
| Default             | Reposo, oculto           | `.btc-password-field__wrapper`                            | Border default                              |
| Hover               | Ratón en wrapper         | `.btc-password-field__wrapper:hover`                      | Border strong                               |
| Focus               | Teclado en input         | `.btc-password-field__input:focus-visible`                | Anillo focus, border focus                  |
| Focus Within        | Foco en cualquier parte  | `.btc-password-field:focus-within`                        | Anillo en wrapper                           |
| Visible             | Contraseña mostrada      | `.btc-password-field__input[type="text"]`                 | Toggle `aria-pressed="true"`, icono eye-off |
| Strength: Very Weak | 0-1 requisitos           | `.btc-password-field__strength-bar[data-level="0"]`       | Segment 0: error                            |
| Strength: Weak      | 2 requisitos             | `.btc-password-field__strength-bar[data-level="1"]`       | Segments 0-1: warning                       |
| Strength: Fair      | 3 requisitos             | `.btc-password-field__strength-bar[data-level="2"]`       | Segments 0-2: info                          |
| Strength: Good      | 4 requisitos             | `.btc-password-field__strength-bar[data-level="3"]`       | Segments 0-3: success                       |
| Strength: Strong    | 4+ requisitos + longitud | `.btc-password-field__strength-bar[data-level="4"]`       | Todos segments: success                     |
| Requirement Met     | Requisito cumplido       | `.btc-password-field__requirement--met`                   | Icono check, color success                  |
| Requirement Unmet   | Requisito no cumplido    | `.btc-password-field__requirement`                        | Icono x, color muted                        |
| Error               | Validación fallida       | `.btc-password-field--error .btc-password-field__wrapper` | Border error                                |
| Disabled            | Deshabilitado            | `.btc-password-field__input:disabled`                     | Opacidad 0.4, toggle disabled               |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-password-field__requirements {
    grid-template-columns: repeat(2, 1fr); /* 2 columnas en móvil */
  }
  .btc-password-field__strength-bar {
    --btc-password-field-strength-height: 8px; /* Mayor touch target */
  }
}
```

- **Mobile-first:** Requirements en grid 2×2 en ≤ 480px
- **Touch target:** Toggle ≥ 44×44px

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Input border ≥ 3:1; toggle icon ≥ 3:1; strength segments ≥ 3:1 vs bg; requirement icons ≥ 3:1
- [ ] **Focus visible:** Anillo tokenizado en input + wrapper focus-within
- [ ] **Touch target:** Toggle ≥ 44×44px
- [ ] **ARIA:** `aria-pressed` en toggle, `role="progressbar"` en strength, `aria-live="polite"` en strength label, requisitos con estado
- [ ] **Teclado:** `Tab` a input, `Tab` a toggle, `Enter`/`Space` alterna visibilidad
- [ ] **Reduced motion:** Transiciones strength bar respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Campo contraseña, [label], [valor oculto/mostrado], [fortaleza], [requisitos cumplidos]"; toggle anuncia "Mostrar/Ocultar contraseña"
- [ ] **Color no solo:** Strength = segmentos coloreados + label texto; requirements = icono check/x + color; toggle = icono ojo/ojo-tachado + aria-pressed

---

## Ejemplos de Uso

### Completo con zxcvbn (fortaleza real)

```html
<div class="btc-password-field btc-password-field--full" id="field-pwd">
  <!-- HTML como arriba -->
</div>

<script type="module">
  import zxcvbn from 'zxcvbn';

  const field = document.getElementById('field-pwd');
  const input = field.querySelector('.btc-password-field__input');
  const toggle = field.querySelector('.btc-password-field__toggle');
  const strengthBar = field.querySelector('.btc-password-field__strength-bar');
  const strengthLabel = field.querySelector(
    '.btc-password-field__strength-label',
  );
  const requirements = field.querySelectorAll(
    '.btc-password-field__requirement',
  );

  const REQS = {
    length: (v) => v.length >= 8,
    uppercase: (v) => /[A-Z]/.test(v),
    number: (v) => /\d/.test(v),
    symbol: (v) => /[^A-Za-z0-9]/.test(v),
  };

  const LABELS = {
    0: 'Muy débil',
    1: 'Débil',
    2: 'Media',
    3: 'Fuerte',
    4: 'Muy fuerte',
  };

  input.addEventListener('input', () => {
    const val = input.value;

    // Actualizar requisitos
    Object.entries(REQS).forEach(([key, fn]) => {
      const li = field.querySelector(`[data-req="${key}"]`);
      const met = fn(val);
      li.classList.toggle('btc-password-field__requirement--met', met);
      li.querySelector('svg use').setAttribute(
        'href',
        met ? '#i-check' : '#i-x',
      );
      li.setAttribute(
        'aria-label',
        li.querySelector('span').textContent +
          ': ' +
          (met ? 'cumplido' : 'no cumplido'),
      );
    });

    // Fortaleza zxcvbn
    const result = zxcvbn(val);
    const level = result.score; // 0-4
    strengthBar.setAttribute('aria-valuenow', level);
    strengthBar.dataset.level = level;
    strengthLabel.textContent = LABELS[level];

    // Colorear segmentos
    strengthBar
      .querySelectorAll('.btc-password-field__strength-segment')
      .forEach((seg, i) => {
        seg.style.backgroundColor =
          i <= level
            ? getComputedStyle(document.documentElement).getPropertyValue(
                `--btc-password-field-strength-${['very-weak', 'weak', 'fair', 'good'][i] || 'strong'}`,
              )
            : 'transparent';
      });
  });

  toggle.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggle.setAttribute(
      'aria-label',
      isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña',
    );
    toggle.setAttribute('aria-pressed', isPassword);
  });
</script>
```

### Login Simple (solo toggle)

```html
<div class="btc-password-field">
  <label class="btc-label" for="pwd-login">Contraseña</label>
  <div class="btc-password-field__wrapper">
    <input
      type="password"
      class="btc-password-field__input"
      id="pwd-login"
      name="password"
      autocomplete="current-password"
    />
    <button
      type="button"
      class="btc-password-field__toggle"
      aria-label="Mostrar contraseña"
      aria-pressed="false"
    >
      <span class="btc-password-field__toggle-icon"
        ><svg class="btc-icon"><use href="#i-eye" /></svg
      ></span>
      <span
        class="btc-password-field__toggle-icon btc-password-field__toggle-icon--hidden"
        ><svg class="btc-icon"><use href="#i-eye-off" /></svg
      ></span>
    </button>
  </div>
</div>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy                           | Token v1.0.0         | Nota                                          |
| ------------------------------------------- | -------------------- | --------------------------------------------- |
| `TextField type="password"` + toggle custom | `btc-password-field` | Componente dedicado con strength/requirements |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/password-field.md) — Ejemplos interactivos (ficha #60)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón FormField
