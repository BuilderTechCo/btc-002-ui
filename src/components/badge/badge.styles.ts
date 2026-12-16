// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const badgeStyles = {
  base: 'inline-flex items-center font-medium rounded-btc-full transition-btc-colors duration-btc-fast',

  // tone × emphasis: la matriz completa es lookup puro
  tone: {
    brand: {
      strong: 'bg-btc-action-primary text-btc-text-on-brand',
      soft: 'bg-btc-brand/10 text-btc-brand',
      outline:
        'border border-btc-action-primary text-btc-action-primary bg-transparent',
    },
    neutral: {
      strong: 'bg-btc-raised text-btc-text-primary',
      soft: 'bg-btc-surface text-btc-text-primary',
      outline:
        'border border-btc-border-default text-btc-text-secondary bg-transparent',
    },
    success: {
      strong: 'bg-btc-success text-btc-text-on-strong',
      soft: 'bg-btc-success-bg text-btc-success',
      outline: 'border border-btc-success text-btc-success bg-transparent',
    },
    warning: {
      strong: 'bg-btc-warning text-btc-text-on-strong',
      soft: 'bg-btc-warning-bg text-btc-warning',
      outline: 'border border-btc-warning text-btc-warning bg-transparent',
    },
    danger: {
      strong: 'bg-btc-error text-btc-text-on-strong',
      soft: 'bg-btc-error-bg text-btc-error',
      outline: 'border border-btc-error text-btc-error bg-transparent',
    },
    info: {
      strong: 'bg-btc-info text-btc-text-on-strong',
      soft: 'bg-btc-info-bg text-btc-info',
      outline: 'border border-btc-info text-btc-info bg-transparent',
    },
  },

  size: {
    xs: 'px-btc-1 py-btc-0 text-btc-caption gap-btc-1',
    sm: 'px-btc-2 py-btc-0 text-btc-caption gap-btc-1',
    md: 'px-btc-2 py-btc-1 text-btc-caption gap-btc-1',
    lg: 'px-btc-3 py-btc-1 text-btc-control gap-btc-2',
    xl: 'px-btc-4 py-btc-1 text-btc-control gap-btc-2',
  },

  removable: 'pr-btc-1 cursor-pointer',

  remove: {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-6 h-6',
  },
} as const;
