---
title: 'FileUpload'
sidebar_label: 'FileUpload'
---

# FileUpload

Zona de subida de archivos con drag & drop, botón de examen, validación de cliente y lista de seleccionados.

## Cuándo usarlo

Adjuntar uno o varios documentos o imágenes desde formularios (contratos, fotos, presupuesto).

## Cuándo evitarlo

Para un solo archivo en un espacio reducido usa un `TextField` de tipo file o un botón simple; este componente no sube nada a la red.

## Importación

```tsx
import { FileUpload } from '@buildertechco/ui';
```

**Archivo**: `src/components/file-upload/file-upload.tsx`

```tsx
interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSizeBytes?: number;
  disabled?: boolean;
  label?: string;
  helpText?: string;
  error?: boolean;
  errorMessage?: string;
  browseLabel?: string; // default: "Examinar"
  onFilesChange?: (files: File[]) => void;
  className?: string;
}
```

- Dropzone con `role="button"` y `tabIndex={0}`: clic y `Enter`/`Space` abren el input file oculto.
- Drag & drop: `onDragOver` y `onDrop` leen `e.dataTransfer.files` con `preventDefault`.
- Lista de archivos con `role="list"` y `aria-live="polite"`: nombre, tamaño legible (B/KB/MB/GB) y botón quitar por archivo (`aria-label` "Quitar \<nombre\>").
- `maxFiles` y `maxSizeBytes` se validan en cliente (UI state): si se excede, muestra mensaje con `role="alert"` y NO añade los archivos.
- `onFilesChange` recibe la lista completa de archivos vigente tras añadir o quitar (el valor, nunca el evento).
- Sin progreso de subida: el componente no hace llamadas de red.

```tsx
<FileUpload
  label='Documentos'
  accept='.pdf,.doc,.docx'
  multiple
  maxFiles={3}
  maxSizeBytes={5 * 1024 * 1024}
  helpText='Máximo 3 archivos, 5 MB cada uno'
  onFilesChange={(files) => setArchivos(files)}
/>
```

## Seguridad

`FileUpload` valida `accept`, `maxFiles` y `maxSizeBytes` **solo en el cliente**, como ayuda al usuario. No inspecciona el contenido real del archivo, el tipo MIME declarado por el sistema de archivos ni malware.

> **Obligación del consumidor**: toda carga debe validarse de nuevo en el servidor (tipo MIME real, tamaño, extensiones permitidas y análisis de malware). El componente nunca envía archivos a la red.

## Accesibilidad

- Dropzone con `role="button"`, `tabIndex={0}`, `aria-label` (usa `label` si viene) y `aria-describedby` hacia la ayuda.
- Teclado: `Tab` enfoca la dropzone; `Enter` y `Space` abren el selector de archivos.
- La lista se anuncia con `aria-live="polite"`; cada botón quitar tiene nombre accesible con el nombre del archivo y target mínimo de 24×24 CSS px (WCAG 2.5.8 AA).
- Mensajes de validación y error con `role="alert"` y borde `border-btc-error` en la dropzone.

## Comportamiento responsive

- La dropzone ocupa el ancho del contenedor con padding `p-btc-8`; en pantallas estrechas el texto y el botón se mantienen apilados y centrados.
- La lista de archivos trunca nombres largos (`truncate`) y conserva el botón quitar visible.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-file-upload` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
