// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const drawerStyles = {
  overlay: 'fixed inset-0 z-btc-modal bg-btc-app/95 animate-fade-in',
  panel:
    'fixed z-btc-modal flex flex-col bg-btc-surface shadow-btc-5 overflow-y-auto focus-visible:outline-none',
  header:
    'flex items-start justify-between gap-btc-4 border-b border-btc-border-subtle px-btc-6 py-btc-4',
  headerContent: 'min-w-0 flex-1',
  title: 'truncate text-btc-h4 font-semibold text-btc-text-primary',
  description: 'mt-btc-1 text-btc-control text-btc-text-secondary',
  body: 'flex-1 p-btc-6',
  close:
    'rounded-btc-md p-btc-1 text-btc-text-muted hover:bg-btc-raised hover:text-btc-text-primary transition-btc-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Posición del panel según el placement (start=left, end=right en LTR)
  placement: {
    start: 'inset-y-0 left-0',
    end: 'inset-y-0 right-0',
    top: 'inset-x-0 top-0',
    bottom: 'inset-x-0 bottom-0',
  },

  // Tamaño del panel según el placement
  size: {
    start: {
      sm: 'w-80',
      md: 'w-96',
      lg: 'max-w-lg w-full',
    },
    end: {
      sm: 'w-80',
      md: 'w-96',
      lg: 'max-w-lg w-full',
    },
    top: {
      sm: 'h-64',
      md: 'h-80',
      lg: 'h-96',
    },
    bottom: {
      sm: 'h-64',
      md: 'h-80',
      lg: 'h-96',
    },
  },
} as const;
