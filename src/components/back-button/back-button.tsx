// @buildertechco/ui - BackButton Component
// Botón "Volver" accesible: history.back() con fallbackHref, o href real.
// Glosario v1.0.0: `emphasis` (variant) y `onNavigate` (onClick → onNavigate).

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type AriaRole,
  type FocusEventHandler,
  type KeyboardEventHandler,
  type MouseEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { BackButtonProps, BackButtonRef } from './back-button.types';
import { backButtonStyles } from './back-button.styles';

// Props seguras para ambas ramas (button y ancla): los handlers difieren en el
// tipo de elemento, así que la rama `<a>` recibe solo este subconjunto.
interface SafeElementProps {
  id?: string;
  title?: string;
  tabIndex?: number;
  role?: AriaRole;
  style?: CSSProperties;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean | 'true' | 'false' | undefined;
  'aria-controls'?: string;
  'aria-pressed'?: boolean | 'true' | 'false' | 'mixed' | undefined;
  onFocus?: FocusEventHandler<BackButtonRef>;
  onBlur?: FocusEventHandler<BackButtonRef>;
  onKeyDown?: KeyboardEventHandler<BackButtonRef>;
  onKeyUp?: KeyboardEventHandler<BackButtonRef>;
}

export const BackButton = forwardRef<BackButtonRef, BackButtonProps>(
  (
    {
      children = 'Volver',
      icon = 'chevronLeft',
      emphasis = 'quiet',
      size = 'md',
      useHistoryBack = true,
      fallbackHref,
      href,
      onNavigate,
      onClick,
      className = '',
      disabled,
      id,
      title,
      tabIndex,
      role,
      style,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedby,
      'aria-expanded': ariaExpanded,
      'aria-controls': ariaControls,
      'aria-pressed': ariaPressed,
      onFocus,
      onBlur,
      onKeyDown,
      onKeyUp,
      ...restProps
    },
    ref,
  ) => {
    const isLink = Boolean(href);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const anchorRef = useRef<HTMLAnchorElement>(null);

    const safeProps: SafeElementProps = {
      id,
      title,
      tabIndex,
      role,
      style,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedby,
      'aria-expanded': ariaExpanded,
      'aria-controls': ariaControls,
      'aria-pressed': ariaPressed,
      onFocus,
      onBlur,
      onKeyDown,
      onKeyUp,
    };

    // Reenvía la ref al elemento renderizado (button o ancla)
    useImperativeHandle(ref, () => {
      const el = isLink ? anchorRef.current : buttonRef.current;
      return el as BackButtonRef;
    }, [isLink]);

    function handleNavigate(event: MouseEvent<BackButtonRef>) {
      if (disabled) {
        event.preventDefault();
        return;
      }

      if (isLink) {
        onNavigate?.(event);
        onClick?.(event);
        return;
      }

      if (useHistoryBack && window.history.length > 1) {
        event.preventDefault();
        window.history.back();
      } else if (fallbackHref) {
        window.location.href = fallbackHref;
      }
      onNavigate?.(event);
      onClick?.(event);
    }

    const baseClassName = clsx(
      backButtonStyles.base,
      backButtonStyles.emphasis[emphasis],
      backButtonStyles.size[size],
      className,
    );

    if (isLink) {
      return (
        <a
          ref={anchorRef}
          href={href}
          onClick={handleNavigate}
          className={clsx(baseClassName, disabled && backButtonStyles.disabled)}
          {...safeProps}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : tabIndex}
        >
          <Icon
            name={icon}
            category='nav'
            size={backButtonStyles.iconSize[size]}
            aria-hidden='true'
          />
          {children}
        </a>
      );
    }

    return (
      <button
        ref={buttonRef}
        type='button'
        onClick={handleNavigate}
        disabled={disabled}
        className={baseClassName}
        {...restProps}
        {...safeProps}
      >
        <Icon
          name={icon}
          category='nav'
          size={backButtonStyles.iconSize[size]}
          aria-hidden='true'
        />
        {children}
      </button>
    );
  },
);

BackButton.displayName = 'BackButton';

export default BackButton;
