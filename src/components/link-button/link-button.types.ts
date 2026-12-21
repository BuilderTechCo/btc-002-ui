import type { Emphasis } from '@/lib/types';

import type { Tone } from '@/lib/types';

import type { IconCategory, IconSize } from '@/lib/icon';

import type { AnchorHTMLAttributes } from 'react';

/** Color semántico del enlace (glosario v1.0.0) */
export type LinkButtonTone = Tone;

/** Peso visual del enlace (glosario v1.0.0) */
export type LinkButtonEmphasis = Emphasis;

/** Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl) */
export type LinkButtonSize = IconSize;

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Color semántico (default: "brand") */
  tone?: LinkButtonTone;

  /** Peso visual (default: "soft" — pies de widget, según glosario) */
  emphasis?: LinkButtonEmphasis;

  /** Tamaño: altura + padding + tipografía (default: "md") */
  size?: LinkButtonSize;

  /** Texto visible del enlace (alternativa a `children`) */
  label?: string;

  /** Icono al inicio del texto (nombre del icono, no ReactNode) */
  iconStart?: string;

  /** Categoría del icono inicial */
  iconStartCategory?: IconCategory;

  /** Icono al final del texto (nombre del icono, no ReactNode) */
  iconEnd?: string;

  /** Categoría del icono final */
  iconEndCategory?: IconCategory;

  /** Deshabilita la interacción: aria-disabled, fuera del orden de Tab y activación bloqueada */
  disabled?: boolean;

  /** Abre en pestaña nueva (`target="_blank"` + `rel="noopener noreferrer"`) */
  external?: boolean;

  /** Ancho completo */
  fullWidth?: boolean;
}
