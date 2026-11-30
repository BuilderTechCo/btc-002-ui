// @buildertechco/ui - Progress Component
// Barra de progreso accesible (ARIA role="progressbar") con tones de color y tamaños
// value undefined = indeterminado (fill al 40% con animate-pulse)

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { ProgressProps } from './progress.types';
import { progressStyles } from './progress.styles';

/** Porcentaje determinado del relleno para el modo indeterminado */
const INDETERMINATE_PERCENT = 40;

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value,
      max = 100,
      label,
      showValue = false,
      size = 'md',
      tone = 'brand',
      className = '',
      ...props
    },
    ref,
  ) => {
    const isDeterminate = typeof value === 'number' && Number.isFinite(value);
    const safeMax = max > 0 ? max : 100;

    // Valor acotado al rango [0, max] para el relleno y aria-valuenow
    const clampedValue = isDeterminate
      ? Math.min(Math.max(value as number, 0), safeMax)
      : undefined;

    const percent = isDeterminate
      ? ((clampedValue as number) / safeMax) * 100
      : INDETERMINATE_PERCENT;

    return (
      <div
        ref={ref}
        role='progressbar'
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={isDeterminate ? clampedValue : undefined}
        aria-label={label}
        aria-busy={isDeterminate ? undefined : true}
        className={clsx(progressStyles.wrapper, className)}
        {...props}
      >
        <div className={clsx(progressStyles.track, progressStyles.size[size])}>
          <div
            className={clsx(
              progressStyles.fill,
              progressStyles.tone[tone],
              !isDeterminate && 'animate-pulse',
            )}
            style={{ width: `${percent}%` }}
          />
        </div>

        {showValue && isDeterminate && (
          <span className={progressStyles.value}>{Math.round(percent)}%</span>
        )}
      </div>
    );
  },
);

Progress.displayName = 'Progress';

export default Progress;
