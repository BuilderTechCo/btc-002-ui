import type { InputHTMLAttributes, ReactNode } from 'react';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  /** Label del checkbox */
  label?: ReactNode;

  /** Descripción secundaria */
  description?: string;

  /** Estado de validación inválida (glosario v1.0.0; antes `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  errorMessage?: string;

  /** Estado indeterminado (visual y nativo via el.indeterminate) */
  indeterminate?: boolean;

  /** Callback con el estado checked; recibe el valor, nunca el evento */
  onCheckedChange?: (checked: boolean) => void;

  // Nota: el checkbox usa un único tamaño del sistema; no expone `size`.
}
