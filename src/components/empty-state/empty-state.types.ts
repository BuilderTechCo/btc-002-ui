import type { Size3 } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Ilustración del estado vacío (nombre de icono de la categoría `empty`) */
export type EmptyStateIllustration =
  | 'default'
  | 'folder'
  | 'inbox'
  | 'users'
  | 'package'
  | 'target'
  | 'building'
  | 'building2';

/** Tamaño del contenedor */
export type EmptyStateSize = Size3;

/** Acción principal (Button aún usa su API de `variant` heredada) */
export interface EmptyStateAction {
  /** Texto visible del botón */
  label: string;

  /** Acción al hacer click */
  onClick: () => void;

  /** Variante del botón (default: "primary") */
  variant?: 'primary' | 'outline' | 'ghost';

  /** Icono del botón (nombre del icono, no ReactNode) */
  icon?: string;
}

/** Acción secundaria */
export interface EmptyStateSecondaryAction {
  /** Texto visible del botón */
  label: string;

  /** Acción al hacer click */
  onClick: () => void;
}

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  /** Título principal */
  title: string;

  /** Descripción */
  description?: string;

  /** Ilustración (default: "default") */
  illustration?: EmptyStateIllustration;

  /** Acción principal */
  action?: EmptyStateAction;

  /** Acción secundaria */
  secondaryAction?: EmptyStateSecondaryAction;

  /** Tamaño del contenedor (default: "md") */
  size?: EmptyStateSize;

  /** Centrar el contenido (default: true) */
  centered?: boolean;
}
