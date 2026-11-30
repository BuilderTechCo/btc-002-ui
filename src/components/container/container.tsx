// @buildertechco/ui - Container Component
// Contenedor de ancho máximo para centrar el contenido de una página
// maxWidth usa utilidades estándar de Tailwind permitidas para estructura

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { ContainerProps } from './container.types';
import { containerStyles } from './container.styles';

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    { maxWidth = 'lg', centered = true, padding = 4, className = '', ...props },
    ref,
  ) => (
    <div
      ref={ref}
      className={clsx(
        containerStyles.maxWidth[maxWidth],
        centered && containerStyles.centered,
        containerStyles.padding[padding],
        className,
      )}
      {...props}
    />
  ),
);

Container.displayName = 'Container';

export default Container;
