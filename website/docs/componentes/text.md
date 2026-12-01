---
title: 'Text'
sidebar_label: 'Text'
---

# Text

Texto inline con tamaño, peso y tono secundario, renderizable como `span`, `strong`, `em`, `code`, `small` o `label`.

## Cuándo usarlo

Para énfasis y texto inline dentro de una línea: resaltar valores, código corto, textos pequeños y etiquetas de apoyo.

## Cuándo evitarlo

Para bloques de lectura continua (usa `Paragraph`), para encabezados (usa `Heading`) o como label asociado a un input de formulario (usa `Label`, que gestiona el `id` por ti).

## Importación

```tsx
import { Text } from '@buildertechco/ui';
```

**Archivo**: `src/components/text/text.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Etiqueta HTML a renderizar */
export type TextTag = 'span' | 'strong' | 'em' | 'code' | 'small' | 'label';

/**
 * Tamaño tipográfico del texto.
 * Es la escala tipográfica del DS (caption, control, body, body-l, mono),
 * no la de controles xs-xl.
 */
export type TextSize = 'caption' | 'control' | 'body' | 'body-l' | 'mono';

/** Peso de la fuente */
export type TextWeight = 'medium' | 'semibold' | 'bold';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Etiqueta HTML a renderizar (default: "span") */
  as?: TextTag;

  /** Tamaño tipográfico (default: "body") */
  size?: TextSize;

  /** Peso de la fuente */
  weight?: TextWeight;

  /** Color de texto secundario (default: false) */
  muted?: boolean;

  /** Trunca el texto en una línea (default: false) */
  truncate?: boolean;
}
```

- Renderiza la etiqueta indicada en `as` (`span` por defecto).
- `size` aplica `text-btc-caption`, `text-btc-control`, `text-btc-body`, `text-btc-body-l` o `text-btc-mono`. La escala es la tipográfica del DS (`caption`, `control`, `body`, `body-l`, `mono`), no la de controles `xs`-`xl`.
- `as="code"` añade además la fuente mono (`font-btc-mono`).
- `muted` usa `text-btc-text-secondary`; por defecto usa `text-btc-text-primary`.
- `truncate` aplica truncado a una línea (requiere un contenedor con ancho).

```tsx
<Precio>
  Total: <Text weight="semibold">1.200,00 €</Text>
</Precio>

<Text as="code" size="mono">pnpm add @buildertechco/ui</Text>
```

## Accesibilidad

- Se apoya en elementos nativos (`strong`, `em`, `small`, `code`) para dar énfasis semántico, no solo visual.
- Si necesitas asociar un label a un campo de formulario, usa el componente `Label` (gestiona el `id` y `htmlFor` por ti); `Text` con `as="label"` es para texto de apoyo sin asociación.
- El panel de axe de la story correspondiente permite comprobar contraste y nombres accesibles.

## Comportamiento responsive

- Los tamaños tipográficos provienen de las escalas `text-btc-*` basadas en `clamp()`, por lo que escalan suavemente entre 360 y 1440 px sin media queries.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- `truncate` solo actúa si el texto tiene un ancho restringido por su contenedor.

## Demostración interactiva

Abre la story `components-text` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
