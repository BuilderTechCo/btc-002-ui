import type { HTMLAttributes } from 'react';
import type { WidgetNoFollowUp } from '@/lib/widgets/types';

export interface NoFollowUpProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  items: WidgetNoFollowUp[];
  /** days */
  days?: number;
  /** href */
  href?: string;
}
