import type { IconSize } from '@/lib/icon';

import type { TextareaHTMLAttributes } from 'react';

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type TextAreaSize = IconSize;

/** Dirección de redimensionado del textarea */
export type TextAreaResize = 'none' | 'vertical' | 'both';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label del textarea */
  label?: string;

  /** Texto de ayuda (se oculta cuando el campo es inválido) */
  helpText?: string;

  /** Estado de validación inválida (glosario v1.0.0; antes `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert") */
  errorMessage?: string;

  /** Tamaño: altura + padding + tipografía (default: "md") */
  size?: TextAreaSize;

  /** Dirección de redimensionado (default: "vertical") */
  resize?: TextAreaResize;

  /** Contador de caracteres (solo visual; usa maxLength si viene) */
  showCount?: boolean;
}
