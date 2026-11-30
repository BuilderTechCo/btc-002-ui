import type { ImgHTMLAttributes, ReactNode } from 'react';

/** Ajuste de la imagen dentro de su contenedor */
export type ImageFit = 'cover' | 'contain' | 'fill' | 'none';

/** Proporción del contenedor */
export type ImageRatio = 'auto' | '1/1' | '4/3' | '16/9' | '21/9';

/** Radio de esquina en la escala canónica del DS (glosario v1.0.0, D1) */
export type ImageRadius = 'md' | 'full';

export interface ImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt'
> {
  /** Texto alternativo (obligatorio) */
  alt: string;

  /** Ajuste de la imagen dentro de su contenedor (default: "cover") */
  fit?: ImageFit;

  /** Proporción del contenedor (default: "auto") */
  ratio?: ImageRatio;

  /** Radio de esquina en la escala canónica `md` | `full` (default: "md") */
  radius?: ImageRadius;

  /** Caption debajo de la imagen (envuelve en figure) */
  caption?: ReactNode;
}
