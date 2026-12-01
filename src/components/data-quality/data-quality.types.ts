import type { HTMLAttributes } from 'react';
import type { WidgetField } from '@/lib/widgets/types';

export interface DataQualityProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  fields: WidgetField[];
  /** threshold */
  threshold?: number | string;
  /** Enlace opcional para ver todos */
  href?: string;
}
