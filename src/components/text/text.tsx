// @buildertechco/ui - Text Component
// Texto inline polimórfico (span, strong, em, code, small, label) con tamaño,
// peso, tono secundario y truncado; `as="code"` añade además la fuente mono

import { forwardRef, type ElementType } from 'react';
import { clsx } from '@/lib/classnames';
import type { TextProps } from './text.types';
import { textStyles } from './text.styles';

export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      as = 'span',
      size = 'body',
      weight,
      muted = false,
      truncate = false,
      className = '',
      ...props
    },
    ref,
  ) => {
    const Tag = as as ElementType;

    return (
      <Tag
        ref={ref}
        className={clsx(
          textStyles.size[size],
          weight && textStyles.weight[weight],
          muted ? textStyles.color.secondary : textStyles.color.primary,
          truncate && 'truncate',
          as === 'code' && textStyles.code,
          className,
        )}
        {...props}
      />
    );
  },
);

Text.displayName = 'Text';

export default Text;
