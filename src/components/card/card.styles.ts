// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const cardStyles = {
  base: 'rounded-btc-lg',

  // raised × bordered: la matriz completa es lookup puro
  surface: {
    plain: {
      plain: 'bg-btc-surface border border-btc-border-default',
      bordered: 'bg-transparent border border-btc-border-strong',
    },
    raised: {
      plain: 'bg-btc-surface border-none shadow-btc-2',
      bordered: 'bg-btc-surface border border-btc-border-default shadow-btc-2',
    },
  },

  padding: {
    none: '',
    sm: 'p-btc-3',
    md: 'p-btc-4',
    lg: 'p-btc-6',
  },

  // El sangrado de Header/Footer por padding vive en getCardBleed()
  // (card-bleed.ts): es lógica derivada, no un lookup más de esta tabla.

  header:
    'flex flex-col items-start gap-btc-1 border-b border-btc-border-subtle',
  headerRow: 'flex w-full items-center justify-between gap-btc-2',
  headerColumn: 'flex flex-col items-start gap-btc-1 flex-1 min-w-0',
  headerClose:
    'flex h-btc-8 w-btc-8 items-center justify-center rounded-btc-md text-btc-text-muted hover:text-btc-text-primary hover:bg-btc-raised transition-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',
  title: 'text-btc-h3 font-semibold text-btc-text-primary',
  description: 'text-btc-caption text-btc-text-primary',
  content: 'flex flex-col gap-btc-3 min-w-0 py-btc-3',
  footer:
    'flex items-center justify-end gap-btc-2 mt-btc-4 border-t border-btc-border-subtle',
  actions: 'flex items-center justify-end gap-btc-2',
} as const;
