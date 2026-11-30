// @buildertechco/ui - Tooltip Component
// Tooltip accesible (ARIA role="tooltip") anclado al trigger con placements top/bottom/start/end
// Apertura con hover/foco (con delay), cierre con mouseleave/blur/Escape
// Restricción documentada: sin portal — puede recortarse en contenedores con overflow

'use client';

import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { clsx } from '@/lib/classnames';
import type { TooltipProps } from './tooltip.types';
import { tooltipStyles } from './tooltip.styles';

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      content,
      placement = 'top',
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      delayMs = 200,
      children,
      className = '',
    },
    ref,
  ) => {
    const tooltipId = useId();
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const timerRef = useRef<number | null>(null);

    // El modo controlado tiene prioridad sobre el estado interno
    const isOpen = controlledOpen ?? uncontrolledOpen;

    const clearTimer = useCallback(() => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    const setOpen = useCallback(
      (nextOpen: boolean) => {
        clearTimer();
        if (controlledOpen === undefined) {
          setUncontrolledOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
      },
      [clearTimer, controlledOpen, onOpenChange],
    );

    const handleOpen = useCallback(() => {
      if (isOpen) return;
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setOpen(true);
      }, delayMs);
    }, [clearTimer, delayMs, isOpen, setOpen]);

    const handleClose = useCallback(() => {
      setOpen(false);
    }, [setOpen]);

    // Limpia el timer pendiente al desmontar
    useEffect(() => clearTimer, [clearTimer]);

    // Escape cierra el tooltip mientras está abierto
    useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setOpen(false);
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, setOpen]);

    // El trigger recibe aria-describedby={id} si children es un elemento válido;
    // en otro caso el wrapper span lo expone directamente.
    let trigger: ReactNode = children;
    if (isValidElement(children)) {
      const childProps = children.props as Record<string, unknown>;
      const existing = childProps['aria-describedby'] as string | undefined;
      const nextProps: Record<string, unknown> = isOpen
        ? {
            'aria-describedby': existing
              ? `${existing} ${tooltipId}`
              : tooltipId,
          }
        : {};
      trigger = cloneElement(
        children as ReactElement<Record<string, unknown>>,
        nextProps,
      );
    }

    return (
      <span
        ref={ref}
        tabIndex={-1}
        className={clsx(tooltipStyles.wrapper, className)}
        aria-describedby={
          isValidElement(children) ? undefined : isOpen ? tooltipId : undefined
        }
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocusCapture={handleOpen}
        onBlurCapture={handleClose}
      >
        {trigger}
        {isOpen && (
          <div
            id={tooltipId}
            role='tooltip'
            className={clsx(
              tooltipStyles.tooltip,
              tooltipStyles.placement[placement],
            )}
          >
            {content}
          </div>
        )}
      </span>
    );
  },
);

Tooltip.displayName = 'Tooltip';

export default Tooltip;
