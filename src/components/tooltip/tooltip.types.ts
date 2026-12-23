import type { Side } from '@/lib/types';

import type { ReactNode } from 'react';

/** Posición del tooltip respecto al trigger (glosario v1.0.0: `placement`; `left`→`start`, `right`→`end`) */
export type TooltipPlacement = Side;

export interface TooltipProps {
  /** Contenido del tooltip */
  content: ReactNode;

  /** Posición del trigger donde se posiciona el tooltip */
  placement?: TooltipPlacement; // default: "top"

  /** Apertura controlada (tiene prioridad sobre el estado interno) */
  open?: boolean;

  /** Apertura inicial no controlada */
  defaultOpen?: boolean;

  /** Callback al cambiar la apertura */
  onOpenChange?: (open: boolean) => void;

  /** Delay de apertura en ms al hacer hover o enfocar el trigger */
  delayMs?: number; // default: 200

  /**
   * Trigger del tooltip (elemento aportado por el consumidor). Debe ser
   * focuseable por teclado (`<button>`, `<a href>`, un campo o
   * `tabIndex={0}`); si no lo es, el tooltip no se abre con Tab y se emite
   * un aviso en desarrollo.
   */
  children: ReactNode;

  /** Clases adicionales para el wrapper */
  className?: string;
}
