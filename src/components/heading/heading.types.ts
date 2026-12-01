import type { Alignment } from '@/lib/types';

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
export type HeadingAlign = Alignment;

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
