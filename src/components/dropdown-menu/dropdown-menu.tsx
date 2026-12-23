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

type MenuFocusTarget = 'first' | 'last';

interface DropdownMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean, focusTarget?: MenuFocusTarget) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  contentId: string;
  focusTargetRef: React.RefObject<MenuFocusTarget>;
}

const menuItemSelector = '[role^="menuitem"]:not([disabled])';

function getEnabledMenuItems(container: HTMLElement | null): HTMLElement[] {
  return Array.from(
    container?.querySelectorAll<HTMLElement>(menuItemSelector) ?? [],
  );
}

function setRovingTabIndex(items: HTMLElement[], active: HTMLElement): void {
  for (const item of items) {
    item.tabIndex = item === active ? 0 : -1;
  }
}

function focusMenuItem(items: HTMLElement[], target: HTMLElement): void {
  setRovingTabIndex(items, target);
  target.focus();
}

function normalizeForTypeAhead(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(
  null,
);

function DropdownMenuRoot({ children, onOpenChange }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const focusTargetRef = useRef<MenuFocusTarget>('first');
  const contentId = useId();

  function handleOpenChange(
    nextOpen: boolean,
    focusTarget: MenuFocusTarget = 'first',
  ) {
    focusTargetRef.current = focusTarget;
    setOpen(nextOpen);
    onOpenChange?.(nextOpen);
  }

  const contextValue: DropdownMenuContextValue = {
    open,
    onOpenChange: handleOpenChange,
    triggerRef,
    contentRef,
    contentId,
    focusTargetRef,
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
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            onOpenChange(true, 'first');
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            onOpenChange(true, 'last');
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
      onFocusCapture,
      ...props
    },
    ref,
  ) => {
    const resolvedPlacement = placement ?? align ?? 'start';
    const {
      open,
      onOpenChange,
      contentRef,
      triggerRef,
      contentId,
      focusTargetRef,
    } = useDropdownMenu();
    const [mounted, setMounted] = useState(false);
    const onOpenChangeRef = useRef(onOpenChange);
    onOpenChangeRef.current = onOpenChange;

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
        const items = getEnabledMenuItems(contentRef.current);
        const target =
          focusTargetRef.current === 'last'
            ? items[items.length - 1]
            : items[0];
        if (target) focusMenuItem(items, target);
      });

      const handlePointerDown = (event: PointerEvent) => {
        const target = event.target as Node;
        if (
          contentRef.current?.contains(target) ||
          triggerRef.current?.contains(target)
        ) {
          return;
        }
        onOpenChangeRef.current(false);
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onOpenChangeRef.current(false);
          triggerRef.current?.focus();
          return;
        }

        const container = contentRef.current;
        const activeElement = document.activeElement;
        const focusInMenu = Boolean(
          container &&
          (container.contains(activeElement) ||
            activeElement === triggerRef.current),
        );
        if (!focusInMenu) return;

        if (event.key === 'Tab') {
          // Sin preventDefault: el foco vuelve al trigger y el Tab nativo
          // continúa hasta el siguiente control (o el anterior con Shift).
          onOpenChangeRef.current(false);
          triggerRef.current?.focus();
          return;
        }

        const items = getEnabledMenuItems(container);
        if (items.length === 0) return;

        const activeIndex = items.indexOf(activeElement as HTMLElement);
        const lastIndex = items.length - 1;

        if (event.key === 'Home') {
          event.preventDefault();
          focusMenuItem(items, items[0] as HTMLElement);
        } else if (event.key === 'End') {
          event.preventDefault();
          focusMenuItem(items, items[lastIndex] as HTMLElement);
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          focusMenuItem(
            items,
            items[
              (activeIndex + 1 + items.length) % items.length
            ] as HTMLElement,
          );
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          focusMenuItem(
            items,
            items[
              activeIndex <= 0 ? lastIndex : activeIndex - 1
            ] as HTMLElement,
          );
        } else if (
          event.key.length === 1 &&
          event.key !== ' ' &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          // Type-ahead APG: siguiente item (con wrap) cuya etiqueta empieza
          // por la tecla; repetir la tecla cicla entre coincidencias.
          const letter = normalizeForTypeAhead(event.key);
          for (let offset = 1; offset <= items.length; offset++) {
            const candidate = items[
              (activeIndex + offset + items.length) % items.length
            ] as HTMLElement;
            const label = normalizeForTypeAhead(
              candidate.textContent?.trim() ?? '',
            );
            if (label.startsWith(letter)) {
              event.preventDefault();
              focusMenuItem(items, candidate);
              return;
            }
          }
        }
      };

      document.addEventListener('pointerdown', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        window.cancelAnimationFrame(focusFrame);
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [open, contentRef, triggerRef, focusTargetRef]);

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
        onFocusCapture={(event) => {
          onFocusCapture?.(event);
          const target = event.target as HTMLElement;
          if (!target.matches(menuItemSelector)) return;
          setRovingTabIndex(getEnabledMenuItems(contentRef.current), target);
        }}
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
    const { onOpenChange, triggerRef } = useDropdownMenu();

    function handleClick() {
      if (disabled) return;
      onSelect?.('');
      onOpenChange(false);
      triggerRef.current?.focus();
    }

    return (
      <button
        ref={ref}
        type='button'
        role={dropdownMenuStyles.roles.item}
        tabIndex={-1}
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
        tabIndex={-1}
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
        tabIndex={-1}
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
