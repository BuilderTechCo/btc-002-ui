import type { HTMLAttributes } from 'react';
import type { WidgetCompanyScore } from '@/lib/widgets/types';

export interface TopProspectsProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  items: WidgetCompanyScore[];
  /** limit */
  limit?: number;
  /** sort */
  sort?: string;
  /** Enlace opcional para ver todos */
  href?: string;
}
