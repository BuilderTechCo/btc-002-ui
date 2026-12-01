import type { HTMLAttributes } from 'react';

export interface ProspectCardProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** company */
  company?: string;
  /** status */
  status?: string;
  /** score */
  score?: number | string;
  /** organization */
  organization?: string;
  /** actionLabel */
  actionLabel?: string;
  /** onAction */
  onAction?: () => void;
  /** lastActivity */
  lastActivity?: string;
  /** Enlace opcional para ver todos */
  href?: string;
}
