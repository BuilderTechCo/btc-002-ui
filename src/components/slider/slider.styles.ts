// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const sliderStyles = {
  wrapper: 'w-full',

  header: 'mb-btc-2 flex items-center justify-between gap-btc-3',

  label: 'text-btc-control font-medium text-btc-text-primary',

  output: 'text-btc-control text-btc-text-secondary',

  input:
    'w-full rounded-btc-full accent-btc-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus disabled:opacity-60 disabled:cursor-not-allowed',
} as const;
