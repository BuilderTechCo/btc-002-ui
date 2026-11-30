import type { HTMLAttributes } from 'react';

/** Ancho máximo del contenedor (utilidades de estructura de Tailwind permitidas) */
export type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** Padding horizontal (0 = sin padding) */
export type ContainerPadding = 0 | 2 | 4 | 6 | 8;

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Ancho máximo del contenedor (default: "lg") */
  maxWidth?: ContainerMaxWidth;

  /** Centra horizontalmente con mx-auto (default: true) */
  centered?: boolean;

  /** Padding horizontal (0 = sin padding) (default: 4) */
  padding?: ContainerPadding;
}
