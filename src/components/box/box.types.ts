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
