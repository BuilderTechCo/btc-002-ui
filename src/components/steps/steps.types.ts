import type { Orientation } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Definición de un paso del flujo */
export interface StepItem {
  /** Etiqueta del paso */
  label: string;

  /** Descripción opcional del paso */
  description?: string;
}

/** Orientación del indicador */
export type StepsOrientation = Orientation;

/** Estado visual de un paso */
export type StepState = 'completed' | 'current' | 'pending';

export interface StepsProps extends HTMLAttributes<HTMLElement> {
  /** Definición de los pasos, en orden */
  steps: StepItem[];

  /** Índice del paso actual, 0-based (default: 0) */
  current?: number;

  /** Orientación del indicador (default: "horizontal") */
  orientation?: StepsOrientation;

  /** Si los pasos completados son navegables (botones) (default: false) */
  clickable?: boolean;

  /** Callback al hacer click en un paso completado; recibe el índice */
  onStepClick?: (index: number) => void;

  /** Etiqueta accesible del nav (default: "Pasos") */
  'aria-label'?: string;
}
