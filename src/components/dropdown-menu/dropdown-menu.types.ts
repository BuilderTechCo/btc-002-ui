import type { Side } from '@/lib/types';

import type { Alignment } from '@/lib/types';

import type { IconCategory } from '@/lib/icon';

// @buildertechco/ui - DropdownMenu Types
// Contrato TypeScript del menú desplegable (glosario v1.0.0):
// anclaje con `side` (`left|right` → `start|end`) y `placement` (antiguo `align`).

import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Lado del trigger donde se ancla el panel (glosario: `left|right` → `start|end`) */
export type DropdownMenuSide = Side;

/** Anclaje del panel a lo largo del lado del trigger (posición — glosario: `placement`, no `align`) */
export type DropdownMenuPlacement = Alignment;

/** Categoría semántica del icono (la misma de `Icon`) */
export type DropdownMenuIconCategory = IconCategory;

export interface DropdownMenuProps {
  /** Contenido del menú: `Trigger` + `Content` (o render prop con `{ open, onOpenChange }`) */
  children: ReactNode;

  /** Modo modal (reserva de API; declarado sin efecto hoy) */
  modal?: boolean;

  /** Callback al abrir/cerrar el menú */
  onOpenChange?: (open: boolean) => void;
}

export interface DropdownMenuTriggerProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> {
  children: ReactNode;

  /** Obligatorio para accesibilidad: describe la acción del menú */
  'aria-label': string;
}

export interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;

  /** Lado del trigger donde se ancla el panel (default: "bottom") */
  side?: DropdownMenuSide;

  /** Anclaje del panel a lo largo del lado del trigger (default: "start") */
  placement?: DropdownMenuPlacement;

  /** @deprecated Usa `placement` (o `side` para el eje principal). */
  align?: DropdownMenuPlacement;

  /** Separación en px entre trigger y panel (default: 4) */
  sideOffset?: number;

  /** Reubica el panel para evitar colisiones con el viewport (default: true) */
  avoidCollisions?: boolean;
}

export interface DropdownMenuItemProps extends Omit<
  HTMLAttributes<HTMLButtonElement>,
  'onSelect'
> {
  children: ReactNode;

  /** Deshabilita la opción */
  disabled?: boolean;

  /** Sangría extra (opciones sin icono bajo una sección) */
  inset?: boolean;

  /** Atajo de teclado visible */
  shortcut?: string;

  /** Icono de la opción (nombre del icono, no ReactNode) */
  icon?: string;

  /** Categoría del icono (default: "action") */
  iconCategory?: DropdownMenuIconCategory;

  /** Callback al seleccionar (recibe el valor de la opción) */
  onSelect?: (value: string) => void;
}

export interface DropdownMenuCheckboxItemProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  /** Estado marcado (`aria-checked`) */
  checked?: boolean;

  /** Deshabilita la opción */
  disabled?: boolean;

  /** Valor de la opción */
  value: string;

  /** Callback al alternar: recibe el estado (regla de callbacks del glosario) */
  onCheckedChange?: (checked: boolean) => void;
}

export interface DropdownMenuRadioItemProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  /** Estado marcado (`aria-checked`) */
  checked?: boolean;

  /** Deshabilita la opción */
  disabled?: boolean;

  /** Valor de la opción */
  value: string;

  /** Callback al seleccionar: recibe el valor (regla de callbacks del glosario) */
  onCheckedChange?: (value: string) => void;
}

export type DropdownMenuSeparatorProps = HTMLAttributes<HTMLHRElement>;

export interface DropdownMenuLabelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;

  /** Sangría extra para alinear con opciones sin icono */
  inset?: boolean;
}
