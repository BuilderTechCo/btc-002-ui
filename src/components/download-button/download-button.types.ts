import type { ActionEmphasis } from '@/lib/types';

import type { Size3 } from '@/lib/types';

import type { AnchorHTMLAttributes } from 'react';

/** Peso visual del botón (glosario v1.0.0: `emphasis`; `primary`→`strong`, `ghost`→`quiet`) */
export type DownloadButtonEmphasis = ActionEmphasis;

/** Tamaño del botón */
export type DownloadButtonSize = Size3;

export interface DownloadButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** URL del recurso a descargar */
  href: string;

  /** Nombre sugerido del archivo; true usa el nombre original del recurso */
  download?: string | boolean; // default: true (nombre original)

  /** Peso visual del botón; siempre usa `tone="brand"` interno */
  emphasis?: DownloadButtonEmphasis; // default: "outline"

  /** Tamaño del botón */
  size?: DownloadButtonSize; // default: "md"

  /** Icono al inicio del texto (category "action"; nombre del icono, no ReactNode) */
  iconStart?: string;

  /** Icono al final del texto (category "action"); por defecto "download" */
  iconEnd?: string;

  /** Ancho completo */
  fullWidth?: boolean; // default: false
}
