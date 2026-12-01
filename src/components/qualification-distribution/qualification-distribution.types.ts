import type { HTMLAttributes } from 'react';
import type { WidgetLevel } from '@/lib/widgets/types';

export interface QualificationDistributionProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  levels: WidgetLevel[];
  /** organization */
  organization?: string;
  /** Enlace opcional para ver todos */
  href?: string;
}
