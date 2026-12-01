---
title: 'Image'
sidebar_label: 'Image'
---

# Image

Imagen accesible con `alt` obligatorio, ajuste, proporción fija, esquinas y caption.

## Cuándo usarlo

Para imágenes de contenido: fotografías de obras, planos y avances con proporción estable y texto alternativo descriptivo.

## Cuándo evitarlo

Para iconografía e indicadores (usa `Icon`), o como decoración pura sin información: en ese caso la app puede usar un fondo o `alt=""` con su propia validación de accesibilidad.

## Importación

```tsx
import { Image } from '@buildertechco/ui';
```

**Archivo**: `src/components/image/image.types.ts`

```tsx
import type { ImgHTMLAttributes, ReactNode } from 'react';

/** Ajuste de la imagen dentro de su contenedor */
export type ImageFit = 'cover' | 'contain' | 'fill' | 'none';

/** Proporción del contenedor */
export type ImageRatio = 'auto' | '1/1' | '4/3' | '16/9' | '21/9';

/** Radio de esquina en la escala canónica del DS (glosario v1.0.0, D1) */
export type ImageRadius = 'md' | 'full';

export interface ImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt'
> {
  /** Texto alternativo (obligatorio) */
  alt: string;

  /** Ajuste de la imagen dentro de su contenedor (default: "cover") */
  fit?: ImageFit;

  /** Proporción del contenedor (default: "auto") */
  ratio?: ImageRatio;

  /** Radio de esquina en la escala canónica `md` | `full` (default: "md") */
  radius?: ImageRadius;

  /** Caption debajo de la imagen (envuelve en figure) */
  caption?: ReactNode;
}
```

- `alt` es obligatorio: el componente no renderiza imágenes sin texto alternativo.
- Con `ratio` distinto de `auto`, la imagen se envuelve en un contenedor con `aspect-square`, `aspect-4/3`, `aspect-video` (16/9) o `aspect-21/9` y `overflow-hidden`; el `img` ocupa `h-full w-full` con `object-{fit}`.
- Con `ratio="auto"` el `img` se renderiza directamente con `max-w-full`.
- `radius` aplica la escala canónica del DS (D1): `md` → `rounded-btc-md` (valor por defecto) y `full` → `rounded-btc-full`.
- Con `caption` se envuelve en `<figure>` con un `<figcaption>` (`text-btc-caption text-btc-text-secondary mt-btc-2`).

```tsx
<Image
  src='/avances/semana-12.jpg'
  alt='Avance de obra de la semana 12'
  ratio='16/9'
  radius='full'
  caption='Semana 12: cierre de estructura del primer bloque.'
/>
```

## Accesibilidad

- El `img` nativo requiere `alt`; escribe un texto alternativo que describa la información de la imagen, no "imagen de".
- El `figcaption` queda asociado visualmente al `figure`; para lectores de pantalla complementa, no duplica, el `alt`.
- El panel de axe de la story correspondiente permite comprobar nombres accesibles y contraste del caption.

## Comportamiento responsive

- Con proporción fija, el contenedor mantiene la relación de aspecto a cualquier ancho y recorta con `object-fit`; con `ratio="auto"` la imagen escala con `max-w-full` sin desbordar.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El ancho disponible lo gestiona la app consumidora (por ejemplo, con `className="w-96"`).

## Demostración interactiva

Abre la story `components-image` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
