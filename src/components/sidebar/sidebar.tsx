// @buildertechco/ui - Sidebar Component
// Contenedor de navegación lateral: aside > nav con ancho tokenizado y estado colapsado
// Compuesto sin persistencia (glosario D1): la persiste la app.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { SidebarProps } from './sidebar.types';
import { sidebarStyles } from './sidebar.styles';

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  (
    {
      label = 'Navegación lateral',
      collapsed = false,
      className = '',
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <aside
        ref={ref}
        className={clsx(
          sidebarStyles.base,
          collapsed
            ? sidebarStyles.width.collapsed
            : sidebarStyles.width.expanded,
          className,
        )}
        {...props}
      >
        <nav aria-label={label} className={sidebarStyles.nav}>
          {children}
        </nav>
      </aside>
    );
  },
);

Sidebar.displayName = 'Sidebar';

export default Sidebar;
