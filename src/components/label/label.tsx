// @buildertechco/ui - Label Component
// Label nativo accesible con required, hint (antes helpText) e invalid (antes error)

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { LabelProps } from './label.types';
import { labelStyles } from './label.styles';

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      children,
      required = false,
      hint,
      invalid = false,
      size = 'md',
      className = '',
      htmlFor,
      ...props
    },
    ref,
  ) => {
    return (
      <label
        ref={ref}
        htmlFor={htmlFor}
        className={clsx(
          labelStyles.base,
          labelStyles.size[size],
          invalid ? labelStyles.color.invalid : labelStyles.color.valid,
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        {required && (
          <span className={labelStyles.required} aria-hidden='true'>
            *
          </span>
        )}
        {hint && !invalid && <span className={labelStyles.hint}>{hint}</span>}
      </label>
    );
  },
);

Label.displayName = 'Label';

export default Label;
