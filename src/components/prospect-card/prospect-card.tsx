// @buildertechco/ui - ProspectCard Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Hero prospect overview con status badge prominente y acción principal.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { prospectCardStyles } from '@/lib/widgets/styles';
import type { ProspectCardProps } from './prospect-card.types';

function getStatusClass(status: string) {
  const s = status.toLowerCase();
  if (
    s.includes('activo') ||
    s.includes('qualified') ||
    s.includes('ganado') ||
    s.includes('won')
  ) {
    return prospectCardStyles.statusSuccess;
  }
  if (
    s.includes('pendiente') ||
    s.includes('progreso') ||
    s.includes('negociando') ||
    s.includes('calificar')
  ) {
    return prospectCardStyles.statusWarning;
  }
  if (
    s.includes('perdido') ||
    s.includes('rechazado') ||
    s.includes('cerrado') ||
    s.includes('lost')
  ) {
    return prospectCardStyles.statusError;
  }
  if (s.includes('nuevo') || s.includes('contactado') || s.includes('info')) {
    return prospectCardStyles.statusInfo;
  }
  return prospectCardStyles.statusDefault;
}

export const ProspectCard = forwardRef<HTMLElement, ProspectCardProps>(
  (
    {
      label = 'Tarjeta de prospecto',
      loading = false,
      retryLabel,
      company = '—',
      status = 'Nuevo',
      score,
      organization,
      actionLabel,
      onAction,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-organization={organization}
      className={clsx(prospectCardStyles.base, className)}
      {...props}
    >
      <div className={prospectCardStyles.header}>
        <h3 className={prospectCardStyles.title}>{label}</h3>
      </div>
      {!loading ? (
        <>
          <div className={prospectCardStyles.content}>
            <div className={prospectCardStyles.company}>{company}</div>
            <span
              className={clsx(
                prospectCardStyles.statusBadge,
                getStatusClass(status),
              )}
            >
              {status}
            </span>
            <p className={prospectCardStyles.meta}>
              {score !== undefined && (
                <span className={prospectCardStyles.score}>
                  <span aria-hidden='true'>★</span> {score}
                </span>
              )}
              {organization && <span>· {organization}</span>}
            </p>
            {actionLabel && onAction && (
              <button
                type='button'
                className={prospectCardStyles.actionBtn}
                onClick={onAction}
              >
                {actionLabel}
              </button>
            )}
          </div>
        </>
      ) : (
        <p className={prospectCardStyles.empty}>Sin prospecto</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={prospectCardStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && <p className={prospectCardStyles.meta}>{retryLabel}</p>}
    </section>
  ),
);

ProspectCard.displayName = 'ProspectCard';

export default ProspectCard;
