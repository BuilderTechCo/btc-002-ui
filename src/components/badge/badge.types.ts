import type { Tone } from '@/lib/types';

import type { IconCategory, IconSize } from '@/lib/icon';

import type { HTMLAttributes } from 'react';

/** Color semántico del badge (glosario v1.0.0) */
export type BadgeTone = Tone;

/** Peso visual del badge (glosario v1.0.0) */
export type BadgeEmphasis = 'strong' | 'soft' | 'outline';

/** Tamaño del badge (glosario: xs–xl) */
export type BadgeSize = IconSize;

/** Categoría semántica del icono (vía `Icon` wrapper) */
export type BadgeIconCategory = IconCategory;

/** @deprecated Usa `tone` + `emphasis`. */
export type BadgeVariant =
  'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Contenido del badge */
  children: React.ReactNode;

  /** Color semántico (default: "neutral") */
  tone?: BadgeTone;

  /** Peso visual (default: "strong") */
  emphasis?: BadgeEmphasis;

  /** Tamaño (default: "md") */
  size?: BadgeSize;

  /** @deprecated Usa `tone` + `emphasis`. */
  variant?: BadgeVariant;

  /** Icono previo al texto (nombre del icono, no ReactNode) */
  icon?: string;

  /** Categoría del icono (default: "status") */
  iconCategory?: BadgeIconCategory;

  /** Muestra el botón de quitar */
  removable?: boolean;

  /** Se dispara al quitar el badge */
  onRemove?: () => void;

  /** Texto accesible del botón de quitar (default: "Eliminar") */
  removeLabel?: string;
}
