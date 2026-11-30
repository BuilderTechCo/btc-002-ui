import type { Size2 } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/**
 * Estado de la red o del servicio (semántica de dominio; el glosario no lo
 * sustituye por `tone`). Cada estado mapea su color de punto:
 * operational→success · degraded→warning · outage→danger · maintenance→info
 */
export type StatusNetworkStatus =
  'operational' | 'degraded' | 'outage' | 'maintenance';

/** Escala aplicable del indicador (glosario: xs–xl no aplica aquí; solo sm|md) */
export type StatusNetworkSize = Size2;

export interface StatusNetworkProps extends HTMLAttributes<HTMLDivElement> {
  /** Estado de la red o del servicio */
  status?: StatusNetworkStatus; // default: "operational"

  /** Título del estado; si se omite, se usa el título por defecto del estado */
  title?: string;

  /** Mensaje opcional que complementa el estado */
  message?: string;

  /** Tamaño del indicador (tipografía del título) */
  size?: StatusNetworkSize; // default: "md"
}
