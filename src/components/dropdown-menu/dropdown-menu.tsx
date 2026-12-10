// @buildertechco/ui - DropdownMenu Component
// Menú desplegable accesible (ARIA menu) con items, checkbox, radio, separador.
// Anclaje del panel: `side` (top|bottom|start|end) + `placement` (start|center|end).

'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type {
  DropdownMenuCheckboxItemProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuLabelProps,
  DropdownMenuProps,
  DropdownMenuRadioItemProps,
  DropdownMenuSeparatorProps,
  DropdownMenuTriggerProps,
} from './dropdown-menu.types';
import { dropdownMenuStyles } from './dropdown-menu.styles';

interface DropdownMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  contentId: string;
}

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(
  null,
);

function DropdownMenuRoot({ children, onOpenChange }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentId = useId();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    onOpenChange?.(nextOpen);
  }

  const contextValue: DropdownMenuContextValue = {
    open,
    onOpenChange: handleOpenChange,
    triggerRef,
    contentRef,
    contentId,
  };

  return (
    <DropdownMenuContext.Provider value={contextValue}>
      {typeof children === 'function'
        ? (
            children as (args: {
              open: boolean;
              onOpenChange: (open: boolean) => void;
            }) => ReactNode
          )({ open, onOpenChange: handleOpenChange })
        : children}
    </DropdownMenuContext.Provider>
  );
}

function useDropdownMenu() {
  const context = useContext(DropdownMenuContext);
  if (!context) {
    throw new Error('DropdownMenu components must be used within DropdownMenu');
  }
  return context;
}

/** @deprecated Usa `DropdownMenu.Trigger`. */
export const DropdownMenuTrigger = forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>(
  (
    {
      children,
      'aria-label': ariaLabel,
      className = '',
      onClick,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const { open, onOpenChange, triggerRef, contentId } = useDropdownMenu();

    function setTriggerNode(node: HTMLButtonElement | null) {
      triggerRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }

    return (
      <button
        ref={setTriggerNode}
        type='button'
        aria-haspopup='menu'
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        aria-label={ariaLabel}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) onOpenChange(!open);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            onOpenChange(true);
          }
        }}
        className={clsx(dropdownMenuStyles.trigger, className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

DropdownMenuTrigger.displayName = 'DropdownMenuTrigger';

/** @deprecated Usa `DropdownMenu.Content`. */
export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(
  (
    {
      children,
      placement,
      align,
      side = 'bottom',
      sideOffset = 4,
      avoidCollisions = true,
      className = '',
      ...props
    },
    ref,
  ) => {
    const resolvedPlacement = placement ?? align ?? 'start';
    const { open, onOpenChange, contentRef, triggerRef, contentId } =
      useDropdownMenu();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    const reposition = useCallback(() => {
      if (!triggerRef.current || !contentRef.current) return;

      const margin = 8;
      const trigger = triggerRef.current.getBoundingClientRect();
      const content = contentRef.current;
      const width = content.offsetWidth;
      const height = content.offsetHeight;

      let top: number;
      let left: number;

      if (side === 'bottom' || side === 'top') {
        top =
          side === 'bottom'
            ? trigger.bottom + sideOffset
            : trigger.top - height - sideOffset;

        left =
          resolvedPlacement === 'end'
            ? trigger.right - width
            : resolvedPlacement === 'center'
              ? trigger.left + trigger.width / 2 - width / 2
              : trigger.left;

        if (avoidCollisions) {
          const overflowsBottom = top + height > window.innerHeight - margin;
          const overflowsTop = top < margin;
          if (
            side === 'bottom' &&
            overflowsBottom &&
            trigger.top - height - sideOffset >= margin
          ) {
            top = trigger.top - height - sideOffset;
          } else if (
            side === 'top' &&
            overflowsTop &&
            trigger.bottom + height + sideOffset <= window.innerHeight - margin
          ) {
            top = trigger.bottom + sideOffset;
          }
        }
      } else {
        left =
          side === 'end'
            ? trigger.right + sideOffset
            : trigger.left - width - sideOffset;

        top =
          resolvedPlacement === 'end'
            ? trigger.bottom - height
            : resolvedPlacement === 'center'
              ? trigger.top + trigger.height / 2 - height / 2
              : trigger.top;

        if (avoidCollisions) {
          const overflowsRight = left + width > window.innerWidth - margin;
          const overflowsLeft = left < margin;
          if (
            side === 'end' &&
            overflowsRight &&
            trigger.left - width - sideOffset >= margin
          ) {
            left = trigger.left - width - sideOffset;
          } else if (
            side === 'start' &&
            overflowsLeft &&
            trigger.right + width + sideOffset <= window.innerWidth - margin
          ) {
            left = trigger.right + sideOffset;
          }
        }
      }

      if (avoidCollisions) {
        left = Math.min(
          Math.max(left, margin),
          window.innerWidth - width - margin,
        );
        top = Math.min(
          Math.max(top, margin),
          window.innerHeight - height - margin,
        );
      }

      content.style.top = `${Math.round(top)}px`;
      content.style.left = `${Math.round(left)}px`;
    }, [
      resolvedPlacement,
      side,
      sideOffset,
      avoidCollisions,
      triggerRef,
      contentRef,
    ]);

    useLayoutEffect(() => {
      if (!open) return;

      reposition();

      const handleViewportChange = () => reposition();
      window.addEventListener('resize', handleViewportChange);
      window.addEventListener('scroll', handleViewportChange, true);

      return () => {
        window.removeEventListener('resize', handleViewportChange);
        window.removeEventListener('scroll', handleViewportChange, true);
      };
    }, [open, reposition]);

    useEffect(() => {
      if (!open) return;

      const focusFrame = window.requestAnimationFrame(() => {
        contentRef.current
          ?.querySelector<HTMLElement>('[role^="menuitem"]:not([disabled])')
          ?.focus();
      });

      const handlePointerDown = (event: PointerEvent) => {
        const target = event.target as Node;
        if (
          contentRef.current?.contains(target) ||
          triggerRef.current?.contains(target)
        ) {
          return;
        }
        onOpenChange(false);
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onOpenChange(false);
          triggerRef.current?.focus();
          return;
        }

        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
          return;
        }

        const items = Array.from(
          contentRef.current?.querySelectorAll<HTMLElement>(
            '[role^="menuitem"]:not([disabled])',
          ) ?? [],
        );
        if (items.length === 0) return;

        event.preventDefault();
        const activeIndex = items.indexOf(
          document.activeElement as HTMLElement,
        );

        if (event.key === 'Home') {
          items[0]?.focus();
        } else if (event.key === 'End') {
          items[items.length - 1]?.focus();
        } else if (event.key === 'ArrowDown') {
          items[(activeIndex + 1 + items.length) % items.length]?.focus();
        } else {
          items[(activeIndex - 1 + items.length) % items.length]?.focus();
        }
      };

      document.addEventListener('pointerdown', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        window.cancelAnimationFrame(focusFrame);
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [open, contentRef, triggerRef, onOpenChange]);

    if (!open || !mounted) return null;

    function setContentNode(node: HTMLDivElement | null) {
      contentRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }

    return createPortal(
      <div
        ref={setContentNode}
        id={contentId}
        role={dropdownMenuStyles.roles.menu}
        tabIndex={-1}
        className={clsx(dropdownMenuStyles.content, className)}
        {...props}
      >
        <div className={dropdownMenuStyles.contentLayout}>{children}</div>
      </div>,
      document.body,
    );
  },
);

DropdownMenuContent.displayName = 'DropdownMenuContent';

/** @deprecated Usa `DropdownMenu.Item`. */
export const DropdownMenuItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuItemProps
>(
  (
    {
      children,
      disabled = false,
      inset = false,
      shortcut,
      icon,
      iconCategory = 'action',
      onSelect,
      className = '',
      onClick,
      ...props
    },
    ref,
  ) => {
    const { onOpenChange } = useDropdownMenu();

    function handleClick() {
      if (disabled) return;
      onSelect?.('');
      onOpenChange(false);
    }

    return (
      <button
        ref={ref}
        type='button'
        role={dropdownMenuStyles.roles.item}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) handleClick();
        }}
        className={clsx(
          dropdownMenuStyles.item.base,
          inset && dropdownMenuStyles.item.inset,
          className,
        )}
        {...props}
      >
        {icon && (
          <Icon
            name={icon}
            category={iconCategory}
            size='sm'
            aria-hidden='true'
            className={clsx(inset && dropdownMenuStyles.item.iconInset)}
          />
        )}
        <span className={dropdownMenuStyles.item.label}>{children}</span>
        {shortcut && (
          <span className={dropdownMenuStyles.item.shortcut}>{shortcut}</span>
        )}
      </button>
    );
  },
);

DropdownMenuItem.displayName = 'DropdownMenuItem';

/** @deprecated Usa `DropdownMenu.CheckboxItem`. */
export const DropdownMenuCheckboxItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuCheckboxItemProps
>(
  (
    {
      children,
      checked = false,
      disabled = false,
      value: _value,
      onCheckedChange,
      className = '',
      onClick,
      ...props
    },
    ref,
  ) => {
    // El checkbox no usa el valor: comunica estado con `aria-checked`.
    void _value;

    function handleClick() {
      if (disabled) return;
      onCheckedChange?.(!checked);
    }

    return (
      <button
        ref={ref}
        type='button'
        role={dropdownMenuStyles.roles.checkboxItem}
        aria-checked={checked}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) handleClick();
        }}
        className={clsx(dropdownMenuStyles.checkboxItem.base, className)}
        {...props}
      >
        <span
          className={clsx(
            dropdownMenuStyles.checkboxItem.indicator,
            dropdownMenuStyles.checkboxItem.indicatorState(checked),
          )}
        >
          {checked && (
            <Icon name='check' category='action' size='xs' aria-hidden='true' />
          )}
        </span>
        <span>{children}</span>
      </button>
    );
  },
);

DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

/** @deprecated Usa `DropdownMenu.RadioItem`. */
export const DropdownMenuRadioItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuRadioItemProps
>(
  (
    {
      children,
      checked = false,
      disabled = false,
      value,
      onCheckedChange,
      className = '',
      onClick,
      ...props
    },
    ref,
  ) => {
    function handleClick() {
      if (disabled) return;
      onCheckedChange?.(value);
    }

    return (
      <button
        ref={ref}
        type='button'
        role={dropdownMenuStyles.roles.radioItem}
        aria-checked={checked}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) handleClick();
        }}
        className={clsx(dropdownMenuStyles.radioItem.base, className)}
        {...props}
      >
        <span
          className={clsx(
            dropdownMenuStyles.radioItem.indicator,
            dropdownMenuStyles.radioItem.indicatorState(checked),
          )}
        >
          {checked && <span className={dropdownMenuStyles.radioItem.dot} />}
        </span>
        <span>{children}</span>
      </button>
    );
  },
);

DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';

/** @deprecated Usa `DropdownMenu.Separator`. */
export const DropdownMenuSeparator = forwardRef<
  HTMLHRElement,
  DropdownMenuSeparatorProps
>(({ className = '', ...props }, ref) => {
  return (
    <hr
      ref={ref}
      role='separator'
      className={clsx(dropdownMenuStyles.separator, className)}
      {...props}
    />
  );
});

DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

/** @deprecated Usa `DropdownMenu.Label`. */
export const DropdownMenuLabel = forwardRef<
  HTMLDivElement,
  DropdownMenuLabelProps
>(({ children, inset = false, className = '', ...props }, ref) => {
  return (
    <div
      ref={ref}
      role='group'
      aria-label={typeof children === 'string' ? children : undefined}
      className={clsx(
        dropdownMenuStyles.label.base,
        inset && dropdownMenuStyles.label.inset,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});

DropdownMenuLabel.displayName = 'DropdownMenuLabel';

/**
 * API pública: `DropdownMenu` expone los sub-componentes como estáticos
 * (`DropdownMenu.Trigger`, `DropdownMenu.Content`, ...). Los exports por
 * nombre desde el barrel están `@deprecated`.
 */
const DropdownMenu = Object.assign(DropdownMenuRoot, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioItem: DropdownMenuRadioItem,
  Separator: DropdownMenuSeparator,
  Label: DropdownMenuLabel,
});

export { DropdownMenu };

export default DropdownMenu;
