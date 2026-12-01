// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const switchStyles = {
  base: 'flex items-center gap-btc-3 rounded-btc-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus disabled:cursor-not-allowed disabled:opacity-60',

  track:
    'flex shrink-0 items-center rounded-btc-full transition-btc-colors duration-btc-fast ease-btc-standard',

  // Tamaños aplicables del sistema: sm–md–lg (los tamaños xs/xl no aplican a interruptores)
  trackSize: {
    sm: 'h-6 w-10 p-btc-1',
    md: 'h-7 w-12 p-btc-1',
    lg: 'h-8 w-14 p-btc-1',
  },

  trackOn: 'bg-btc-action-primary',

  trackOff: 'bg-btc-border-strong',

  thumb:
    'rounded-btc-full bg-btc-surface shadow-btc-1 transition-btc-transform duration-btc-fast ease-btc-standard',

  thumbSize: {
    sm: 'size-4',
    md: 'size-5',
    lg: 'size-6',
  },

  // Desplazamiento del thumb cuando está activado (ancho - thumb - padding)
  thumbTranslate: {
    sm: 'translate-x-4',
    md: 'translate-x-5',
    lg: 'translate-x-6',
  },

  label: 'text-btc-control text-btc-text-primary',

  labelHidden: 'sr-only',
} as const;
