# FileUpload

`btc-file-upload` — Componente de formulario para subida de archivos con drag & drop, vista previa, validación y progreso.

---

## Estado

- [ ] Diseño aprobado
- [ ] Tokens definidos en `tokens.css`
- [ ] Implementado en `globals.css` (@layer components)
- [x] Documentado en el portal (`website/docs/componentes/file-upload.md`)
- [ ] Verificación visual de la ficha — _opcional, según el equipo_
- [ ] Accesibilidad validada (WCAG AA, focus, ARIA)

---

## Propósito

Permite al usuario **seleccionar y subir uno o varios archivos**. Combina input nativo `type="file"` (accesibilidad base) con zona de drag & drop, vista previa de archivos seleccionados, validación de tipo/tamaño, y barra de progreso de subida. Diferencia vs `FileInput` simple: soporta múltiples, preview, validación cliente, y UX de drag & drop.

---

## Anatomía

```html
<!-- Estructura interna con clases BEM -->
<div class="btc-file-upload">
  <div
    class="btc-file-upload__dropzone"
    role="button"
    tabindex="0"
    aria-label="Subir archivos"
  >
    <input type="file" class="btc-file-upload__input" multiple hidden />
    <span class="btc-file-upload__icon" aria-hidden="true">
      <svg class="btc-icon"><use href="#i-upload" /></svg>
    </span>
    <span class="btc-file-upload__text">
      <span class="btc-file-upload__label"
        ><slot name="label">Arrastra archivos aquí o haz clic</slot></span
      >
      <span class="btc-file-upload__hint"
        ><slot name="hint">Máx. 10 MB · PDF, JPG, PNG</slot></span
      >
    </span>
    <button
      type="button"
      class="btc-file-upload__browse-btn"
      aria-label="Seleccionar archivos"
    >
      <span class="btc-btn__label">Examinar</span>
    </button>
  </div>

  <div class="btc-file-upload__preview" aria-live="polite" hidden>
    <ul class="btc-file-upload__list" role="list">
      <!-- Items generados por JS -->
    </ul>
  </div>

  <div
    class="btc-file-upload__progress"
    role="status"
    aria-live="polite"
    hidden
  >
    <progress class="btc-progress" value="0" max="100"></progress>
    <span class="btc-file-upload__progress-text"></span>
  </div>
</div>
```

| Parte          | Clase BEM                     | Descripción                                   | Obligatoria |
| -------------- | ----------------------------- | --------------------------------------------- | ----------- |
| Root           | `btc-file-upload`             | Contenedor principal                          | ✅          |
| Dropzone       | `btc-file-upload__dropzone`   | Área clicable/arrastrable, `role="button"`    | ✅          |
| Input nativo   | `btc-file-upload__input`      | `type="file"`, `multiple`, `accept`, `hidden` | ✅          |
| Icono          | `btc-file-upload__icon`       | Icono upload/cloud                            | ✅          |
| Label          | `btc-file-upload__label`      | Texto principal (slot `label`)                | ✅          |
| Hint           | `btc-file-upload__hint`       | Tipos/tamaño permitidos (slot `hint`)         | ✅          |
| Botón examinar | `btc-file-upload__browse-btn` | Botón secundario para abrir selector          | ✅          |
| Preview        | `btc-file-upload__preview`    | Lista de archivos seleccionados               | ✅          |
| Lista          | `btc-file-upload__list`       | `<ul role="list">` de items                   | ✅          |
| Progreso       | `btc-file-upload__progress`   | Barra global de subida                        | ❌          |

### Item de Preview (generado por JS)

```html
<li class="btc-file-upload__item" data-file-id="uuid">
  <span class="btc-file-upload__item-icon" aria-hidden="true">
    <svg class="btc-icon"><use href="#i-file" /></svg>
  </span>
  <div class="btc-file-upload__item-info">
    <span class="btc-file-upload__item-name">documento.pdf</span>
    <span class="btc-file-upload__item-size">2.4 MB</span>
  </div>
  <progress
    class="btc-progress btc-file-upload__item-progress"
    value="0"
    max="100"
    hidden
  ></progress>
  <button
    type="button"
    class="btc-file-upload__item-remove"
    aria-label="Eliminar documento.pdf"
  >
    <svg class="btc-icon"><use href="#i-x" /></svg>
  </button>
  <span class="btc-file-upload__item-status" aria-live="polite"></span>
</li>
```

---

## Variantes

| Variante  | Descripción                                     | Tokens Clave                               | Cuándo Usar                |
| --------- | ----------------------------------------------- | ------------------------------------------ | -------------------------- |
| `default` | Dropzone + botón examinar + preview lista       | `--btc-border-default`, `--btc-bg-surface` | Formularios generales      |
| `compact` | Solo botón examinar (sin dropzone visible)      | `--btc-btn-secondary`                      | Espacios reducidos, tablas |
| `gallery` | Preview como grid de thumbnails (imágenes)      | `--btc-radius-md`, `--btc-space-2`         | Subida de fotos/avatares   |
| `single`  | Un solo archivo (reemplaza al seleccionar otro) | `multiple` removido                        | Avatar, documento único    |

---

## Tokens del Componente

```css
/* Dropzone */
--btc-file-upload-dropzone-padding: var(--btc-space-8);
--btc-file-upload-dropzone-border-width: 2px;
--btc-file-upload-dropzone-border-style: dashed;
--btc-file-upload-dropzone-border-color: var(--btc-border-default);
--btc-file-upload-dropzone-border-hover: var(--btc-action-primary);
--btc-file-upload-dropzone-border-focus: var(--btc-border-focus);
--btc-file-upload-dropzone-border-drag: var(--btc-action-primary);
--btc-file-upload-dropzone-bg: var(--btc-bg-surface);
--btc-file-upload-dropzone-bg-hover: var(--btc-bg-raised);
--btc-file-upload-dropzone-bg-drag: var(--btc-action-primary-outline-bg);
--btc-file-upload-dropzone-radius: var(--btc-radius-lg);
--btc-file-upload-icon-size: var(--btc-icon-size-xl);
--btc-file-upload-icon-color: var(--btc-text-muted);
--btc-file-upload-label-font-size: var(--btc-text-body);
--btc-file-upload-hint-font-size: var(--btc-text-caption);
--btc-file-upload-hint-color: var(--btc-text-muted);

/* Preview item */
--btc-file-upload-item-gap: var(--btc-space-3);
--btc-file-upload-item-padding: var(--btc-space-3);
--btc-file-upload-item-bg: var(--btc-bg-raised);
--btc-file-upload-item-radius: var(--btc-radius-md);
--btc-file-upload-item-border: var(--btc-border-subtle);
--btc-file-upload-item-icon-size: var(--btc-icon-size-md);
--btc-file-upload-item-name-font-size: var(--btc-text-body);
--btc-file-upload-item-size-font-size: var(--btc-text-caption);
--btc-file-upload-item-size-color: var(--btc-text-secondary);
--btc-file-upload-item-remove-color: var(--btc-text-muted);
--btc-file-upload-item-remove-hover-color: var(--btc-error);

/* Progreso */
--btc-file-upload-progress-height: 4px;
--btc-file-upload-progress-bg: var(--btc-bg-raised);
--btc-file-upload-progress-fill: var(--btc-action-primary);
--btc-file-upload-progress-error-fill: var(--btc-error);
--btc-file-upload-progress-success-fill: var(--btc-success);

/* Validación */
--btc-file-upload-error-border: var(--btc-error);
--btc-file-upload-error-bg: var(--btc-error-bg);
--btc-file-upload-error-text-color: var(--btc-error);
```

> **Regla:** Todos los valores hardcodeados en `globals.css` deben referenciar tokens. No hardcodear colores, espacios, radios, sombras, z-index, transiciones.

---

## Estructura HTML (Referencia)

```html
<!-- Subida múltiple estándar -->
<div
  class="btc-file-upload"
  id="upload-docs"
  data-max-files="5"
  data-max-size="10485760"
  data-accept=".pdf,.doc,.docx"
>
  <div
    class="btc-file-upload__dropzone"
    role="button"
    tabindex="0"
    aria-label="Subir documentos"
  >
    <input
      type="file"
      class="btc-file-upload__input"
      multiple
      accept=".pdf,.doc,.docx"
      hidden
    />
    <span class="btc-file-upload__icon" aria-hidden="true">
      <svg class="btc-icon"><use href="#i-file" /></svg>
    </span>
    <span class="btc-file-upload__text">
      <span class="btc-file-upload__label"
        >Arrastra documentos aquí o haz clic</span
      >
      <span class="btc-file-upload__hint"
        >Máx. 5 archivos · 10 MB cada uno · PDF, DOC, DOCX</span
      >
    </span>
    <button
      type="button"
      class="btc-file-upload__browse-btn btc-btn btc-btn--secondary"
    >
      <span class="btc-btn__label">Examinar</span>
    </button>
  </div>
  <div class="btc-file-upload__preview" aria-live="polite" hidden>
    <ul class="btc-file-upload__list" role="list"></ul>
  </div>
  <div
    class="btc-file-upload__progress"
    role="status"
    aria-live="polite"
    hidden
  >
    <progress class="btc-progress" value="0" max="100"></progress>
    <span class="btc-file-upload__progress-text">Subiendo...</span>
  </div>
</div>

<!-- Galería de imágenes -->
<div class="btc-file-upload btc-file-upload--gallery" data-accept="image/*">
  <div class="btc-file-upload__dropzone">...</div>
  <div
    class="btc-file-upload__preview btc-file-upload__preview--grid"
    aria-live="polite"
  >
    <ul class="btc-file-upload__list" role="list"></ul>
  </div>
</div>
```

### Atributos ARIA Requeridos

| Elemento    | Atributo     | Valor                             |
| ----------- | ------------ | --------------------------------- |
| Dropzone    | `role`       | `button`                          |
| Dropzone    | `tabindex`   | `0`                               |
| Dropzone    | `aria-label` | Descripción de la acción          |
| Input       | `type`       | `file`                            |
| Input       | `multiple`   | Presente si múltiple              |
| Input       | `accept`     | Tipos MIME/extensiones permitidos |
| Preview     | `aria-live`  | `polite`                          |
| Progress    | `role`       | `status`                          |
| Progress    | `aria-live`  | `polite`                          |
| Item remove | `aria-label` | "Eliminar [nombre archivo]"       |

---

## Estados Visuales

| Estado         | Descripción               | CSS Selector                                             | Tokens                                       |
| -------------- | ------------------------- | -------------------------------------------------------- | -------------------------------------------- |
| Default        | Reposo, sin archivos      | `.btc-file-upload__dropzone`                             | Border dashed default, bg surface            |
| Hover          | Ratón encima dropzone     | `.btc-file-upload__dropzone:hover`                       | Border solid strong, bg raised               |
| Focus          | Teclado en dropzone       | `.btc-file-upload__dropzone:focus-visible`               | Anillo focus, border focus                   |
| Drag Active    | Archivo arrastrado encima | `.btc-file-upload__dropzone--drag-active`                | Border primary, bg primary outline           |
| Has Files      | Con archivos en preview   | `.btc-file-upload--has-files .btc-file-upload__preview`  | Visible (hidden removido)                    |
| Uploading      | Subiendo archivo(s)       | `.btc-file-upload--uploading .btc-file-upload__progress` | Visible, progress animado                    |
| Item Uploading | Item individual subiendo  | `.btc-file-upload__item--uploading`                      | Progress visible, spinner en icono           |
| Item Success   | Item subido OK            | `.btc-file-upload__item--success`                        | Icono check, border success, remove disabled |
| Item Error     | Item falló                | `.btc-file-upload__item--error`                          | Border error, texto error, botón reintentar  |
| Disabled       | Componente deshabilitado  | `.btc-file-upload--disabled`                             | Opacidad 0.4, pointer-events none            |

---

## Responsive / Container Queries

```css
@container (max-width: 480px) {
  .btc-file-upload__dropzone {
    --btc-file-upload-dropzone-padding: var(--btc-space-4);
  }
  .btc-file-upload__item {
    flex-wrap: wrap;
  }
  .btc-file-upload__item-info {
    order: 1;
    width: calc(100% - 48px);
  }
  .btc-file-upload__item-progress {
    width: 100%;
    order: 2;
  }
}
```

- **Mobile-first:** Padding dropzone `md` (16px) en ≤ 480px
- **Touch target AA:** Dropzone, botón examinar y botón eliminar ≥ 24×24 CSS px (WCAG 2.5.8); 44×44 px queda como mejora de confort/criterio AAA fuera de esta HU.
- **Gallery:** Grid 1 col ≤ 480px, 2 col ≤ 768px, 4 col >

---

## Seguridad

`FileUpload` valida `accept`, `maxFiles` y `maxSizeBytes` **solo en el cliente**, como ayuda al usuario. No inspecciona el contenido real, el tipo MIME efectivo ni malware. El consumidor **debe validar de nuevo en el servidor** (tipo MIME real, tamaño, extensiones y análisis de malware). El componente nunca envía archivos a la red.

## Accesibilidad (Checklist)

- [ ] **Contraste:** Border dropzone ≥ 3:1; texto ≥ 4.5:1; item border ≥ 3:1
- [ ] **Focus visible:** Anillo tokenizado en dropzone y botones
- [ ] **Touch target AA:** Dropzone, botón examinar y botón eliminar ≥ 24×24 CSS px (WCAG 2.5.8); 44×44 px queda como mejora de confort/criterio AAA fuera de esta HU.
- [ ] **ARIA:** `role="button"` + `tabindex="0"` en dropzone; `aria-live="polite"` en preview/progreso; `aria-label` en botón eliminar
- [ ] **Teclado:** `Tab` a dropzone, `Enter`/`Space` abre selector, `Tab` a items, `Delete`/`Backspace` elimina (con confirmación)
- [ ] **Reduced motion:** Animaciones de progress/spinner respetan `prefers-reduced-motion`
- [ ] **Screen reader:** Anuncia "Botón, Subir archivos, [hint]"; preview anuncia cada archivo añadido/eliminado; progreso anuncia porcentaje
- [ ] **Color no solo:** Drag active = border + bg; error = border + icono + texto; success = check + border

---

## Ejemplos de Uso

### Básico con Validación Cliente

```html
<div
  class="btc-file-upload"
  id="upload-cv"
  data-max-files="1"
  data-max-size="5242880"
  data-accept=".pdf,.doc,.docx"
>
  <!-- Dropzone, preview, progress generados por JS -->
</div>

<script>
  const upload = document.getElementById('upload-cv');
  const input = upload.querySelector('.btc-file-upload__input');
  const list = upload.querySelector('.btc-file-upload__list');

  input.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      // Validar tipo
      if (!['.pdf', '.doc', '.docx'].some((ext) => file.name.endsWith(ext))) {
        mostrarError(file, 'Tipo no permitido. Solo PDF, DOC, DOCX.');
        return;
      }
      // Validar tamaño
      if (file.size > 5242880) {
        mostrarError(file, 'Archivo demasiado grande. Máx. 5 MB.');
        return;
      }
      // Añadir a preview
      addPreviewItem(file);
    });
    upload.classList.add('btc-file-upload--has-files');
    upload.querySelector('.btc-file-upload__preview').hidden = false;
  });

  function addPreviewItem(file) {
    const li = document.createElement('li');
    li.className = 'btc-file-upload__item';
    li.dataset.fileId = crypto.randomUUID();
    li.innerHTML = `
    <span class="btc-file-upload__item-icon"><svg class="btc-icon"><use href="#i-file"/></svg></span>
    <div class="btc-file-upload__item-info">
      <span class="btc-file-upload__item-name">${file.name}</span>
      <span class="btc-file-upload__item-size">${formatBytes(file.size)}</span>
    </div>
    <progress class="btc-progress btc-file-upload__item-progress" value="0" max="100" hidden></progress>
    <button type="button" class="btc-file-upload__item-remove" aria-label="Eliminar ${file.name}">
      <svg class="btc-icon"><use href="#i-x"/></svg>
    </button>
    <span class="btc-file-upload__item-status"></span>
  `;
    list.appendChild(li);

    li.querySelector('.btc-file-upload__item-remove').addEventListener(
      'click',
      () => {
        li.remove();
        if (list.children.length === 0) {
          upload.classList.remove('btc-file-upload--has-files');
          upload.querySelector('.btc-file-upload__preview').hidden = true;
        }
      },
    );
  }
</script>
```

### Subida con Progreso (fetch + FormData)

```javascript
async function subirArchivos(uploadElement) {
  const items = uploadElement.querySelectorAll('.btc-file-upload__item');
  const progressGlobal = uploadElement.querySelector(
    '.btc-file-upload__progress',
  );
  const progressBar = progressGlobal.querySelector('.btc-progress');

  uploadElement.classList.add('btc-file-upload--uploading');
  progressGlobal.hidden = false;

  for (const item of items) {
    const fileId = item.dataset.fileId;
    const file = getFileById(fileId); // Implementar almacenamiento temporal
    const itemProgress = item.querySelector('.btc-file-upload__item-progress');
    const itemStatus = item.querySelector('.btc-file-upload__item-status');

    item.classList.add('btc-file-upload__item--uploading');
    itemProgress.hidden = false;
    itemProgress.value = 0;

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Usar fetch con progreso (XMLHttpRequest o fetch + ReadableStream)
      await subirConProgreso('/api/upload', formData, (loaded, total) => {
        const pct = Math.round((loaded / total) * 100);
        itemProgress.value = pct;
        progressBar.value = pct; // Simplificado: progreso global = último archivo
      });

      item.classList.remove('btc-file-upload__item--uploading');
      item.classList.add('btc-file-upload__item--success');
      item.querySelector('.btc-file-upload__item-icon').innerHTML =
        '<svg class="btc-icon"><use href="#i-check"/></svg>';
      item.querySelector('.btc-file-upload__item-remove').disabled = true;
    } catch (err) {
      item.classList.remove('btc-file-upload__item--uploading');
      item.classList.add('btc-file-upload__item--error');
      itemStatus.textContent = 'Error: ' + err.message;
      // Añadir botón reintentar
    }
  }

  uploadElement.classList.remove('btc-file-upload--uploading');
}
```

---

## Migración desde Legacy (si aplica)

| Componente Legacy           | Token v1.0.0      | Nota                          |
| --------------------------- | ----------------- | ----------------------------- |
| `.file-input` + `.dropzone` | `btc-file-upload` | Unificado en componente único |

---

## Referencias

- [`DESIGN.md#components`](../DESIGN.md#components)
- [`TOKENS.md`](../TOKENS.md) — Sección Formularios, Progreso
- [`globals.css`](../../src/styles/globals.css) — `@layer components` implementation
- [Portal — documentación viva](../../website/docs/componentes/file-upload.md) — Ejemplos interactivos (ficha #58)
- [`convencion-nombres.md`](../convencion-nombres.md) — **Convención canónica de tokens**
- [`patrones.md`](../patrones.md) — Patrón FormField, Progress
