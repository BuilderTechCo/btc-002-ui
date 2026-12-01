import type { HTMLAttributes } from 'react';
import type { WidgetEvent } from '@/lib/widgets/types';

export interface RecentActivityProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  events: WidgetEvent[];
  /** limit */
  limit?: number;
  /** Enlace opcional para ver todos */
  href?: string;
}
