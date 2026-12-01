// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const breadcrumbsStyles = {
  // Lista ordenada de la miga de pan
  list: 'flex list-none flex-wrap items-center gap-btc-2',

  // Enlace de un elemento intermedio
  link: 'text-btc-control text-btc-text-secondary transition-btc-colors duration-btc-fast hover:text-btc-text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Elemento actual (último de la secuencia)
  current: 'text-btc-control font-medium text-btc-text-primary',

  // li contenedor de cada elemento
  item: 'flex items-center',

  // Elemento colapsado (puntos suspensivos con maxItems)
  ellipsis: 'text-btc-control text-btc-text-muted',

  // li contenedor del separador
  separator: 'flex items-center text-btc-text-muted',
} as const;
