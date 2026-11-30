// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const tabsStyles = {
  // Lista de pestañas (role="tablist")
  list: {
    base: 'flex gap-btc-1 border-b border-btc-border-default',
    orientation: {
      horizontal: 'flex-row items-center',
      vertical: 'flex-col items-stretch',
    },
  },

  // Pestaña individual (role="tab")
  tab: {
    base: 'inline-flex items-center gap-btc-2 whitespace-nowrap px-btc-3 py-btc-2 text-btc-control border-b-2 transition-btc-colors duration-btc-fast ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',
    selected: 'border-btc-brand font-medium text-btc-text-primary',
    unselected:
      'border-transparent text-btc-text-secondary hover:bg-btc-raised hover:text-btc-text-primary',
    disabled: 'cursor-not-allowed opacity-50',
  },

  // Panel de contenido (role="tabpanel")
  panel: 'p-btc-4 text-btc-body text-btc-text-primary',
} as const;
