// @buildertechco/ui - Heading Component
// Encabezado semántico (h1-h6) con nivel, tamaño, alineación, peso y truncado
// El tamaño por defecto depende del nivel; si se indica `size`, tiene prioridad

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { HeadingProps } from './heading.types';
import { headingStyles } from './heading.styles';

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      level = 2,
      size,
      align,
      weight = 'regular',
      truncate = false,
      className = '',
      ...props
    },
    ref,
  ) => {
    const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

    return (
      <Tag
        ref={ref}
        className={clsx(
          headingStyles.sizeByLevel[level],
          size && headingStyles.size[size],
          weight !== 'regular' && headingStyles.weight[weight],
          align && headingStyles.align[align],
          truncate && 'truncate',
          className,
        )}
        {...props}
      />
    );
  },
);

Heading.displayName = 'Heading';

export default Heading;
