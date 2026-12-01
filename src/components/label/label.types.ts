import type { Size3 } from '@/lib/types';

import type { LabelHTMLAttributes } from 'react';

/** Tamaño tipográfico del label (subconjunto documentado) */
export type LabelSize = Size3;

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Texto del label */
  children: React.ReactNode;

  /** Marca el campo como requerido con un * decorativo (default: false) */
  required?: boolean;

  /** Texto de apoyo (se oculta cuando `invalid` es true) */
  hint?: string;

  /** Estado de validación inválida (default: false) */
  invalid?: boolean;

  /** Tamaño tipográfico (default: "md") */
  size?: LabelSize;
}
