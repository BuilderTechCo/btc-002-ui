// @buildertechco/ui - ButtonGroup Component
// Botones relacionados unidos borde a borde, sea cual sea su cantidad:
// el border y el radius los lleva el contenedor padre; los hijos quedan
// cuadrados y los separadores son divide-* con el token de borde.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { ButtonGroupProps } from './button-group.types';
import { buttonGroupStyles } from './button-group.styles';

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ orientation = 'horizontal', className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role='group'
        className={clsx(
          buttonGroupStyles.base,
          buttonGroupStyles.orientation[orientation],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

ButtonGroup.displayName = 'ButtonGroup';

export default ButtonGroup;
