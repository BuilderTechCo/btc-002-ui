import type { Size2 } from '@/lib/types';

import type { Orientation } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Orientación del separador (término universal del glosario) */
export type SeparatorOrientation = Orientation;

/** Estilo de la línea (glosario v1.0.0: `variant` de línea → `stroke`) */
export type SeparatorStroke = 'solid' | 'dashed' | 'dotted';

/** Grosor de la línea: sm fina, md gruesa (antiguo `thick`) */
export type SeparatorSize = Size2;

/** @deprecated Usa `SeparatorStroke`. */
export type SeparatorVariant = SeparatorStroke;

export interface SeparatorProps extends HTMLAttributes<HTMLHRElement> {
  /** @deprecated Usa `stroke`. */
  variant?: SeparatorVariant;
  /** @deprecated Usa `size="md"`. */
  thick?: boolean;

  /** Orientación de la línea (default: "horizontal") */
  orientation?: SeparatorOrientation;

  /** Estilo de la línea (default: "solid") */
  stroke?: SeparatorStroke;

  /** Grosor de la línea (default: "sm"; "md" equivale al antiguo `thick`) */
  size?: SeparatorSize;

  /** Separa sin rol semántico (default: true → role="none") */
  decorative?: boolean;

  /** Texto visible centrado (requiere decorative={false}) */
  label?: string;
}
