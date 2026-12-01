import type { StatusTone } from '@/lib/types';

import type { Alignment } from '@/lib/types';

import type { Size3 } from '@/lib/types';

import type { IconCategory } from '@/lib/icon';

import type { AnchorHTMLAttributes, ReactNode } from 'react';

/** Tono del badge de notificación (glosario v1.0.0: `badgeTone`, antes `badgeVariant`) */
export type NavLinkBadgeTone = StatusTone;

/** Alineación del contenido (glosario: start/center/end, antes left/center) */
export type NavLinkAlign = Alignment;

/** Tamaño del padding del enlace */
export type NavLinkPadding = Size3;

/** Categoría semántica del icono (la misma de `Icon`) */
export type NavLinkIconCategory = IconCategory;

export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Texto del enlace */
  children: ReactNode;

  /** Icono (uno, al inicio del texto — nombre del icono, no ReactNode) */
  icon?: string;

  /** @deprecated Usa `icon`. */
  leftIcon?: string;

  /** @deprecated Usa `badgeTone`. */
  badgeVariant?: NavLinkBadgeTone;

  /** Categoría del icono */
  iconCategory?: NavLinkIconCategory;

  /** Badge de notificación */
  badge?: string | number;

  /** Tono del badge (default: "brand") */
  badgeTone?: NavLinkBadgeTone;

  /** Enlace activo (aria-current="page") */
  active?: boolean;

  /** Deshabilitado */
  disabled?: boolean;

  /** Alineación del contenido (default: "start") */
  align?: NavLinkAlign;

  /** Tamaño del padding (default: "md") */
  padding?: NavLinkPadding;
}
