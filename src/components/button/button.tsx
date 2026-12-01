// @buildertechco/ui - Button Component
// Botón principal con tone/emphasis del glosario (brand|neutral|success|warning|danger|info
// × strong|soft|outline|quiet). Tamaños: xs–xl. Estados: loading, disabled.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon, type IconSize } from '@/lib/icon';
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
    const SPINNER_PX: Record<IconSize, number> = {
      xs: 14,
      sm: 16,
      md: 18,
      lg: 20,
      xl: 24,
    };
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
          <svg
            className='animate-spin'
            width={SPINNER_PX[iconSize]}
            height={SPINNER_PX[iconSize]}
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            aria-hidden='true'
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
