// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const paginationStyles = {
  // Base de todos los botones (número, navegación)
  base: 'inline-flex items-center justify-center font-medium rounded-btc-md border border-btc-border-default transition-btc-colors duration-btc-fast ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-app disabled:cursor-not-allowed disabled:opacity-50',

  // Tamaño: altura + padding + tipografía (glosario: xs–xl)
  size: {
    xs: 'h-btc-btn-xs px-btc-btn-px-sm text-btc-caption gap-btc-1',
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-control gap-btc-1',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control gap-btc-2',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-body gap-btc-2',
    xl: 'h-btc-btn-xl px-btc-btn-px-xl text-btc-body gap-btc-2',
  },

  // Botón de número de página
  page: {
    current:
      'bg-btc-action-primary text-btc-text-on-brand hover:bg-btc-action-hover',
    other:
      'text-btc-text-secondary hover:bg-btc-surface hover:text-btc-text-primary',
  },

  // Botones de navegación (primera/anterior/siguiente/última)
  nav: 'text-btc-text-secondary hover:bg-btc-surface hover:text-btc-text-primary',

  // Elemento de puntos suspensivos
  ellipsis: 'flex items-center px-btc-1 text-btc-control text-btc-text-muted',

  // Lista contenedora
  list: 'flex list-none items-center gap-btc-1',
} as const;
