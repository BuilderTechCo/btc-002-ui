// @buildertechco/ui - Breadcrumbs Component
// Migas de pan accesibles: nav > ol > li con separadores y colapso de intermedios

import { Fragment, forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { BreadcrumbsProps, BreadcrumbItem } from './breadcrumbs.types';
import { breadcrumbsStyles } from './breadcrumbs.styles';

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  (
    {
      items,
      'aria-label': ariaLabel = 'Miga de pan',
      maxItems,
      separator,
      className = '',
      ...props
    },
    ref,
  ) => {
    const separatorNode = separator ?? (
      <Icon name='chevronRight' category='nav' size='xs' aria-hidden='true' />
    );

    // Secuencia renderizada: con maxItems se muestra el primer elemento,
    // un colapso "…" y los últimos (maxItems - 1) elementos.
    let sequence: (BreadcrumbItem | 'ellipsis')[] = [...items];
    if (maxItems !== undefined && maxItems >= 2 && items.length > maxItems) {
      const head = items.slice(0, 1);
      // head + "…" + tail deben caber en maxItems; con 2 se conserva el último
      const tailCount = Math.max(maxItems - 2, 1);
      const tail = items.slice(-tailCount);
      sequence = [...head, 'ellipsis', ...tail];
    }

    const lastIndex = sequence.length - 1;

    return (
      <nav ref={ref} aria-label={ariaLabel} className={className} {...props}>
        <ol className={breadcrumbsStyles.list}>
          {sequence.map((entry, index) => {
            const isLast = index === lastIndex;
            return (
              <Fragment key={index}>
                {entry === 'ellipsis' ? (
                  <li aria-hidden='true' className={breadcrumbsStyles.ellipsis}>
                    …
                  </li>
                ) : (
                  <li className={breadcrumbsStyles.item}>
                    {entry.href ? (
                      <a
                        href={entry.href}
                        aria-current={isLast ? 'page' : undefined}
                        className={clsx(
                          breadcrumbsStyles.link,
                          isLast && breadcrumbsStyles.current,
                        )}
                      >
                        {entry.label}
                      </a>
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        className={breadcrumbsStyles.current}
                      >
                        {entry.label}
                      </span>
                    )}
                  </li>
                )}
                {!isLast && (
                  <li
                    aria-hidden='true'
                    className={breadcrumbsStyles.separator}
                  >
                    {separatorNode}
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>
      </nav>
    );
  },
);

Breadcrumbs.displayName = 'Breadcrumbs';

export default Breadcrumbs;
