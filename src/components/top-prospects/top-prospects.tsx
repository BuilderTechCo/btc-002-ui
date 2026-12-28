// @buildertechco/ui - TopProspects Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Leaderboard con medallas para top 3 y ranking numérico.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { topProspectsStyles } from '@/lib/widgets/styles';
import type { TopProspectsProps } from './top-prospects.types';

const MEDALS = ['🥇', '🥈', '🥉'] as const;

export const TopProspects = forwardRef<HTMLElement, TopProspectsProps>(
  (
    {
      label = 'Top prospectos',
      loading = false,
      retryLabel,
      items,
      limit = 10,
      sort,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-sort={sort}
      className={clsx(topProspectsStyles.base, className)}
      {...props}
    >
      <div className={topProspectsStyles.header}>
        <h3 className={topProspectsStyles.title}>{label}</h3>
      </div>
      {!loading && items.length > 0 ? (
        <ul className={topProspectsStyles.list}>
          {items.slice(0, limit).map((item, index) => (
            <li
              key={`${item.company}-${index}`}
              className={topProspectsStyles.item}
            >
              {index < 3 ? (
                <span
                  className={clsx(
                    topProspectsStyles.medal,
                    index === 0 && topProspectsStyles.medalGold,
                    index === 1 && topProspectsStyles.medalSilver,
                    index === 2 && topProspectsStyles.medalBronze,
                  )}
                  aria-label={`Puesto ${index + 1}`}
                >
                  {MEDALS[index]}
                </span>
              ) : (
                <span className={topProspectsStyles.rank}>#{index + 1}</span>
              )}
              <span className={topProspectsStyles.company}>{item.company}</span>
              <span className={topProspectsStyles.score}>{item.score}</span>
              {item.lastActivity && (
                <span className={topProspectsStyles.lastActivity}>
                  {item.lastActivity}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className={topProspectsStyles.empty}>Sin prospectos</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={topProspectsStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && <p className={topProspectsStyles.loading}>{retryLabel}</p>}
    </section>
  ),
);

TopProspects.displayName = 'TopProspects';

export default TopProspects;
