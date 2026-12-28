// @buildertechco/ui - NoFollowUp Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Tarjetas de alerta urgente con indicadores de días sin actividad.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { noFollowUpStyles } from '@/lib/widgets/styles';
import type { NoFollowUpProps } from './no-follow-up.types';

function getDaysClass(days: number) {
  if (days >= 14) return noFollowUpStyles.daysUrgent;
  if (days >= 7) return noFollowUpStyles.daysWarning;
  return noFollowUpStyles.daysDefault;
}

export const NoFollowUp = forwardRef<HTMLElement, NoFollowUpProps>(
  (
    {
      label = 'Sin seguimiento',
      loading = false,
      retryLabel,
      items,
      days,
      href,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-href={href}
      data-days={days}
      className={clsx(noFollowUpStyles.base, className)}
      {...props}
    >
      <div className={noFollowUpStyles.header}>
        <svg
          className={noFollowUpStyles.alertIcon}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          aria-hidden='true'
        >
          <path d='M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' />
          <line x1='12' y1='9' x2='12' y2='13' />
          <line x1='12' y1='17' x2='12.01' y2='17' />
        </svg>
        <h3 className={noFollowUpStyles.title}>{label}</h3>
      </div>
      {!loading && items.length > 0 ? (
        <ul className={noFollowUpStyles.list}>
          {items.map((item, index) => (
            <li
              key={`${item.company}-${index}`}
              className={clsx(
                noFollowUpStyles.item,
                item.daysWithoutActivity >= 7 && noFollowUpStyles.itemUrgent,
              )}
            >
              <span className={noFollowUpStyles.company}>{item.company}</span>
              <span
                className={clsx(
                  noFollowUpStyles.days,
                  getDaysClass(item.daysWithoutActivity),
                )}
              >
                {item.daysWithoutActivity} días
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={noFollowUpStyles.empty}>Sin prospectos pendientes</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={noFollowUpStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && <p className={noFollowUpStyles.loading}>{retryLabel}</p>}
      {href && (
        <a
          href={href}
          className='mt-btc-3 block text-center text-btc-caption text-btc-text-brand hover:underline'
        >
          Ver todos
        </a>
      )}
    </section>
  ),
);

NoFollowUp.displayName = 'NoFollowUp';

export default NoFollowUp;
