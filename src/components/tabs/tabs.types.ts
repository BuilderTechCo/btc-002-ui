import type { Orientation } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Orientación de la lista de pestañas */
export type TabsOrientation = Orientation;

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor de la pestaña activa (controlado) */
  value?: string;

  /** Valor inicial en modo no controlado */
  defaultValue?: string;

  /** Callback al cambiar la pestaña activa; recibe el valor, nunca el evento */
  onValueChange?: (value: string) => void;

  /** Orientación de la lista de pestañas (default: "horizontal") */
  orientation?: TabsOrientation;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  /** Etiqueta accesible de la lista (recomendado) */
  'aria-label'?: string;
}

export interface TabsTabProps extends HTMLAttributes<HTMLButtonElement> {
  /** Valor que identifica la pestaña (único dentro del grupo) */
  value: string;

  /** Si la pestaña está deshabilitada */
  disabled?: boolean;
}

export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor de la pestaña a la que pertenece el panel */
  value: string;
}
