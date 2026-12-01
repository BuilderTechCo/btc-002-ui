import type { HTMLAttributes } from 'react';
import type { WidgetStage } from '@/lib/widgets/types';

export interface ProspectingFunnelProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  stages: WidgetStage[];
  /** organization */
  organization?: string;
}
