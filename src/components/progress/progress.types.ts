import type { StatusTone } from '@/lib/types';

import type { Size3 } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Color semántico del relleno (glosario v1.0.0: `tone`; `primary`→`brand`, `error`→`danger`) */
export type ProgressTone = StatusTone;

/** Tamaño de la barra (altura del track) */
export type ProgressSize = Size3;

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor actual (entre 0 y max). Si es undefined la barra es indeterminada */
  value?: number;

  /** Valor máximo de la escala */
  max?: number; // default: 100

  /** Etiqueta accesible de la barra (aria-label) */
  label?: string;

  /** Muestra el porcentaje junto a la barra (solo cuando es determinada) */
  showValue?: boolean; // default: false

  /** Tamaño de la barra (altura del track) */
  size?: ProgressSize; // default: "md"

  /** Color semántico del relleno */
  tone?: ProgressTone; // default: "brand"
}
