// @buildertechco/ui - Badge Component
// Etiqueta semántica: tone (brand|neutral|success|warning|danger|info)
// × emphasis (strong|soft|outline). Tamaños: xs–xl. Removible, con icono.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { BadgeProps } from './badge.types';
import { badgeStyles } from './badge.styles';

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      tone = 'neutral',
      emphasis = 'strong',
      size = 'md',
      icon,
      iconCategory = 'status',
      removable = false,
      onRemove,
      removeLabel = 'Eliminar',
      className = '',
      ...props
    },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={clsx(
          badgeStyles.base,
          badgeStyles.tone[tone][emphasis],
          badgeStyles.size[size],
          removable && badgeStyles.removable,
          className,
        )}
        {...props}
      >
        {icon && (
          <Icon
            name={icon}
            category={iconCategory}
            size='xs'
            aria-hidden='true'
          />
        )}
        <span>{children}</span>
        {removable && (
          <button
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            className={clsx(
              'inline-flex min-w-btc-6 min-h-btc-6 items-center justify-center rounded-btc-full',
              'hover:bg-btc-text-primary/10 transition-btc-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current',
              badgeStyles.remove[size],
            )}
            aria-label={removeLabel}
          >
            <Icon name='close' category='action' size='xs' aria-hidden='true' />
          </button>
        )}
      </span>
    );
  },
);

Badge.displayName = 'Badge';

export default Badge;
