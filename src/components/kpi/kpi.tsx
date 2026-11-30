// @buildertechco/ui - Kpi Component
// Tarjeta de indicador clave con label, valor, cambio direccional y hint
// El valor escala con `size`; el tono del delta se deriva de `change` y `goodWhen`

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { KpiProps, KpiChangeDirection, KpiGoodWhen } from './kpi.types';
import { kpiStyles } from './kpi.styles';

/** Dirección del cambio derivada del texto: signo inicial; cero o vacío → flat */
function deriveChangeDirection(change: string): KpiChangeDirection {
  const text = change.trim();
  if (text === '' || /^[-−+]?\s*0([.,]0+)?\s*%?$/.test(text)) {
    return 'flat';
  }
  if (text.startsWith('-') || text.startsWith('−') || text.startsWith('(')) {
    return 'down';
  }
  return 'up';
}

/** Tono del delta derivado: coincide con goodWhen → success; si no → danger */
function deriveChangeTone(
  direction: KpiChangeDirection,
  goodWhen: KpiGoodWhen,
): keyof typeof kpiStyles.deltaTone {
  if (direction === 'flat') return 'neutral';
  return direction === goodWhen ? 'success' : 'danger';
}

export const Kpi = forwardRef<HTMLDivElement, KpiProps>(
  (
    {
      label,
      value,
      change,
      goodWhen = 'up',
      hint,
      size = 'md',
      className = '',
      ...props
    },
    ref,
  ) => {
    const direction = change ? deriveChangeDirection(change) : 'flat';
    const tone = deriveChangeTone(direction, goodWhen);
    const icon = kpiStyles.deltaIcon[direction];

    return (
      <div
        ref={ref}
        role='group'
        aria-label={label}
        className={clsx(kpiStyles.base, className)}
        {...props}
      >
        <p className={kpiStyles.label}>{label}</p>
        <p className={clsx(kpiStyles.value, kpiStyles.valueSize[size])}>
          {value}
        </p>
        {change && (
          <p className={clsx(kpiStyles.delta, kpiStyles.deltaTone[tone])}>
            <Icon
              name={icon.name}
              category={icon.category}
              size='xs'
              aria-hidden='true'
            />
            <span>{change}</span>
          </p>
        )}
        {hint && <p className={kpiStyles.hint}>{hint}</p>}
      </div>
    );
  },
);

Kpi.displayName = 'Kpi';

export default Kpi;
