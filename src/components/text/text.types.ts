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
