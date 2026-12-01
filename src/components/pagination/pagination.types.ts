import type { IconSize } from '@/lib/icon';

import type { HTMLAttributes } from 'react';

/** Tamaño de los botones (glosario: xs–xl) */
export type PaginationSize = IconSize;

export interface PaginationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'onChange'
> {
  /** Página actual (1-based) */
  page: number;

  /** Número total de páginas (D1 glosario: solo presentacional) */
  total: number;

  /** Callback al cambiar de página; recibe la página, nunca el evento */
  onChange?: (page: number) => void;

  /** Páginas vecinas visibles alrededor de la actual (default: 1) */
  siblingCount?: number;

  /** Mostrar botones de primera y última página (default: true) */
  showFirstLast?: boolean;

  /** Tamaño de los botones (default: "md") */
  size?: PaginationSize;
}
