import type { HTMLAttributes, ReactNode } from 'react';

/** Elemento de la miga de pan */
export interface BreadcrumbItem {
  /** Contenido visible del elemento */
  label: ReactNode;

  /** Enlace del elemento; el último normalmente no lo lleva */
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Elementos de la miga de pan, del nivel raíz al actual */
  items: BreadcrumbItem[];

  /** Etiqueta accesible del nav (default: "Miga de pan") */
  'aria-label'?: string;

  /**
   * Número máximo de elementos visibles: si hay más, los intermedios se
   * colapsan en un elemento de puntos suspensivos.
   */
  maxItems?: number;

  /** Separador personalizado entre elementos (por defecto, chevron-right) */
  separator?: ReactNode;
}
