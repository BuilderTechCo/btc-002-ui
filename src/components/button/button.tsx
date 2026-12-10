// @buildertechco/ui - Button Component
// Botón principal con tone/emphasis del glosario (brand|neutral|success|warning|danger|info
// × strong|soft|outline|quiet). Tamaños: xs–xl. Estados: loading, disabled.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon, type IconSize } from '@/lib/icon';
import { Spinner } from '@/lib/spinner';
import type { ButtonProps } from './button.types';
import { buttonStyles } from './button.styles';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      tone = 'brand',
      emphasis = 'strong',
      size = 'md',
      loading = false,
      disabled,
      iconStart,
      iconStartCategory = 'action',
      iconEnd,
      iconEndCategory = 'action',
      fullWidth = false,
      className = '',
      children,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const iconSize: IconSize = size;
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type='button'
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading || undefined}
        aria-label={ariaLabel}
        className={clsx(
          buttonStyles.base,
          buttonStyles.tone[tone][emphasis],
          buttonStyles.size[size],
          fullWidth && 'w-full',
          buttonStyles.state({ disabled, loading }),
          className,
        )}
        {...props}
      >
        {loading ? (
          <Spinner size={iconSize} />
        ) : iconStart ? (
          <Icon
            name={iconStart}
            category={iconStartCategory}
            size={iconSize}
            aria-hidden='true'
          />
        ) : null}

        {children}

        {!loading && iconEnd && (
          <Icon
            name={iconEnd}
            category={iconEndCategory}
            size={iconSize}
            aria-hidden='true'
          />
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';

export default Button;
