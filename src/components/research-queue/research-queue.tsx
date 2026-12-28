// @buildertechco/ui - ResearchQueue Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Tablero Kanban con columnas por estado.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { researchQueueStyles } from '@/lib/widgets/styles';
import type { ResearchQueueProps } from './research-queue.types';

export const ResearchQueue = forwardRef<HTMLElement, ResearchQueueProps>(
  (
    {
      label = 'Cola de investigación',
      loading = false,
      retryLabel,
      states,
      organization,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-organization={organization}
      className={clsx(researchQueueStyles.base, className)}
      {...props}
    >
      <div className={researchQueueStyles.header}>
        <h3 className={researchQueueStyles.title}>{label}</h3>
      </div>
      {!loading && states.length > 0 ? (
        <div className={researchQueueStyles.board} role='list'>
          {states.map((state) => (
            <div
              key={state.id}
              className={researchQueueStyles.column}
              role='listitem'
            >
              <div className={researchQueueStyles.columnHeader}>
                <span className={researchQueueStyles.columnTitle}>
                  {state.id}
                </span>
                <span className={researchQueueStyles.columnCount}>
                  {state.count}
                </span>
              </div>
              <div
                className={researchQueueStyles.columnList}
                aria-label={`${state.id} (${state.count})`}
              >
                {state.count > 0 ? (
                  Array.from({ length: Math.min(state.count, 5) }, (_, i) => (
                    <div key={i} className={researchQueueStyles.card}>
                      <div className={researchQueueStyles.cardCompany}>
                        Investigación #{i + 1}
                      </div>
                      {state.retryLabel && (
                        <span className={researchQueueStyles.cardMeta}>
                          {state.retryLabel}
                        </span>
                      )}
                    </div>
                  ))
                ) : (
                  <div
                    className={researchQueueStyles.card}
                    style={{ opacity: 0.5 }}
                  >
                    <span className={researchQueueStyles.cardMeta}>
                      Sin elementos
                    </span>
                  </div>
                )}
                {state.count > 5 && (
                  <div
                    className={researchQueueStyles.cardMeta}
                    style={{ textAlign: 'center', paddingTop: '4px' }}
                  >
                    +{state.count - 5} más
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className={researchQueueStyles.empty}>Sin estados</p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={researchQueueStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && (
        <p className={researchQueueStyles.loading}>{retryLabel}</p>
      )}
    </section>
  ),
);

ResearchQueue.displayName = 'ResearchQueue';

export default ResearchQueue;
