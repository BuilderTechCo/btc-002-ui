import type { HTMLAttributes } from 'react';

/** Comportamiento de apertura: `single` reemplaza, `multiple` añade/quita */
export type AccordionType = 'single' | 'multiple';

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Comportamiento de apertura: single reemplaza, multiple añade/quita */
  type?: AccordionType; // default: "single"

  /** Permite cerrar los items abiertos */
  collapsible?: boolean; // default: true

  /** Items abiertos (controlado) */
  value?: string[];

  /** Items abiertos iniciales (no controlado) */
  defaultValue?: string[];

  /** Callback al cambiar los items abiertos */
  onValueChange?: (value: string[]) => void;
}

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Identificador único del item dentro del acordeón */
  value: string;
}

export type AccordionTriggerProps = HTMLAttributes<HTMLButtonElement>;

export type AccordionContentProps = HTMLAttributes<HTMLDivElement>;
