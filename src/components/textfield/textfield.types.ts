import type { Appearance } from '@/lib/types';

import type { Size3 } from '@/lib/types';

import type { IconCategory } from '@/lib/icon';

import type { ChangeEvent, InputHTMLAttributes } from 'react';

/** Apariencia del campo: superficie del input (glosario v1.0.0 — reservado a campos de formulario) */
export type TextFieldAppearance = Appearance;

/** @deprecated Usa `TextFieldAppearance`. */
export type TextFieldVariant = TextFieldAppearance;

/** Tamaño: altura + padding + tipografía (el campo conserva la escala sm–md–lg heredada) */
export type TextFieldSize = Size3;

/** Categoría semántica del icono (la misma de `Icon`) */
export type TextFieldIconCategory = IconCategory;

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'onChange'
> {
  /** Label visible del campo (se asocia al input con htmlFor/id) */
  label?: string;

  /** Placeholder */
  placeholder?: string;

  /** Valor controlado */
  value?: string;

  /** Valor por defecto (no controlado) */
  defaultValue?: string;

  /** Callback al cambiar: recibe el valor como primer argumento (regla de callbacks del glosario) */
  onChange?: (value: string, e: ChangeEvent<HTMLInputElement>) => void;

  /** Tipo de input */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

  /** @deprecated Usa `appearance`. */
  variant?: TextFieldVariant;
  /** @deprecated Usa `invalid`. */
  error?: boolean;
  /** @deprecated Usa `helpText`. */
  helperText?: string;
  /** @deprecated Usa `iconStart`. */
  leftIcon?: string;
  /** @deprecated Usa `iconStartCategory`. */
  leftIconCategory?: TextFieldIconCategory;
  /** @deprecated Usa `iconEnd`. */
  rightIcon?: string;
  /** @deprecated Usa `iconEndCategory`. */
  rightIconCategory?: TextFieldIconCategory;

  /** Apariencia de la superficie del input (default: "default") */
  appearance?: TextFieldAppearance;

  /** Tamaño (default: "md") */
  size?: TextFieldSize;

  /** Estado de validación inválido (glosario: `invalid`, no `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert" y se asocia vía aria-describedby) */
  errorMessage?: string;

  /** Texto de ayuda (se oculta cuando el campo es inválido) */
  helpText?: string;

  /** Icono al inicio del input (nombre del icono, no ReactNode) */
  iconStart?: string;

  /** Categoría del icono inicial */
  iconStartCategory?: TextFieldIconCategory;

  /** Icono al final del input (nombre del icono, no ReactNode) */
  iconEnd?: string;

  /** Categoría del icono final */
  iconEndCategory?: TextFieldIconCategory;

  /** Muestra un botón para vaciar el valor */
  clearable?: boolean;

  /** Muestra el toggle de visibilidad (solo con type="password") */
  showPasswordToggle?: boolean;

  /** Deshabilitado */
  disabled?: boolean;

  /** Solo lectura */
  readOnly?: boolean;

  /** Requerido */
  required?: boolean;

  /** Nombre del campo (para formularios) */
  name?: string;

  /** ID personalizado (por defecto usa useId) */
  id?: string;

  /** Clase adicional aplicada al contenedor */
  className?: string;
}
