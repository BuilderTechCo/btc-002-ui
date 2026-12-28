// @buildertechco/ui - ToQualify Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Lista priorizada con ranking numérico y score prominente.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { toQualifyStyles } from '@/lib/widgets/styles';
import type { ToQualifyProps } from './to-qualify.types';

function getScoreClass(score: number | string) {
  const num = typeof score === 'string' ? parseInt(score, 10) : score;
  if (isNaN(num)) return toQualifyStyles.score;
  if (num >= 70) return toQualifyStyles.scoreHigh;
  if (num >= 40) return toQualifyStyles.scoreMid;
  return toQualifyStyles.scoreLow;
}

export const ToQualify = forwardRef<HTMLElement, ToQualifyProps>(
  (
    {
      label = 'Por calificar',
      loading = false,
      retryLabel,
      items,
      limit = 10,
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
      className={clsx(toQualifyStyles.base, className)}
      {...props}
    >
      <div className={toQualifyStyles.header}>
        <h3 className={toQualifyStyles.title}>{label}</h3>
      </div>
      {!loading && items.length > 0 ? (
        <ul className={toQualifyStyles.list}>
          {items.slice(0, limit).map((item, index) => (
            <li
              key={`${item.company}-${index}`}
              className={clsx(
                toQualifyStyles.item,
                index === 0 && toQualifyStyles.rankTop,
              )}
            >
              <span
                className={clsx(
                  toQualifyStyles.rank,
                  index < 3 && toQualifyStyles.rankTop,
                )}
              >
                #{index + 1}
              </span>
              <span className={toQualifyStyles.company}>{item.company}</span>
              <span
                className={clsx(
                  toQualifyStyles.score,
                  getScoreClass(item.score),
                )}
              >
                {item.score}
              </span>
              {item.lastActivity && (
                <span className={toQualifyStyles.lastActivity}>
                  {item.lastActivity}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className={toQualifyStyles.empty}>Sin prospectos por calificar</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={toQualifyStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && <p className={toQualifyStyles.loading}>{retryLabel}</p>}
      {href && items.length > limit && (
        <a
          href={href}
          className='mt-btc-3 block text-center text-btc-caption text-btc-text-brand hover:underline'
        >
          Ver todos ({items.length})
        </a>
      )}
    </section>
  ),
);

ToQualify.displayName = 'ToQualify';

export default ToQualify;
