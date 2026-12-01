import type { HTMLAttributes } from 'react';

export interface SliderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Valor mínimo (default: 0) */
  min?: number;

  /** Valor máximo (default: 100) */
  max?: number;

  /** Incremento del valor (default: 1) */
  step?: number;

  /** Valor controlado */
  value?: number;

  /** Valor inicial (no controlado) */
  defaultValue?: number;

  /** Callback al cambiar; recibe el valor, nunca el evento */
  onValueChange?: (value: number) => void;

  /** Label del slider */
  label?: string;

  /** Mostrar el valor actual junto al label */
  showValue?: boolean; // default: false

  /** Deshabilitado */
  disabled?: boolean;

  /** ID personalizado */
  id?: string;

  /** Clases adicionales */
  className?: string;
}
