// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const tooltipStyles = {
  wrapper: 'relative inline-flex',
  tooltip:
    'absolute z-btc-tooltip rounded-btc-sm border border-btc-border-strong bg-btc-raised px-btc-2 py-btc-1 shadow-btc-2 text-btc-caption text-btc-text-primary whitespace-nowrap',

  // Posicionamiento por placement (relativo al wrapper; start=left, end=right en LTR)
  placement: {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-btc-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-btc-2',
    start: 'right-full top-1/2 -translate-y-1/2 mr-btc-2',
    end: 'left-full top-1/2 -translate-y-1/2 ml-btc-2',
  },
} as const;
