// @buildertechco/ui - ProspectingFunnel Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Embudo horizontal con barras proporcionales y tasas de conversión.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { prospectingFunnelStyles } from '@/lib/widgets/styles';
import type { ProspectingFunnelProps } from './prospecting-funnel.types';

export const ProspectingFunnel = forwardRef<
  HTMLElement,
  ProspectingFunnelProps
>(
  (
    {
      label = 'Embudo de prospección',
      loading = false,
      retryLabel,
      stages,
      organization,
      className = '',
      ...props
    },
    ref,
  ) => {
    const stagesList = stages ?? [];
    const maxCount = stagesList.reduce((max, s) => Math.max(max, s.count), 1);

    return (
      <section
        ref={ref}
        aria-label={label}
        data-organization={organization}
        className={clsx(prospectingFunnelStyles.base, className)}
        {...props}
      >
        <div className={prospectingFunnelStyles.header}>
          <h3 className={prospectingFunnelStyles.title}>{label}</h3>
        </div>
        {!loading && stagesList.length > 0 ? (
          <ol className={prospectingFunnelStyles.list}>
            {stagesList.map((stage) => {
              const width = Math.max((stage.count / maxCount) * 100, 5);
              return (
                <li key={stage.id} className={prospectingFunnelStyles.item}>
                  <div className={prospectingFunnelStyles.itemLabel}>
                    <span>{stage.label}</span>
                    <span className={prospectingFunnelStyles.itemStats}>
                      <span>{stage.count}</span>
                      {stage.rate && <span>· {stage.rate}</span>}
                    </span>
                  </div>
                  <div className={prospectingFunnelStyles.itemBarTrack}>
                    <div
                      className={clsx(
                        prospectingFunnelStyles.itemBarFill,
                        prospectingFunnelStyles.itemBarFillHover,
                      )}
                      style={{ width: `${width}%` }}
                      role='img'
                      aria-label={`${stage.label}: ${stage.count} prospectos${stage.rate ? `, ${stage.rate} conversión` : ''}`}
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className={prospectingFunnelStyles.empty}>Sin etapas</p>
        )}
        {loading && (
          <p
            {...widgetLoadingStatusAttributes}
            className={prospectingFunnelStyles.loading}
          >
            Cargando…
          </p>
        )}
        {retryLabel && (
          <p className={prospectingFunnelStyles.loading}>{retryLabel}</p>
        )}
      </section>
    );
  },
);

ProspectingFunnel.displayName = 'ProspectingFunnel';

export default ProspectingFunnel;
