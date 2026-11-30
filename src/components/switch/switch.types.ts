import type { Size3 } from '@/lib/types';

import type { ReactNode } from 'react';

/**
 * Tamaño del interruptor.
 * Tamaños aplicables del sistema: sm–md–lg (los tamaños xs/xl no aplican a interruptores).
 */
export type SwitchSize = Size3;

export interface SwitchProps {
  /** Valor controlado */
  checked?: boolean;

  /** Valor inicial (no controlado) */
  defaultChecked?: boolean;

  /** Callback al cambiar; recibe el valor, nunca el evento */
  onCheckedChange?: (checked: boolean) => void;

  /** Deshabilitado */
  disabled?: boolean;

  /** Label del switch */
  label?: ReactNode;

  /** Ocultar el label visualmente (sigue accesible) */
  hideLabel?: boolean;

  /** Tamaño: sm–md–lg, subconjunto aplicable a interruptores (default: "md") */
  size?: SwitchSize;

  /** ID personalizado */
  id?: string;

  /** Clases adicionales */
  className?: string;
}
