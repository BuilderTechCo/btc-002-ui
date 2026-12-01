import type { Emphasis } from '@/lib/types';

import type { Tone } from '@/lib/types';

import type { IconCategory, IconSize } from '@/lib/icon';

import type { ButtonHTMLAttributes } from 'react';

/** Color semántico del botón (glosario v1.0.0) */
export type ButtonTone = Tone;

/** Peso visual del botón (glosario v1.0.0) */
export type ButtonEmphasis = Emphasis;

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type ButtonSize = IconSize;

/** Categoría semántica del icono (vía `Icon` wrapper) */
export type ButtonIconCategory = IconCategory;

/** @deprecated Usa `tone` + `emphasis`. Se mantiene por compatibilidad. */
export type ButtonVariant =
  | 'primary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-outline'
  | 'info'
  | 'info-outline';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Color semántico (default: "brand") */
  tone?: ButtonTone;

  /** Peso visual (default: "strong") */
  emphasis?: ButtonEmphasis;

  /** Tamaño: altura + padding + tipografía (default: "md") */
  size?: ButtonSize;

  /** Muestra un spinner, deshabilita la interacción y aplica `aria-busy` */
  loading?: boolean;

  /** Icono al inicio del texto (nombre del icono, no ReactNode) */
  iconStart?: string;

  /** Categoría del icono inicial (default: "action") */
  iconStartCategory?: ButtonIconCategory;

  /** Icono al final del texto (nombre del icono, no ReactNode) */
  iconEnd?: string;

  /** Categoría del icono final (default: "action") */
  iconEndCategory?: ButtonIconCategory;

  /** Ancho completo */
  fullWidth?: boolean;
}
