// @buildertechco/ui - DataQuality Component
// Widget presentacional: recibe datos por props, sin lógica de negocio.
// Identidad visual: Barras de progreso por campo con umbral de calidad.

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { widgetLoadingStatusAttributes } from '@/lib/widgets/loading-status';
import { dataQualityStyles } from '@/lib/widgets/styles';
import type { DataQualityProps } from './data-quality.types';

function getCompletenessClass(completeness: number | string) {
  const num =
    typeof completeness === 'string' ? parseFloat(completeness) : completeness;
  if (isNaN(num)) return dataQualityStyles.itemBarFill;
  if (num >= 80) return dataQualityStyles.itemBarFillGood;
  if (num >= 50) return dataQualityStyles.itemBarFillWarn;
  return dataQualityStyles.itemBarFillPoor;
}

export const DataQuality = forwardRef<HTMLElement, DataQualityProps>(
  (
    {
      label = 'Calidad de datos',
      loading = false,
      retryLabel,
      fields,
      threshold,
      className = '',
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      aria-label={label}
      data-threshold={threshold}
      className={clsx(dataQualityStyles.base, className)}
      {...props}
    >
      <div className={dataQualityStyles.header}>
        <h3 className={dataQualityStyles.title}>{label}</h3>
      </div>
      {!loading && fields.length > 0 ? (
        <ul className={dataQualityStyles.list}>
          {fields.map((field, index) => {
            const val =
              typeof field.completeness === 'string'
                ? parseFloat(field.completeness)
                : field.completeness;
            const width = isNaN(val) ? 0 : Math.min(Math.max(val, 0), 100);
            return (
              <li
                key={`${field.field}-${index}`}
                className={dataQualityStyles.item}
              >
                <div className={dataQualityStyles.itemHeader}>
                  <span className={dataQualityStyles.itemField}>
                    {field.field}
                  </span>
                  <span className={dataQualityStyles.itemCompleteness}>
                    {typeof field.completeness === 'string' &&
                    field.completeness.includes('%')
                      ? field.completeness
                      : `${val}%`}
                  </span>
                </div>
                <div className={dataQualityStyles.itemBarTrack}>
                  <div
                    className={clsx(
                      dataQualityStyles.itemBarFill,
                      getCompletenessClass(field.completeness),
                    )}
                    style={{ width: `${width}%` }}
                    role='img'
                    aria-label={`${field.field}: ${width}% completitud`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={dataQualityStyles.empty}>Sin campos</p>
      )}
      {threshold && (
        <p className={dataQualityStyles.threshold}>
          Umbral mínimo: {threshold}%
        </p>
      )}
      {loading && (
        <p
          {...widgetLoadingStatusAttributes}
          className={dataQualityStyles.loading}
        >
          Cargando…
        </p>
      )}
      {retryLabel && <p className={dataQualityStyles.loading}>{retryLabel}</p>}
    </section>
  ),
);

DataQuality.displayName = 'DataQuality';

export default DataQuality;
