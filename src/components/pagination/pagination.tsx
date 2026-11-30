// @buildertechco/ui - Pagination Component
// Paginación accesible: nav > ul > botones numerados con elipsis,
// botones de primera/anterior/siguiente/última y aria-current en la página activa
// Solo presentacional (D1 glosario): page, total, onChange.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon, type IconSize } from '@/lib/icon';
import type { PaginationProps, PaginationSize } from './pagination.types';
import { paginationStyles } from './pagination.styles';

/** Ranuras de la secuencia: número de página o elipsis (izquierda/derecha) */
type PageSlot = number | 'ellipsis-left' | 'ellipsis-right';

function buildPageSlots(
  page: number,
  total: number,
  siblingCount: number,
): PageSlot[] {
  // primera + elipsis + vecinas + actual + elipsis + última
  const totalSlots = siblingCount * 2 + 5;
  if (total <= totalSlots) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, total);
  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < total - 1;
  const sideCount = 3 + siblingCount * 2;

  if (!showLeftEllipsis && showRightEllipsis) {
    return [
      ...Array.from({ length: sideCount }, (_, index) => index + 1),
      'ellipsis-right',
      total,
    ];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    return [
      1,
      'ellipsis-left',
      ...Array.from(
        { length: sideCount },
        (_, index) => total - sideCount + 1 + index,
      ),
    ];
  }

  const middle = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, index) => leftSibling + index,
  );
  return [1, 'ellipsis-left', ...middle, 'ellipsis-right', total];
}

/** Tamaño del icono de navegación según el tamaño del botón */
const iconSizeMap: Record<PaginationSize, IconSize> = {
  xs: 'xs',
  sm: 'xs',
  md: 'sm',
  lg: 'md',
  xl: 'md',
};

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      page,
      total,
      onChange,
      siblingCount = 1,
      showFirstLast = true,
      size = 'md',
      className = '',
      ...props
    },
    ref,
  ) => {
    if (total < 1) return null;

    const slots = buildPageSlots(page, total, siblingCount);
    const isFirst = page <= 1;
    const isLast = page >= total;

    const baseButtonClasses = paginationStyles.base;
    const sizeClasses = paginationStyles.size[size];
    const navButtonClasses = paginationStyles.nav;

    function renderNavButton(
      key: string,
      label: string,
      targetPage: number,
      disabled: boolean,
      iconName: string,
      category: 'nav' | 'action',
    ) {
      return (
        <li key={key}>
          <button
            type='button'
            aria-label={label}
            disabled={disabled}
            onClick={() => onChange?.(targetPage)}
            className={clsx(baseButtonClasses, sizeClasses, navButtonClasses)}
          >
            <Icon
              name={iconName}
              category={category}
              size={iconSizeMap[size]}
              aria-hidden='true'
            />
          </button>
        </li>
      );
    }

    return (
      <nav ref={ref} aria-label='Paginación' className={className} {...props}>
        <ul className={paginationStyles.list}>
          {showFirstLast &&
            renderNavButton(
              'first',
              'Ir a la primera página',
              1,
              isFirst,
              'chevronsLeft',
              'nav',
            )}
          {renderNavButton(
            'prev',
            'Página anterior',
            page - 1,
            isFirst,
            'chevronLeft',
            'nav',
          )}
          {slots.map((slot, index) => {
            if (slot === 'ellipsis-left' || slot === 'ellipsis-right') {
              return (
                <li
                  key={`ellipsis-${index}`}
                  aria-hidden='true'
                  className={paginationStyles.ellipsis}
                >
                  …
                </li>
              );
            }
            const isCurrent = slot === page;
            return (
              <li key={slot}>
                <button
                  type='button'
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => onChange?.(slot)}
                  className={clsx(
                    baseButtonClasses,
                    sizeClasses,
                    isCurrent
                      ? paginationStyles.page.current
                      : paginationStyles.page.other,
                  )}
                >
                  {slot}
                </button>
              </li>
            );
          })}
          {renderNavButton(
            'next',
            'Página siguiente',
            page + 1,
            isLast,
            'chevronRight',
            'nav',
          )}
          {showFirstLast &&
            renderNavButton(
              'last',
              'Ir a la última página',
              total,
              isLast,
              'chevronsRight',
              'nav',
            )}
        </ul>
      </nav>
    );
  },
);

Pagination.displayName = 'Pagination';

export default Pagination;
