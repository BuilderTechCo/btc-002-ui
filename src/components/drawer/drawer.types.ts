import type { Size3 } from '@/lib/types';

import type { ReactNode } from 'react';

/**
 * Posición de la viewport desde la que se ancla el panel (glosario v1.0.0:
 * `placement`; `left`→`start`, `right`→`end`). En LTR `start` ancla a la
 * izquierda y `end` a la derecha.
 */
export type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

/**
 * Tamaño del panel. El glosario reserva `full` para Dialog e Image: para un
 * panel a pantalla completa usa `Dialog`.
 */
export type DrawerSize = Size3;

export interface DrawerProps {
  /** Si el drawer está abierto */
  open: boolean;

  /** Callback al cerrar */
  onClose: () => void;

  /** Posición de la viewport desde la que se ancla el panel */
  placement?: DrawerPlacement; // default: "end"

  /** Título del drawer */
  title?: ReactNode;

  /** Descripción para accesibilidad */
  description?: string;

  /** Tamaño del panel (pantalla completa: usa Dialog) */
  size?: DrawerSize; // default: "md"

  /** Si se cierra al hacer click en el overlay */
  closeOnOverlayClick?: boolean; // default: true

  /** Si se cierra con Escape */
  closeOnEscape?: boolean; // default: true

  /** Renderizar en portal (por defecto en document.body) */
  portal?: boolean; // default: true

  /** ID de un contenedor portal explícito. Si no existe, se usa document.body */
  portalId?: string;

  /** Contenido del drawer */
  children?: ReactNode;

  /** Clases adicionales para el panel */
  className?: string;
}
