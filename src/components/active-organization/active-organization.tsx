// @buildertechco/ui - ActiveOrganization Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Dashboard KPI con 3 métricas clave en grid.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { activeOrganizationStyles } from '@/lib/widgets/styles';
import type { ActiveOrganizationProps } from './active-organization.types';

export const ActiveOrganization = forwardRef<
  HTMLElement,
  ActiveOrganizationProps
>(
  (
    {
      label = 'Organización activa',
      loading = false,
      retryLabel,
      organization = '—',
      members = 0,
      companiesManaged = 0,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-organization={organization}
      className={clsx(activeOrganizationStyles.base, className)}
      {...props}
    >
      <div className={activeOrganizationStyles.header}>
        <div className={activeOrganizationStyles.orgBadge} aria-hidden='true'>
          <svg
            className={activeOrganizationStyles.orgIcon}
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
            <circle cx='9' cy='7' r='4' />
            <path d='M23 21v-2a4 4 0 0 0-3-3.87' />
            <path d='M16 3.13a4 4 0 0 1 0 7.75' />
          </svg>
        </div>
        <h3 className={activeOrganizationStyles.title}>{organization}</h3>
      </div>
      {!loading ? (
        <dl className={activeOrganizationStyles.list}>
          <div className={activeOrganizationStyles.kpi}>
            <dt className={activeOrganizationStyles.kpiLabel}>Miembros</dt>
            <dd
              className={clsx(
                activeOrganizationStyles.kpiValue,
                activeOrganizationStyles.kpiValueMono,
              )}
            >
              {members}
            </dd>
          </div>
          <div className={activeOrganizationStyles.kpi}>
            <dt className={activeOrganizationStyles.kpiLabel}>
              Empresas gestionadas
            </dt>
            <dd
              className={clsx(
                activeOrganizationStyles.kpiValue,
                activeOrganizationStyles.kpiValueMono,
              )}
            >
              {companiesManaged}
            </dd>
          </div>
          <div className={activeOrganizationStyles.kpi}>
            <dt className={activeOrganizationStyles.kpiLabel}>Estado</dt>
            <dd className={activeOrganizationStyles.kpiValue}>
              <span className={activeOrganizationStyles.statusBadge}>
                Activa
              </span>
            </dd>
          </div>
        </dl>
      ) : (
        <p className={activeOrganizationStyles.empty}>Sin organización</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={activeOrganizationStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && (
        <p className={activeOrganizationStyles.loading}>{retryLabel}</p>
      )}
    </section>
  ),
);

ActiveOrganization.displayName = 'ActiveOrganization';

export default ActiveOrganization;
