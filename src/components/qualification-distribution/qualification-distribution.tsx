// @buildertechco/ui - QualificationDistribution Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Distribución horizontal con badges de nivel y barras proporcionales.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { qualificationDistributionStyles } from '@/lib/widgets/styles';
import type { QualificationDistributionProps } from './qualification-distribution.types';

const LEVEL_COLORS: Record<string, string> = {
  A: 'bg-btc-success',
  B: 'bg-btc-info',
  C: 'bg-btc-warning',
  D: 'bg-btc-error',
  'Sin calificar': 'bg-btc-text-secondary',
};

function getLevelColor(level: string) {
  return LEVEL_COLORS[level] || 'bg-btc-action-primary';
}

export const QualificationDistribution = forwardRef<
  HTMLElement,
  QualificationDistributionProps
>(
  (
    {
      label = 'Distribución de calificación',
      loading = false,
      retryLabel,
      levels,
      organization,
      className = '',
      ...props
    },
    ref,
  ) => {
    const levelsList = levels ?? [];
    const maxCount = levelsList.reduce((max, l) => Math.max(max, l.count), 1);

    return (
      <section
        ref={ref}
        aria-label={label}
        data-organization={organization}
        className={clsx(qualificationDistributionStyles.base, className)}
        {...props}
      >
        <div className={qualificationDistributionStyles.header}>
          <h3 className={qualificationDistributionStyles.title}>{label}</h3>
        </div>
        {!loading && levelsList.length > 0 ? (
          <ul className={qualificationDistributionStyles.list}>
            {levelsList.map((level, index) => {
              const width = Math.max((level.count / maxCount) * 100, 5);
              return (
                <li
                  key={`${level.level}-${index}`}
                  className={qualificationDistributionStyles.item}
                >
                  <div className={qualificationDistributionStyles.itemHeader}>
                    <div className={qualificationDistributionStyles.itemLevel}>
                      <span
                        className={clsx(
                          qualificationDistributionStyles.levelBadge,
                          getLevelColor(level.level),
                        )}
                        aria-label={`Nivel ${level.level}`}
                      >
                        {level.level.charAt(0)}
                      </span>
                      <span
                        className={qualificationDistributionStyles.levelLabel}
                      >
                        {level.level}
                      </span>
                    </div>
                    <span className={qualificationDistributionStyles.itemCount}>
                      {level.count}
                    </span>
                  </div>
                  <div className={qualificationDistributionStyles.itemBarTrack}>
                    <div
                      className={clsx(
                        qualificationDistributionStyles.itemBarFill,
                        qualificationDistributionStyles.itemBarFillHover,
                      )}
                      style={{ width: `${width}%` }}
                      role='img'
                      aria-label={`${level.level}: ${level.count} prospectos`}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={qualificationDistributionStyles.empty}>Sin niveles</p>
        )}
        {loading && (
          <p
            {...widgetLoadingStatusAttributes}
            className={qualificationDistributionStyles.loading}
          >
            Cargando…
          </p>
        )}
        {retryLabel && (
          <p className={qualificationDistributionStyles.loading}>
            {retryLabel}
          </p>
        )}
      </section>
    );
  },
);

QualificationDistribution.displayName = 'QualificationDistribution';

export default QualificationDistribution;
