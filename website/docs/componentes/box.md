---
title: 'Box'
sidebar_label: 'Box'
---

# Box

Contenedor de layout polimórfico con padding, radio, sombra, fondo y borde basados en tokens.

## Cuándo usarlo

Para agrupar contenido con espaciado y superficie consistentes: tarjetas simples, secciones semánticas (`section`, `article`, `aside`, `header`, `footer`, `nav`, `main`) y cajas de layout.

## Cuándo evitarlo

Para superficies con título, acciones o estados (usa `Card`) o cuando necesites comportamiento interactivo (usa el componente semántico correspondiente).

## Importación

```tsx
import { Box } from '@buildertechco/ui';
```

**Archivo**: `src/components/box/box.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Padding en los cuatro lados (0 = sin clase) */
export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16;

/** Etiqueta HTML a renderizar */
export type BoxTag =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'nav'
  | 'main';

/** Radio de esquina en la escala canónica del DS (glosario v1.0.0, D1) */
export type BoxRadius = 'none' | 'xs' | 'md' | 'full';

/** Fondo del contenedor */
export type BoxBackground = 'app' | 'surface' | 'raised';

/** Color del borde (requiere `border`) */
export type BoxBorderColor = 'subtle' | 'default' | 'strong';

export interface BoxProps extends HTMLAttributes<HTMLDivElement> {
  /** Etiqueta HTML a renderizar (default: "div") */
  as?: BoxTag;

  /** Padding en los cuatro lados (0 = sin clase) */
  padding?: BoxPadding;

  /** Padding horizontal (0 = sin clase) */
  paddingX?: BoxPadding;

  /** Padding vertical (0 = sin clase) */
  paddingY?: BoxPadding;

  /** Radio de esquina en la escala canónica `none` | `xs` | `md` | `full` ("none" = sin clase) */
  radius?: BoxRadius;

  /** Eleva la superficie con `shadow-btc-2` (default: false — sin sombra) */
  raised?: boolean;

  /** Fondo del contenedor */
  background?: BoxBackground;

  /** Dibuja un borde de 1px (default: false) */
  border?: boolean;

  /** Color del borde (requiere `border`; por defecto "default") */
  borderColor?: BoxBorderColor;
}
```

- `padding`, `paddingX` y `paddingY` aplican `p-btc-{n}`, `px-btc-{n}` y `py-btc-{n}`; con `0` no se añade clase.
- `radius` usa la escala canónica del DS: `none` (sin clase), `xs`, `md` y `full` → `rounded-btc-{r}`.
- `raised` aplica `shadow-btc-2`; por defecto la superficie no tiene sombra.
- `background` aplica `bg-btc-app`, `bg-btc-surface` o `bg-btc-raised`.
- `border` añade `border` más `border-btc-border-{subtle|default|strong}`; si no se indica `borderColor`, se usa `default`.
- `as` renderiza la etiqueta semántica indicada; el ref recae siempre en el elemento raíz.

```tsx
<Box padding={4} radius="md" raised background="surface" border>
  Contenido de la tarjeta
</Box>

<Box as="aside" padding={3} borderColor="subtle">
  Barra lateral
</Box>
```

## Accesibilidad

- Renderiza la etiqueta semántica indicada en `as`: usa `section`/`article`/`nav` etc. solo cuando aporten significado estructural.
- Acepta las props ARIA y atributos globales del elemento raíz.
- El panel de axe de la story correspondiente permite comprobar estructura y contraste del borde y fondo.

## Comportamiento responsive

- Los valores de espaciado, radio y sombra provienen de las escalas `btc-*` en `rem`, por lo que escalan con la raíz del documento.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El ancho del contenedor es responsabilidad de la app consumidora; `Box` se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-box` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
