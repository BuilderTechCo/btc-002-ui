import type { HTMLAttributes } from 'react';

/** Tipo estructural del placeholder (glosario v1.0.0: `kind`, antes `variant`) */
export type SkeletonKind = 'text' | 'circle' | 'rect' | 'card' | 'table-row';

/** @deprecated Usa `SkeletonKind`. */
export type SkeletonVariant = SkeletonKind;

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Tipo estructural del placeholder (default: "text") */
  kind?: SkeletonKind;

  /** @deprecated Usa `kind`. */
  variant?: SkeletonVariant;

  /** Ancho (px si es number; por defecto 100%, o 40px en circle) */
  width?: string | number;

  /** Alto (px si es number) */
  height?: string | number;

  /** Número de líneas (solo kind="text"; default: 1) */
  lines?: number;

  /** Animación de pulso (default: true) */
  animated?: boolean;
}
