// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const textAreaStyles = {
  wrapper: 'w-full',

  label: 'block text-btc-control font-medium text-btc-text-primary mb-btc-1',

  requiredMark: 'text-btc-error ml-btc-1',

  field:
    'w-full appearance-none rounded-btc-md text-btc-text-primary placeholder:text-btc-text-muted transition-btc-colors duration-btc-base ease-btc-standard bg-btc-surface border border-btc-border-default hover:border-btc-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:border-btc-border-focus disabled:bg-btc-raised/50 disabled:opacity-60 disabled:cursor-not-allowed read-only:bg-btc-raised/40',

  // Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl)
  size: {
    xs: 'h-btc-btn-xs px-btc-btn-px-xs py-btc-1 text-btc-caption',
    sm: 'h-btc-btn-sm px-btc-btn-px-sm py-btc-1 text-btc-caption',
    md: 'h-btc-btn-md px-btc-btn-px-md py-btc-2 text-btc-control',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg py-btc-2 text-btc-control',
    xl: 'h-btc-btn-xl px-btc-btn-px-xl py-btc-3 text-btc-body',
  },

  resize: {
    none: 'resize-none',
    vertical: 'resize-y',
    both: 'resize',
  },

  invalid:
    'border-btc-error hover:border-btc-error focus-visible:ring-btc-error focus-visible:border-btc-error',

  count: 'mt-btc-1 text-right text-btc-caption text-btc-text-secondary',

  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',

  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
