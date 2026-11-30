// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const linkButtonStyles = {
  base: 'inline-flex items-center justify-center gap-btc-1 font-medium whitespace-nowrap transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // tone × emphasis: la matriz completa es lookup puro
  tone: {
    brand: {
      strong:
        'bg-btc-action-primary text-btc-text-on-brand hover:bg-btc-action-hover active:bg-btc-action-pressed',
      soft: 'bg-btc-brand/10 text-btc-brand hover:bg-btc-brand/20',
      outline:
        'border border-btc-action-primary text-btc-action-primary bg-transparent hover:bg-btc-brand/10',
      quiet: 'bg-transparent text-btc-brand hover:bg-btc-brand/10',
    },
    neutral: {
      strong: 'bg-btc-raised text-btc-text-primary hover:bg-btc-surface',
      soft: 'bg-btc-surface text-btc-text-primary hover:bg-btc-raised',
      outline:
        'border border-btc-border-default text-btc-text-primary bg-transparent hover:bg-btc-surface',
      quiet:
        'bg-transparent text-btc-text-secondary hover:text-btc-text-primary hover:bg-btc-surface',
    },
    success: {
      strong: 'bg-btc-success text-btc-text-on-brand hover:bg-btc-success/90',
      soft: 'bg-btc-success-bg text-btc-success hover:bg-btc-success/20',
      outline:
        'border border-btc-success text-btc-success bg-transparent hover:bg-btc-success/10',
      quiet: 'bg-transparent text-btc-success hover:bg-btc-success/10',
    },
    warning: {
      strong:
        'bg-btc-warning text-btc-text-on-brand hover:bg-btc-warning/90 active:bg-btc-warning/80',
      soft: 'bg-btc-warning-bg text-btc-warning hover:bg-btc-warning/20',
      outline:
        'border border-btc-warning text-btc-warning bg-transparent hover:bg-btc-warning/10',
      quiet: 'bg-transparent text-btc-warning hover:bg-btc-warning/10',
    },
    danger: {
      strong: 'bg-btc-error text-btc-text-on-brand hover:bg-btc-error/90',
      soft: 'bg-btc-error-bg text-btc-error hover:bg-btc-error/20',
      outline:
        'border border-btc-error text-btc-error bg-transparent hover:bg-btc-error/10',
      quiet: 'bg-transparent text-btc-error hover:bg-btc-error/10',
    },
    info: {
      strong: 'bg-btc-info text-btc-text-on-brand hover:bg-btc-info/90',
      soft: 'bg-btc-info-bg text-btc-info hover:bg-btc-info/20',
      outline:
        'border border-btc-info text-btc-info bg-transparent hover:bg-btc-info/10',
      quiet: 'bg-transparent text-btc-info hover:bg-btc-info/10',
    },
  },

  size: {
    xs: 'h-btc-btn-xs px-btc-btn-px-xs text-btc-caption',
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-caption',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-body',
    xl: 'h-btc-btn-xl px-btc-btn-px-xl text-btc-body',
  },

  state: (disabled: boolean | undefined) =>
    disabled ? 'opacity-50 pointer-events-none cursor-not-allowed' : '',
} as const;
