// @buildertechco/ui - RecentActivity Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Timeline/feed con avatares, línea conectora y timestamps.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { recentActivityStyles } from '@/lib/widgets/styles';
import type { RecentActivityProps } from './recent-activity.types';

// Iconos SVG inline para diferentes acciones
const ActionIcons = {
  actualización: (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      className={recentActivityStyles.avatarIcon}
    >
      <path d='M23 4v6h-6' />
      <path d='M1 20v-6h6' />
      <path d='M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15' />
    </svg>
  ),
  llamada: (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      className={recentActivityStyles.avatarIcon}
    >
      <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' />
    </svg>
  ),
  email: (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      className={recentActivityStyles.avatarIcon}
    >
      <rect x='2' y='4' width='20' height='16' rx='2' />
      <path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
    </svg>
  ),
  reunión: (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      className={recentActivityStyles.avatarIcon}
    >
      <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
      <line x1='16' y1='2' x2='16' y2='6' />
      <line x1='8' y1='2' x2='8' y2='6' />
      <line x1='3' y1='10' x2='21' y2='10' />
    </svg>
  ),
  default: (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      className={recentActivityStyles.avatarIcon}
    >
      <circle cx='12' cy='12' r='10' />
      <line x1='12' y1='8' x2='12' y2='12' />
      <line x1='12' y1='16' x2='12.01' y2='16' />
    </svg>
  ),
};

function getActionIcon(action: string) {
  const a = action.toLowerCase();
  if (a.includes('actualiz') || a.includes('edit') || a.includes('modif'))
    return ActionIcons.actualización;
  if (a.includes('llamad') || a.includes('call') || a.includes('tel'))
    return ActionIcons.llamada;
  if (a.includes('email') || a.includes('correo') || a.includes('mail'))
    return ActionIcons.email;
  if (a.includes('reun') || a.includes('meet') || a.includes('cita'))
    return ActionIcons.reunión;
  return ActionIcons.default;
}

export const RecentActivity = forwardRef<HTMLElement, RecentActivityProps>(
  (
    {
      label = 'Actividad reciente',
      loading = false,
      retryLabel,
      events,
      limit = 10,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      className={clsx(recentActivityStyles.base, className)}
      {...props}
    >
      <div className={recentActivityStyles.header}>
        <h3 className={recentActivityStyles.title}>{label}</h3>
      </div>
      {!loading && events.length > 0 ? (
        <ul className={recentActivityStyles.list}>
          {events.slice(0, limit).map((event, index) => (
            <li
              key={`${event.company}-${index}`}
              className={clsx(
                recentActivityStyles.item,
                index === 0 && recentActivityStyles.itemFirst,
              )}
            >
              <div className={recentActivityStyles.avatar} aria-hidden='true'>
                {getActionIcon(event.action)}
              </div>
              <div className={recentActivityStyles.content}>
                <p className={recentActivityStyles.companyAction}>
                  <span className={recentActivityStyles.company}>
                    {event.company}
                  </span>
                  <span className={recentActivityStyles.action}>
                    {' '}
                    · {event.action}
                  </span>
                </p>
                <div className={recentActivityStyles.meta}>
                  <time
                    className={recentActivityStyles.time}
                    dateTime={event.absoluteDate}
                  >
                    {event.relativeDate}
                  </time>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={recentActivityStyles.empty}>Sin actividad</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={recentActivityStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && (
        <p className={recentActivityStyles.loading}>{retryLabel}</p>
      )}
    </section>
  ),
);

RecentActivity.displayName = 'RecentActivity';

export default RecentActivity;
