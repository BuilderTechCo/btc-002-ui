// @buildertechco/ui - LinkButton Component
// Enlace con apariencia de botón: href real + tone/emphasis del glosario.
// Es un enlace, no un button; no simula navegación.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { LinkButtonProps } from './link-button.types';
import { linkButtonStyles } from './link-button.styles';

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  (
    {
      tone = 'brand',
      emphasis = 'soft',
      size = 'md',
      label,
      iconStart,
      iconStartCategory = 'action',
      iconEnd,
      iconEndCategory = 'action',
      external = false,
      fullWidth = false,
      disabled,
      href,
      tabIndex,
      'aria-disabled': ariaDisabled,
      onClick,
      children,
      className = '',
      ...props
    },
    ref,
  ) => {
    const content = label ?? children;

    return (
      <a
        ref={ref}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
        aria-disabled={disabled || ariaDisabled}
        tabIndex={disabled ? -1 : tabIndex}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
        className={clsx(
          linkButtonStyles.base,
          linkButtonStyles.tone[tone][emphasis],
          linkButtonStyles.size[size],
          fullWidth && 'w-full',
          linkButtonStyles.state(disabled),
          className,
        )}
      >
        {iconStart && (
          <Icon
            name={iconStart}
            category={iconStartCategory}
            size='sm'
            aria-hidden='true'
          />
        )}
        {content}
        {iconEnd && (
          <Icon
            name={iconEnd}
            category={iconEndCategory}
            size='sm'
            aria-hidden='true'
          />
        )}
      </a>
    );
  },
);

LinkButton.displayName = 'LinkButton';

export default LinkButton;
