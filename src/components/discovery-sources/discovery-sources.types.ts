import type { HTMLAttributes } from 'react';
import type { WidgetSource } from '@/lib/widgets/types';

export interface DiscoverySourcesProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  sources: WidgetSource[];
  /** otherLabel */
  otherLabel?: string;
  /** organization */
  organization?: string;
  /** Enlace opcional para ver todos */
  href?: string;
}
