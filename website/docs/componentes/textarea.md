---
title: 'TextArea'
sidebar_label: 'TextArea'
---

# TextArea

Textarea accesible para textos largos, espejo de `TextField` con label, ayuda, estado inválido, tamaños, redimensionado y contador opcional.

## Cuándo usarlo

Comentarios, descripciones, biografías y cualquier entrada de varias líneas.

## Cuándo evitarlo

Para textos de una sola línea usa `TextField`; para entrada numérica usa `NumberField`.

## Importación

```tsx
import { TextArea } from '@buildertechco/ui';
```

**Archivo**: `src/components/textarea/textarea.tsx`

```tsx
type TextAreaSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type TextAreaResize = 'none' | 'vertical' | 'both';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helpText?: string;
  invalid?: boolean;
  errorMessage?: string;
  size?: TextAreaSize; // default: "md"
  resize?: TextAreaResize; // default: "vertical"
  showCount?: boolean;
}
```

- `onChange` es el evento nativo de `textarea`.
- `resize` controla el redimensionado: `resize-none`, `resize-y` (vertical) o `resize` (ambos ejes).
- `showCount` muestra un contador de caracteres solo visual (`aria-hidden`); si se pasa `maxLength`, muestra `actual/maxLength`.
- `errorMessage` se anuncia con `role="alert"` y `aria-describedby`; `helpText` se usa cuando el campo no es inválido.
- `label` se asocia al textarea con `htmlFor`/`id`.
- `invalid` (glosario v1.0.0; antes `error`) pinta el borde con `border-btc-error` y marca `aria-invalid`.

```tsx
<TextArea
  label='Comentario'
  placeholder='Cuéntanos más...'
  helpText='Máximo 500 caracteres'
  showCount
  maxLength={500}
  value={comentario}
  onChange={(e) => setComentario(e.target.value)}
/>
```

## Accesibilidad

- Elemento `textarea` nativo: etiquetable, foco por teclado y navegación estándar.
- `aria-invalid` cuando es inválido y `aria-describedby` apuntando al mensaje (error o ayuda).
- El contador es decorativo (`aria-hidden`): el límite real lo comunica `maxLength` del navegador.
- El foco visible usa el anillo `focus-visible:ring-btc-border-focus`; no lo elimines sin alternativa equivalente.

## Comportamiento responsive

- Ocupa el ancho disponible (`w-full`) y toma la altura `h-btc-btn-*` del tamaño `size` (xs–xl); el redimensionado depende de `resize`.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; el layout del contenedor es responsabilidad de la app consumidora.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-textarea` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
