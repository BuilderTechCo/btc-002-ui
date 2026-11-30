// @buildertechco/ui - NavLink Component
// Enlace de navegación accesible con estado activo, icono, badge y navegación por teclado.
// Vocabulario del glosario v1.0.0: icon, badgeTone, align start/center/end.

import { forwardRef, type KeyboardEvent, type MouseEvent } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { NavLinkProps } from './nav-link.types';
import { navLinkStyles } from './nav-link.styles';

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  (
    {
      children,
      icon,
      leftIcon,
      iconCategory = 'nav',
      badge,
      badgeTone,
      badgeVariant,
      active = false,
      disabled = false,
      align = 'start',
      padding = 'md',
      className = '',
      onClick,
      ...props
    },
    ref,
  ) => {
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        e.preventDefault();
        return;
      }
      onClick?.(e);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
      if (disabled) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Dispara el click nativo para que onClick reciba un MouseEvent real
        e.currentTarget.click();
      }
    };

    return (
      <a
        ref={ref}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-current={active ? 'page' : undefined}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        className={clsx(
          navLinkStyles.base,
          navLinkStyles.padding[padding],
          navLinkStyles.align[align],
          active ? navLinkStyles.active : navLinkStyles.inactive,
          disabled && navLinkStyles.disabled,
          className,
        )}
        {...props}
      >
        {(icon ?? leftIcon) && (
          <Icon
            name={icon ?? leftIcon}
            category={iconCategory}
            size='md'
            aria-hidden='true'
          />
        )}
        <span className={navLinkStyles.label}>{children}</span>
        {badge !== undefined && (
          <span
            className={clsx(
              navLinkStyles.badge,
              navLinkStyles.badgeTone[badgeTone ?? badgeVariant ?? 'brand'],
            )}
            aria-label={
              typeof badge === 'number' ? `${badge} notificaciones` : badge
            }
          >
            {badge}
          </span>
        )}
      </a>
    );
  },
);

NavLink.displayName = 'NavLink';

export default NavLink;
