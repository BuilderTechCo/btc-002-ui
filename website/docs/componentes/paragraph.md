---
title: 'Paragraph'
sidebar_label: 'Paragraph'
---

# Paragraph

Párrafos de texto de cuerpo con tamaño tipográfico y tono secundario controlados por tokens.

## Cuándo usarlo

Para bloques de texto de lectura continua: descripciones, cuerpo de artículos, notas y ayudas de contexto.

## Cuándo evitarlo

Para texto inline dentro de una línea (usa `Text`), para encabezados (usa `Heading`) o como etiqueta de formulario (usa `Label`).

## Importación

```tsx
import { Paragraph } from '@buildertechco/ui';
```

**Archivo**: `src/components/paragraph/paragraph.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/**
 * Tamaño tipográfico del párrafo.
 * Es la escala tipográfica del DS (body-l, body, control, caption),
 * no la de controles xs-xl.
 */
export type ParagraphSize = 'body-l' | 'body' | 'control' | 'caption';

/** Alineación del contenido (glosario v1.0.0) */
export type ParagraphAlign = 'start' | 'center' | 'end';

export interface ParagraphProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Tamaño tipográfico del párrafo (default: "body") */
  size?: ParagraphSize;

  /** Color de texto secundario (default: false) */
  muted?: boolean;

  /** Alineación del texto */
  align?: ParagraphAlign;
}
```

- Renderiza el elemento nativo `<p>`.
- `size` aplica `text-btc-body-l`, `text-btc-body`, `text-btc-control` o `text-btc-caption`; el interlineado está incluido en el token. La escala es la tipográfica del DS (`body-l`, `body`, `control`, `caption`), no la de controles `xs`-`xl`.
- `muted` usa `text-btc-text-secondary`; por defecto usa `text-btc-text-primary`.
- `align` acepta `start` (sin clase), `center` y `end`.

```tsx
<Paragraph size="body-l">
  Los reportes se generan automáticamente al cierre del mes.
</Paragraph>

<Paragraph muted size="caption">
  Última actualización: hoy a las 09:00.
</Paragraph>
```

## Accesibilidad

- Renderiza el elemento `p` nativo y acepta las props ARIA del elemento raíz.
- El color proviene de los tokens `--btc-text-primary` y `--btc-text-secondary` del tema activo (claro u oscuro).
- El panel de axe de la story correspondiente permite comprobar contraste del texto en ambos temas.

## Comportamiento responsive

- Los tamaños tipográficos provienen de las escalas `text-btc-*` basadas en `clamp()`, por lo que escalan suavemente entre 360 y 1440 px sin media queries.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El ancho de línea lo gestiona la app consumidora; el párrafo se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-paragraph` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
