import type { HTMLAttributes } from 'react';
import type { WidgetState } from '@/lib/widgets/types';

export interface ResearchQueueProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** Datos recibidos del consumidor */
  states: WidgetState[];
  /** organization */
  organization?: string;
}
