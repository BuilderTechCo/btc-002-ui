import type { HTMLAttributes } from 'react';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Etiqueta accesible del nav interior (default: "Navegación lateral") */
  label?: string;

  /** Estado colapsado: aplica el ancho reducido tokenizado (default: false) */
  collapsed?: boolean;
}
