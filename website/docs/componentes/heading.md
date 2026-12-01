---
title: 'Heading'
sidebar_label: 'Heading'
---

# Heading

Encabezados semánticos `h1`-`h6` con tamaño, peso, alineación y truncado controlados por tokens.

## Cuándo usarlo

Para titulares de página, sección y tarjeta manteniendo la jerarquía semántica del documento: elige `level` por estructura y ajusta el tamaño visual con `size`.

## Cuándo evitarlo

Como texto de cuerpo o etiquetas de campo: usa `Paragraph` o `Text`. Tampoco lo uses solo para obtener un texto grande: eso rompe el outline accesible de la página.

## Importación

```tsx
import { Heading } from '@buildertechco/ui';
```

**Archivo**: `src/components/heading/heading.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Nivel semántico del encabezado (renderiza h1-h6) */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Tamaño tipográfico del DS (display, h1-h4).
 * Es la escala tipográfica del DS, no la de controles xs-xl;
 * por defecto lo determina el `level` semántico.
 */
export type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4';

/** Alineación del contenido (glosario v1.0.0) */
export type HeadingAlign = 'start' | 'center' | 'end';

/** Peso de la fuente ("regular" no añade clase) */
export type HeadingWeight = 'regular' | 'medium' | 'semibold' | 'bold';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Nivel semántico del encabezado (renderiza h1-h6) (default: 2) */
  level?: HeadingLevel;

  /** Tamaño tipográfico; por defecto lo determina el nivel */
  size?: HeadingSize;

  /** Alineación del texto */
  align?: HeadingAlign;

  /** Peso de la fuente (default: "regular" — regular no añade clase) */
  weight?: HeadingWeight;

  /** Trunca el texto en una línea (default: false) */
  truncate?: boolean;
}
```

- Renderiza el elemento nativo `<h1>`-`<h6>` según `level`.
- Tamaño por defecto según el nivel: 1 → `text-btc-h1`, 2 → `text-btc-h2`, 3 → `text-btc-h3`, 4/5/6 → `text-btc-h4`; si se indica `size`, tiene prioridad (`display` → `text-btc-display`). La escala es la tipográfica del DS (`display`, `h1`-`h4`), no la de controles `xs`-`xl`.
- `weight` añade `font-medium`, `font-semibold` o `font-bold`; `regular` no añade clase.
- `align` acepta `start` (sin clase), `center` y `end`.
- `truncate` aplica truncado a una línea (requiere un contenedor con ancho).

```tsx
<Heading level={1} size="display">
  Portal de obras
</Heading>

<Heading level={2} weight="semibold" align="center">
  Resumen del proyecto
</Heading>
```

## Accesibilidad

- Renderiza elementos `h1`-`h6` nativos: los lectores de pantalla los usan para navegar y construir el outline de la página.
- Mantén la jerarquía con `level` sin saltar niveles; para ajustar el tamaño visual sin romper la semántica usa `size`.
- El panel de axe de la story correspondiente permite comprobar jerarquía de encabezados y estado de foco.

## Comportamiento responsive

- Los tamaños tipográficos provienen de las escalas `text-btc-*` basadas en `clamp()`, por lo que escalan suavemente entre 360 y 1440 px sin media queries.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El ancho disponible lo gestiona la app consumidora; `truncate` solo actúa si el encabezado tiene un ancho restringido.

## Demostración interactiva

Abre la story `components-heading` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
