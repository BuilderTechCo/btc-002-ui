// @buildertechco/ui - Card Component
// Contenedor flexible: raised/bordered + padding (none, sm, md, lg)
// Sub-componentes: Header, Title, Description, Content, Footer, Actions

'use client';

import { createContext, forwardRef, useContext } from 'react';
import { clsx } from '@/lib/classnames';
import { Slot } from '../slot';
import type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
  CardActionsProps,
  CardPadding,
} from './card.types';
import { cardStyles } from './card.styles';
import { getCardBleed } from './card-bleed';

const CardPaddingContext = createContext<CardPadding>('md');

const CardRoot = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      raised = false,
      bordered = false,
      padding = 'md',
      className = '',
      children,
      ...props
    },
    ref,
  ) => {
    const surface =
      cardStyles.surface[raised ? 'raised' : 'plain'][
        bordered ? 'bordered' : 'plain'
      ];

    return (
      <CardPaddingContext.Provider value={padding}>
        <div
          ref={ref}
          className={clsx(
            cardStyles.base,
            surface,
            cardStyles.padding[padding],
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </CardPaddingContext.Provider>
    );
  },
);

CardRoot.displayName = 'Card';

/** Header - apila título/descripción y separa con un divisor sutil.
 *  @deprecated Usa `Card.Header`. */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  (
    {
      className = '',
      children,
      onClose,
      closeAriaLabel = 'Cerrar',
      leftIcon,
      ...props
    },
    ref,
  ) => {
    const padding = useContext(CardPaddingContext);

    return (
      <div
        ref={ref}
        className={clsx(
          cardStyles.header,
          getCardBleed(padding).header,
          className,
        )}
        {...props}
      >
        <div className={cardStyles.headerRow}>
          <div className={cardStyles.headerColumn}>
            {leftIcon && (
              <div className='flex gap-btc-2'>
                <div className='flex items-start'>
                  <Slot className='shrink-0'>{leftIcon}</Slot>
                </div>
                <div className='flex flex-col gap-btc-1 flex-1 min-w-0'>
                  {children}
                </div>
              </div>
            )}
            {!leftIcon && (
              <div className='flex flex-col gap-btc-1'>{children}</div>
            )}
          </div>
          {onClose && (
            <button
              type='button'
              className={cardStyles.headerClose}
              onClick={onClose}
              aria-label={closeAriaLabel}
            >
              <svg
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <line x1='18' y1='6' x2='6' y2='18' />
                <line x1='6' y1='6' x2='18' y2='18' />
              </svg>
            </button>
          )}
        </div>
      </div>
    );
  },
);

CardHeader.displayName = 'CardHeader';

/** Title - h3, font-semibold, text-btc-text-primary.
 *  @deprecated Usa `Card.Title`. */
export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <h3 ref={ref} className={clsx(cardStyles.title, className)} {...props}>
        {children}
      </h3>
    );
  },
);

CardTitle.displayName = 'CardTitle';

/** Description - text-btc-caption, text-btc-text-primary.
 *  @deprecated Usa `Card.Description`. */
export const CardDescription = forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className = '', children, ...props }, ref) => {
  return (
    <p ref={ref} className={clsx(cardStyles.description, className)} {...props}>
      {children}
    </p>
  );
});

CardDescription.displayName = 'CardDescription';

/** Content - ocupa el espacio restante; el padding lo aporta el Card.
 *  @deprecated Usa `Card.Content`. */
export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div ref={ref} className={clsx(cardStyles.content, className)} {...props}>
        {children}
      </div>
    );
  },
);

CardContent.displayName = 'CardContent';

/** Footer - acciones alineadas a la derecha con divisor superior.
 *  @deprecated Usa `Card.Footer`. */
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = '', children, ...props }, ref) => {
    const padding = useContext(CardPaddingContext);

    return (
      <div
        ref={ref}
        className={clsx(
          cardStyles.footer,
          getCardBleed(padding).footer,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

CardFooter.displayName = 'CardFooter';

/** Actions - contenedor de acciones (sin borde; úsalo dentro de CardFooter).
 *  @deprecated Usa `Card.Actions`. */
export const CardActions = forwardRef<HTMLDivElement, CardActionsProps>(
  ({ className = '', children, ...props }, ref) => {
    const padding = useContext(CardPaddingContext);

    return (
      <div
        ref={ref}
        className={clsx(
          cardStyles.actions,
          getCardBleed(padding).footer,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

CardActions.displayName = 'CardActions';

/**
 * API pública: `Card` conserva los sub-componentes como estáticos
 * (`Card.Header`, `Card.Title`, ...). Los exports por nombre
 * (`CardHeader`, etc.) se mantienen marcados `@deprecated` por compatibilidad.
 */
const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
  Actions: CardActions,
});

export { Card };

export default Card;
