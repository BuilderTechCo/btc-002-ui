import type { InputHTMLAttributes, ReactNode } from 'react';

/** Orientación de las opciones del grupo */
export type RadioGroupOrientation = 'vertical' | 'horizontal';

export interface RadioGroupProps {
  /** Valor controlado */
  value?: string;

  /** Valor inicial (no controlado) */
  defaultValue?: string;

  /** Callback al cambiar la selección; recibe el valor, nunca el evento */
  onValueChange?: (value: string) => void;

  /** Label del grupo */
  label?: string;

  /** Texto de ayuda (se oculta cuando el grupo es inválido) */
  helpText?: string;

  /** Estado de validación inválida (glosario v1.0.0; antes `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  errorMessage?: string;

  /** Orientación de las opciones (default: "vertical") */
  orientation?: RadioGroupOrientation;

  /** Deshabilitar todas las opciones */
  disabled?: boolean;

  /** Name del grupo (autogenerado con useId si no viene) */
  name?: string;

  /** Requerido */
  required?: boolean;

  /** Clases adicionales */
  className?: string;

  /** Opciones (Radio) */
  children?: ReactNode;
}

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'name' | 'onChange'
> {
  /** Valor de la opción */
  value: string;

  /** Label de la opción */
  label?: ReactNode;

  /** Descripción secundaria */
  description?: string;
}
