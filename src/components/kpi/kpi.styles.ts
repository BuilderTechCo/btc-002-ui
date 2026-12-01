// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const kpiStyles = {
  // Tarjeta: superficie, borde, radio y padding siempre presentes
  base: 'bg-btc-surface border border-btc-border-default rounded-btc-md p-btc-4 space-y-btc-1',

  label: 'text-btc-caption text-btc-text-secondary',

  value: 'font-semibold text-btc-text-primary',

  valueSize: {
    sm: 'text-btc-h3',
    md: 'text-btc-h2',
    lg: 'text-btc-h1',
  },

  hint: 'text-btc-caption text-btc-text-secondary',

  delta: 'flex items-center gap-btc-1 text-btc-caption',

  // Tono del delta derivado de `change` + `goodWhen` (glosario v1.0.0)
  deltaTone: {
    success: 'text-btc-success',
    danger: 'text-btc-error',
    neutral: 'text-btc-text-secondary',
  },

  // Icono según la dirección derivada del cambio
  deltaIcon: {
    up: { name: 'chevronUp', category: 'nav' },
    down: { name: 'chevronDown', category: 'nav' },
    flat: { name: 'moreHorizontal', category: 'action' },
  },
} as const;
