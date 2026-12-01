// @buildertechco/ui - List Component
// Lista accesible (ul/ol) con espaciado vertical y marcador configurables
// El marcador por defecto depende de si la lista es ordenada o no

import { forwardRef, type ElementType } from 'react';
import { clsx } from '@/lib/classnames';
import type { ListProps, ListMarker } from './list.types';
import { listStyles } from './list.styles';

export const List = forwardRef<HTMLUListElement, ListProps>(
  (
    { ordered = false, spacing = 'normal', marker, className = '', ...props },
    ref,
  ) => {
    const resolvedMarker: ListMarker = marker ?? (ordered ? 'decimal' : 'disc');
    // Tag unión: <ul> acepta el ref tipado completo, por lo que la unión
    // resuelve sin casts y el elemento correcto se elige en runtime.
    const Tag = (ordered ? 'ol' : 'ul') as ElementType;

    return (
      <Tag
        ref={ref}
        className={clsx(
          listStyles.spacing[spacing],
          listStyles.marker[resolvedMarker],
          className,
        )}
        {...props}
      />
    );
  },
);

List.displayName = 'List';

export default List;
