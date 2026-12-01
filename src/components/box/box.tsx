// @buildertechco/ui - Box Component
// Contenedor polimórfico de layout con padding, radio, sombra, fondo y borde
// Todos los valores visuales provienen de utilidades btc-*

import { forwardRef, type ElementType } from 'react';
import { clsx } from '@/lib/classnames';
import type { BoxProps } from './box.types';
import { boxStyles } from './box.styles';

export const Box = forwardRef<HTMLElement, BoxProps>(
  (
    {
      as = 'div',
      padding,
      paddingX,
      paddingY,
      radius,
      raised = false,
      background,
      border = false,
      borderColor,
      className = '',
      ...props
    },
    ref,
  ) => {
    // ElementType permite renderizar cualquier etiqueta de `as` manteniendo
    // el tipado de los props; el ref recae siempre en el elemento raíz.
    const Tag = as as ElementType;

    return (
      <Tag
        ref={ref}
        className={clsx(
          padding && boxStyles.padding[padding],
          paddingX && boxStyles.paddingX[paddingX],
          paddingY && boxStyles.paddingY[paddingY],
          radius && boxStyles.radius[radius],
          raised && boxStyles.raised,
          background && boxStyles.background[background],
          border && 'border',
          border && boxStyles.borderColor[borderColor ?? 'default'],
          className,
        )}
        {...props}
      />
    );
  },
);

Box.displayName = 'Box';

export default Box;
