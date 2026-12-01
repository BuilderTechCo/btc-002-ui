import type { IconSize } from '@/lib/icon';

import type { InputHTMLAttributes } from 'react';

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type PasswordFieldSize = IconSize;

export interface PasswordFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'size'
> {
  /** Valor del campo, notificado en cada cambio; recibe el valor, nunca el evento */
  onValueChange?: (value: string) => void;

  /** Label del input */
  label?: string;

  /** Texto de ayuda (se oculta cuando el campo es inválido) */
  helpText?: string;

  /** Estado de validación inválida (glosario v1.0.0; antes `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  errorMessage?: string;

  /** Tamaño: altura + padding + tipografía (default: "md") */
  size?: PasswordFieldSize;

  /** Mostrar botón para alternar visibilidad */
  showToggle?: boolean; // default: true

  /** Mostrar lista informativa de requisitos (sin validación) */
  showRequirements?: boolean; // default: false
}
