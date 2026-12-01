// @buildertechco/ui - EmptyState Component
// Estado vacío ilustrado con acción principal y secundaria opcionales.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import { Button } from '../button';
import type {
  EmptyStateIllustration,
  EmptyStateProps,
} from './empty-state.types';
import { emptyStateStyles } from './empty-state.styles';

/** Mapa de ilustración → nombre de icono (categoría `empty`) */
const illustrationIcons: Record<EmptyStateIllustration, string> = {
  default: 'package',
  folder: 'folder',
  inbox: 'inbox',
  users: 'users',
  package: 'package',
  target: 'target',
  building: 'building',
  building2: 'building2',
};

/**
 * Equivalencias del glosario para la variante de la acción:
 * `primary` → tone=brand + emphasis=strong; `outline` → emphasis=outline; `ghost` → emphasis=quiet.
 * La API pública de EmptyState (action.variant) no cambia; la traducción es interna.
 */
const actionVariantProps = {
  primary: { tone: 'brand', emphasis: 'strong' },
  outline: { tone: 'brand', emphasis: 'outline' },
  ghost: { tone: 'brand', emphasis: 'quiet' },
} as const;

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      title,
      description,
      illustration = 'default',
      action,
      secondaryAction,
      size = 'md',
      centered = true,
      className = '',
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(
          emptyStateStyles.container,
          emptyStateStyles.size[size],
          centered && emptyStateStyles.centered,
          className,
        )}
        {...props}
      >
        <div className={emptyStateStyles.illustration}>
          <Icon
            name={illustrationIcons[illustration]}
            category='empty'
            size='xl'
            aria-hidden='true'
          />
        </div>

        <div className={emptyStateStyles.content}>
          <h3 className={emptyStateStyles.title}>{title}</h3>
          {description && (
            <p className={emptyStateStyles.description}>{description}</p>
          )}
        </div>

        {(action || secondaryAction) && (
          <div className={emptyStateStyles.actions}>
            {action && (
              <Button
                {...actionVariantProps[action.variant ?? 'primary']}
                iconStart={action.icon}
                iconStartCategory='action'
                onClick={action.onClick}
                className={emptyStateStyles.actionButton}
              >
                {action.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                emphasis='quiet'
                onClick={secondaryAction.onClick}
                className={emptyStateStyles.actionButton}
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    );
  },
);

EmptyState.displayName = 'EmptyState';

export default EmptyState;
