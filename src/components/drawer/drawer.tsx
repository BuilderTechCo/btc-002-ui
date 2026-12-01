// @buildertechco/ui - Drawer Component
// Panel deslizable accesible (ARIA role="dialog") anclado a un borde de la viewport
// Arquitectura heredada de Dialog: portal a document.body, overlay, Escape, controlled open
// Tamaños: sm, md, lg (pantalla completa: usa Dialog) | Posiciones: start, end, top, bottom
// Restricción documentada: hereda el enfoque simple de Dialog (sin focus trap completo)

'use client';

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type HTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { DrawerProps } from './drawer.types';
import { drawerStyles } from './drawer.styles';

interface DrawerCloseProps extends HTMLAttributes<HTMLButtonElement> {
  onClose: () => void;
}

/** Botón de cierre interno (mismo patrón que DialogClose) */
function DrawerClose({ onClose, className = '', ...props }: DrawerCloseProps) {
  return (
    <button
      type='button'
      onClick={onClose}
      className={clsx(drawerStyles.close, className)}
      aria-label='Cerrar panel'
      {...props}
    >
      <Icon name='close' category='action' size='md' aria-hidden='true' />
    </button>
  );
}

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      onClose,
      placement = 'end',
      title,
      description,
      size = 'md',
      closeOnOverlayClick = true,
      closeOnEscape = true,
      portal = true,
      portalId,
      children,
      className = '',
    },
    ref,
  ) => {
    const panelRef = useRef<HTMLDivElement | null>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);
    const previousBodyOverflow = useRef<string>('');
    const titleId = useId();
    const descriptionId = useId();
    const hasHeader = Boolean(title || description);

    // Etiqueta accesible del cuerpo: el título si es texto, genérico si es ReactNode
    const bodyLabel =
      typeof title === 'string'
        ? title
        : title
          ? 'Contenido del panel'
          : undefined;

    useEffect(() => {
      if (!open) return;

      previousActiveElement.current = document.activeElement as HTMLElement;
      previousBodyOverflow.current = document.body.style.overflow;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && closeOnEscape) {
          onClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';

      // Al abrir, el foco va al panel (enfoque simple heredado de Dialog)
      const focusTimer = window.setTimeout(() => {
        panelRef.current?.focus();
      }, 0);

      return () => {
        window.clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousBodyOverflow.current;
        previousActiveElement.current?.focus();
      };
    }, [open, closeOnEscape, onClose]);

    if (!open) return null;

    function setPanelNode(node: HTMLDivElement | null) {
      panelRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }

    const drawerContent = (
      <div
        className={drawerStyles.overlay}
        onClick={(e) => {
          if (closeOnOverlayClick && e.target === e.currentTarget) {
            onClose();
          }
        }}
        role='presentation'
      >
        <div
          ref={setPanelNode}
          role='dialog'
          aria-modal='true'
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          className={clsx(
            drawerStyles.panel,
            drawerStyles.placement[placement],
            drawerStyles.size[placement][size],
            className,
          )}
        >
          {hasHeader ? (
            <div className={drawerStyles.header}>
              <div className={drawerStyles.headerContent}>
                {title && (
                  <h2 id={titleId} className={drawerStyles.title}>
                    {title}
                  </h2>
                )}
                {description && (
                  <p id={descriptionId} className={drawerStyles.description}>
                    {description}
                  </p>
                )}
              </div>
              <DrawerClose onClose={onClose} className='-mr-btc-2 -mt-btc-1' />
            </div>
          ) : (
            <DrawerClose
              onClose={onClose}
              className='absolute right-btc-3 top-btc-3 z-btc-sticky'
            />
          )}

          <div
            role='region'
            aria-label={bodyLabel}
            className={drawerStyles.body}
          >
            {children}
          </div>
        </div>
      </div>
    );

    if (portal && typeof document !== 'undefined') {
      // Importante: por defecto se monta en <body>. Un contenedor con
      // transform/filter/contain rompería position:fixed y anclaría el
      // panel arriba a la izquierda.
      const portalRoot = portalId ? document.getElementById(portalId) : null;
      return createPortal(drawerContent, portalRoot ?? document.body);
    }

    return drawerContent;
  },
);

Drawer.displayName = 'Drawer';

export default Drawer;
