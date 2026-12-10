// @buildertechco/ui - Spinner Component
// Único spinner del DS: reemplaza los SVG inline duplicados en Button,
// Select y LoadingState. Hereda el color de `currentColor` salvo `color`.

import type { SVGAttributes } from 'react';
import { clsx } from '../classnames';

import type { IconSize } from '../icon';

/** Tamaño del spinner (misma escala xs–xl que `Icon`) */
export type SpinnerSize = IconSize;

export interface SpinnerProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  'color'
> {
  /** Tamaño: token xs–xl o píxeles (default: "md" = 18px) */
  size?: SpinnerSize | number;

  /**
   * Color CSS (p. ej. `var(--btc-brand)`). Por defecto hereda `currentColor`
   * del contexto, como los spinners inline originales.
   */
  color?: string;

  /** Etiqueta accesible. Si se omite, el spinner es decorativo (`aria-hidden`) */
  'aria-label'?: string;
}

/** Píxeles por token: preserva el tamaño histórico de Button y Select */
const SPINNER_PX: Record<SpinnerSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
};

export function Spinner({
  size = 'md',
  color,
  className = '',
  style,
  'aria-label': ariaLabel,
  ...props
}: SpinnerProps) {
  const px = typeof size === 'number' ? size : SPINNER_PX[size];
  const labelled = ariaLabel !== undefined;

  return (
    <svg
      {...props}
      className={clsx('animate-spin', className)}
      width={px}
      height={px}
      viewBox='0 0 24 24'
      fill='none'
      role={labelled ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={labelled ? undefined : true}
      style={color ? { ...style, color } : style}
    >
      <circle
        className='opacity-25'
        cx='12'
        cy='12'
        r='10'
        stroke='currentColor'
        strokeWidth='3'
      />
      <path
        className='opacity-75'
        fill='currentColor'
        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
      />
    </svg>
  );
}

export default Spinner;
