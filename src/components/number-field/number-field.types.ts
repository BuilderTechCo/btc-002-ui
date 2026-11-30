import type { IconSize } from '@/lib/icon';

import type { InputHTMLAttributes } from 'react';

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type NumberFieldSize = IconSize;

export interface NumberFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'size'
> {
  /** Label del input */
  label?: string;

  /** Texto de ayuda (se oculta cuando el campo es inválido) */
  helpText?: string;

  /** Estado de validación inválida (glosario v1.0.0; antes `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  errorMessage?: string;

  /** Tamaño: altura + padding + tipografía (default: "md") */
  size?: NumberFieldSize;

  /** Valor mínimo */
  min?: number;

  /** Valor máximo */
  max?: number;

  /** Incremento/decremento de los steppers y del input */
  step?: number; // default: 1

  /** Mostrar botones +/− para incrementar y reducir */
  showSteppers?: boolean; // default: false

  /** Callback con el valor parseado (NaN o vacío → undefined); recibe el valor, nunca el evento */
  onValueChange?: (value: number | undefined) => void;
}
