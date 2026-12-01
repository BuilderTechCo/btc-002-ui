# DownloadButton

`btc-download-button` — Botón especializado para descarga de archivos con icono, nombre de archivo, tamaño y progreso opcional.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/download-button.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Botón semántico para **descargar un archivo**. Diferencia vs `Button` genérico: expone metadatos del archivo (nombre, tamaño, tipo) y opcionalmente progreso de descarga. Usa `Button` como base (`tone="primary"`, `emphasis="raised"`) + slot para metadatos.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<button class="btc-download-button" type="button">
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-download" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label"><slot>Descargar</slot></span>
    <span class="btc-download-button__meta">
      <span class="btc-download-button__filename"
        ><slot name="filename"
      /></span>
      <span class="btc-download-button__size"><slot name="size" /></span>
    </span>
  </span>
  <span class="btc-download-button__progress" aria-hidden="true" hidden>
    <progress class="btc-progress" value="0" max="100"></progress>
  </span>
</button>
```

| Parte     | Clase BEM                       | Descripción                            | Obligatoria |
| --------- | ------------------------------- | -------------------------------------- | ----------- |
| Root      | `btc-download-button`           | Extiende `btc-btn`, `type="button"`    | ✅          |
| Icono     | `btc-download-button__icon`     | Icono descarga (leading)               | ✅          |
| Contenido | `btc-download-button__content`  | Wrapper label + meta                   | ✅          |
| Label     | `btc-download-button__label`    | Texto principal (slot default)         | ✅          |
| Meta      | `btc-download-button__meta`     | Contenedor filename + size             | ❌          |
| Filename  | `btc-download-button__filename` | Nombre de archivo (slot `filename`)    | ❌          |
| Tamaño    | `btc-download-button__size`     | Tamaño formateado (slot `size`)        | ❌          |
| Progreso  | `btc-download-button__progress` | Barra de progreso (hidden por defecto) | ❌          |

---

## Variantes

| Variante        | Descripción                                    | Tokens Clave                                 | Cuándo Usar                              |
| --------------- | ---------------------------------------------- | -------------------------------------------- | ---------------------------------------- |
| `default`       | Botón primario raised con icono + label        | `--btc-action-primary`, `--btc-btn-raised-*` | Descarga simple                          |
| `with-meta`     | Incluye filename + size debajo del label       | `--btc-text-secondary`, `--btc-text-caption` | Archivos con metadatos conocidos         |
| `with-progress` | Muestra barra de progreso durante descarga     | `--btc-progress-*`, `--btc-action-primary`   | Descargas largas (streaming, zip grande) |
| `compact`       | Solo icono + label (sin meta), altura reducida | `--btc-btn-density-compact`                  | Tablas, listas densas                    |
| `outline`       | Variante outline (menos prominente)            | `--btc-btn-outline-*`                        | Acciones secundarias de descarga         |

---

## Tokens del Componente

```css
/* Hereda todos los tokens de Button + específicos */
--btc-download-button-icon-size: var(--btc-icon-size-md);
--btc-download-button-gap: var(--btc-space-2);
--btc-download-button-meta-gap: var(--btc-space-1);
--btc-download-button-meta-font-size: var(--btc-text-caption);
--btc-download-button-meta-color: var(--btc-text-secondary);
--btc-download-button-progress-height: 4px;
--btc-download-button-progress-bg: var(--btc-bg-raised);
--btc-download-button-progress-fill: var(--btc-action-primary);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Descarga simple -->
<button class="btc-download-button" type="button" onclick="descargar()">
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-download" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label">Descargar informe</span>
  </span>
</button>

<!-- Con metadatos -->
<button
  class="btc-download-button btc-download-button--with-meta"
  type="button"
>
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-file" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label">Informe Q4</span>
    <span class="btc-download-button__meta">
      <span class="btc-download-button__filename">informe-q4-2024.pdf</span>
      <span class="btc-download-button__size">2.4 MB</span>
    </span>
  </span>
</button>

<!-- Con progreso (JS controla value/max y hidden) -->
<button
  class="btc-download-button btc-download-button--with-progress"
  type="button"
  disabled
>
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-download" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label">Descargando...</span>
  </span>
  <span
    class="btc-download-button__progress"
    aria-label="Progreso de descarga: 45%"
  >
    <progress class="btc-progress" value="45" max="100"></progress>
  </span>
</button>
```

### Atributos ARIA Requeridos

| Elemento | Atributo                 | Valor                                  |
| -------- | ------------------------ | -------------------------------------- |
| Button   | `type`                   | `button`                               |
| Button   | `aria-label` / contenido | Label accesible ("Descargar [nombre]") |
| Button   | `aria-busy`              | `true` durante descarga con progreso   |
| Button   | `disabled`               | Durante descarga activa                |
| Progress | `value` / `max`          | Progreso actual / total                |
| Progress | `aria-label`             | "Progreso de descarga: X%"             |

---

## Estados Visuales

| Estado   | Descripción    | CSS Selector                         | Tokens                                                  |
| -------- | -------------- | ------------------------------------ | ------------------------------------------------------- |
| Default  | Reposo         | `.btc-download-button`               | Button primary raised                                   |
| Hover    | Ratón encima   | `.btc-download-button:hover`         | Button hover                                            |
| Focus    | Teclado/foco   | `.btc-download-button:focus-visible` | Button focus ring                                       |
| Active   | Click/press    | `.btc-download-button:active`        | Button pressed                                          |
| Loading  | Descargando    | `.btc-download-button--loading`      | Spinner + disabled, muestra progreso si `with-progress` |
| Disabled | Deshabilitado  | `.btc-download-button:disabled`      | Opacidad 0.4, cursor not-allowed                        |
| Error    | Fallo descarga | `.btc-download-button--error`        | Border `--btc-error`, toast/error state                 |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-download-button--with-meta .btc-download-button__meta {
    display: none; /* Ocultar meta en móvil estrecho */
  }
  .btc-download-button {
    --btc-btn-padding-inline: var(--btc-space-3);
  }
}
```

- **Mobile-first:** Variante `with-meta` oculta meta en ≤ 480px
- **Touch target:** Altura mínima 44px (hereda de Button)

---

## Accesibilidad (Checklist)

- [ ] **Contraste:** Texto/icono ≥ 4.5:1 vs fondo botón; meta ≥ 3:1
- [ ] **Focus visible:** Anillo tokenizado `--btc-focus-ring-*` (hereda Button)
- [ ] **Touch target:** ≥ 44×44px (hereda Button)
- [ ] **ARIA:** `aria-busy` durante descarga, `aria-label` descriptivo, `progress` con label
- [ ] **Teclado:** `Enter`/`Space` activan, `Tab` navega
- [ ] **Reduced motion:** Spinner/progreso respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Botón, Descargar [archivo], [tamaño], [estado]"
- [ ] **Color no solo:** Loading = spinner + texto "Descargando..." + disabled

---

## Ejemplos de Uso

### Descarga Directa (fetch + blob)

```html
<button
  class="btc-download-button btc-download-button--with-meta"
  type="button"
  id="btn-descargar-informe"
>
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-file-text" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label">Informe mensual</span>
    <span class="btc-download-button__meta">
      <span class="btc-download-button__filename">informe-enero-2025.pdf</span>
      <span class="btc-download-button__size">1.8 MB</span>
    </span>
  </span>
</button>

<script>
  document
    .getElementById('btn-descargar-informe')
    .addEventListener('click', async () => {
      const btn = event.currentTarget;
      btn.disabled = true;
      btn.classList.add('btc-download-button--loading');
      btn.setAttribute('aria-busy', 'true');

      try {
        const response = await fetch('/api/informe-enero-2025.pdf');
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'informe-enero-2025.pdf';
        a.click();
        URL.revokeObjectURL(url);
      } catch (e) {
        btn.classList.add('btc-download-button--error');
        // Mostrar toast error
      } finally {
        btn.disabled = false;
        btn.classList.remove('btc-download-button--loading');
        btn.removeAttribute('aria-busy');
      }
    });
</script>
```

### Con Progreso (Streaming)

```html
<button
  class="btc-download-button btc-download-button--with-progress"
  type="button"
  id="btn-descargar-grande"
  disabled
>
  <span class="btc-download-button__icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-download" /></svg>
  </span>
  <span class="btc-download-button__content">
    <span class="btc-download-button__label">Descargando dataset...</span>
  </span>
  <span
    class="btc-download-button__progress"
    aria-label="Progreso de descarga: 0%"
  >
    <progress class="btc-progress" value="0" max="100"></progress>
  </span>
</button>

<script>
  // Usar ReadableStream + progress event para actualizar progress.value
</script>
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy | Token v1.0.0          | Nota                       |
| ----------------- | --------------------- | -------------------------- |
| `.btn--download`  | `btc-download-button` | Nuevo componente semántico |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Botones, Progreso
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/download-button.md) — Ejemplos interactivos (ficha #57)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón Button, Progress
