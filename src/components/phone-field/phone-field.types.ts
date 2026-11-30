import type { IconSize } from '@/lib/icon';

import type { InputHTMLAttributes } from 'react';

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type PhoneFieldSize = IconSize;

export interface PhoneFieldProps extends Omit<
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
  size?: PhoneFieldSize;

  /** Prefijo de país visual (ej: "+34"); no es editable ni parte del valor */
  countryCode?: string;

  /** Callback con el valor de texto del input; recibe el valor, nunca el evento */
  onValueChange?: (value: string) => void;
}
