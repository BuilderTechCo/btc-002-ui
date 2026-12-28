// @buildertechco/ui - DiscoverySources Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Barras proporcionales horizontales para distribución de fuentes.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { discoverySourcesStyles } from '@/lib/widgets/styles';
import type { DiscoverySourcesProps } from './discovery-sources.types';

export const DiscoverySources = forwardRef<HTMLElement, DiscoverySourcesProps>(
  (
    {
      label = 'Fuentes de descubrimiento',
      loading = false,
      retryLabel,
      sources,
      otherLabel,
      organization,
      className = '',
      ...props
    },
    ref,
  ) => {
    const sourcesList = sources ?? [];
    const maxShare = sourcesList.reduce((max, s) => {
      const val = parseFloat(s.share.replace('%', ''));
      return Math.max(max, isNaN(val) ? 0 : val);
    }, 1);

    return (
      <section
        ref={ref}
        aria-label={label}
        data-organization={organization}
        data-other-label={otherLabel}
        className={clsx(discoverySourcesStyles.base, className)}
        {...props}
      >
        <div className={discoverySourcesStyles.header}>
          <h3 className={discoverySourcesStyles.title}>{label}</h3>
        </div>
        {!loading && sourcesList.length > 0 ? (
          <ul className={discoverySourcesStyles.list}>
            {sourcesList.map((source, index) => {
              const shareVal = parseFloat(source.share.replace('%', ''));
              const width = isNaN(shareVal)
                ? 0
                : Math.max((shareVal / maxShare) * 100, 5);
              return (
                <li
                  key={`${source.label}-${index}`}
                  className={discoverySourcesStyles.item}
                >
                  <div className={discoverySourcesStyles.itemHeader}>
                    <span className={discoverySourcesStyles.itemLabel}>
                      {source.label}
                    </span>
                    <span className={discoverySourcesStyles.itemShare}>
                      {source.share}
                    </span>
                  </div>
                  <div className={discoverySourcesStyles.itemBarTrack}>
                    <div
                      className={clsx(
                        discoverySourcesStyles.itemBarFill,
                        discoverySourcesStyles.itemBarFillHover,
                      )}
                      style={{ width: `${width}%` }}
                      role='img'
                      aria-label={`${source.label}: ${source.share}`}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={discoverySourcesStyles.empty}>Sin fuentes</p>
        )}
        {otherLabel && !loading && (
          <p className={discoverySourcesStyles.other}>{otherLabel}</p>
        )}
        {loading && (
          <p
            {...widgetLoadingStatusAttributes}
            className={discoverySourcesStyles.loading}
          >
            Cargando…
          </p>
        )}
        {retryLabel && (
          <p className={discoverySourcesStyles.loading}>{retryLabel}</p>
        )}
      </section>
    );
  },
);

DiscoverySources.displayName = 'DiscoverySources';

export default DiscoverySources;
