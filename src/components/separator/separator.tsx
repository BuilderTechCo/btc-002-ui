// @buildertechco/ui - Separator Component
// Separador visual accesible (hr) con orientation, stroke, size y texto

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { SeparatorProps } from './separator.types';
import { separatorStyles } from './separator.styles';

export const Separator = forwardRef<HTMLHRElement, SeparatorProps>(
  (
    {
      orientation = 'horizontal',
      stroke = 'solid',
      size = 'sm',
      decorative = true,
      label,
      className = '',
      ...props
    },
    ref,
  ) => {
    const lineClasses = clsx(
      separatorStyles.stroke[stroke],
      separatorStyles.width[size][orientation],
      separatorStyles.color[size],
    );

    if (orientation === 'vertical') {
      return (
        <hr
          ref={ref}
          role={decorative ? 'none' : 'separator'}
          aria-orientation='vertical'
          aria-label={label}
          className={clsx(
            separatorStyles.layout.vertical,
            lineClasses,
            className,
          )}
          {...props}
        />
      );
    }

    if (label && !decorative) {
      return (
        <div
          role='separator'
          aria-orientation='horizontal'
          aria-label={label}
          className={clsx(separatorStyles.labeled, className)}
          {...props}
        >
          <hr
            ref={ref}
            className={clsx(separatorStyles.labeledLine, lineClasses)}
          />
          <span className={separatorStyles.labelText}>{label}</span>
          <hr className={clsx(separatorStyles.labeledLine, lineClasses)} />
        </div>
      );
    }

    return (
      <hr
        ref={ref}
        role={decorative ? 'none' : 'separator'}
        aria-orientation='horizontal'
        aria-label={label}
        className={clsx(
          separatorStyles.layout.horizontal,
          lineClasses,
          className,
        )}
        {...props}
      />
    );
  },
);

Separator.displayName = 'Separator';

export default Separator;
