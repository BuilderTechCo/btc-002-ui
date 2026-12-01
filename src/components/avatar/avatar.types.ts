import type { IconSize } from '@/lib/icon';

import type { HTMLAttributes } from 'react';

/** Tamaño del avatar */
export type AvatarSize = IconSize;

/**
 * Radio de esquina en la escala canónica del DS (glosario v1.0.0, D1):
 * "full" para personas y "md" para organizaciones (cuadrado redondeado).
 */
export type AvatarRadius = 'full' | 'md';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Nombre para generar las iniciales y el alt por defecto */
  name?: string;

  /** URL de la imagen */
  src?: string;

  /** Texto alternativo de la imagen (por defecto usa name) */
  alt?: string;

  /** Tamaño del avatar (default: "md") */
  size?: AvatarSize;

  /** Radio de esquina: "full" persona, "md" organización (default: "full") */
  radius?: AvatarRadius;
}
