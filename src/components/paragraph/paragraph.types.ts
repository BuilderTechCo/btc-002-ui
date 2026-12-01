import type { Alignment } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/**
 * Tamaño tipográfico del párrafo.
 * Es la escala tipográfica del DS (body-l, body, control, caption),
 * no la de controles xs-xl.
 */
export type ParagraphSize = 'body-l' | 'body' | 'control' | 'caption';

/** Alineación del contenido (glosario v1.0.0) */
export type ParagraphAlign = Alignment;

export interface ParagraphProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Tamaño tipográfico del párrafo (default: "body") */
  size?: ParagraphSize;

  /** Color de texto secundario (default: false) */
  muted?: boolean;

  /** Alineación del texto */
  align?: ParagraphAlign;
}
