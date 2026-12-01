import type { Size3 } from '@/lib/types';

import type { HTMLAttributes, ReactNode } from 'react';

/** Tamaño de la tarjeta */
export type KpiSize = Size3;

/**
 * Dirección favorable del cambio (glosario v1.0.0, widgets):
 * el tono del delta se deriva de `change` y `goodWhen`.
 */
export type KpiGoodWhen = 'up' | 'down';

/** Dirección del cambio derivada del texto de `change` */
export type KpiChangeDirection = 'up' | 'down' | 'flat';

export interface KpiProps extends HTMLAttributes<HTMLDivElement> {
  /** Etiqueta del indicador */
  label: string;

  /** Valor principal (texto o nodo) */
  value: ReactNode;

  /** Texto de variación (ej: "+12%"); vacío o ausente → delta neutro */
  change?: string;

  /** Dirección favorable del cambio (default: "up") */
  goodWhen?: KpiGoodWhen;

  /** Texto de ayuda adicional */
  hint?: string;

  /** Tamaño de la tarjeta (default: "md") */
  size?: KpiSize;
}
