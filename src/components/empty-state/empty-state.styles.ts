// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const emptyStateStyles = {
  // Contenedor principal
  container:
    'rounded-btc-lg bg-btc-surface border border-btc-border-default flex flex-col items-center text-center gap-btc-4',

  // Tamaño del contenedor
  size: {
    sm: 'max-w-sm p-btc-6',
    md: 'max-w-md p-btc-8',
    lg: 'max-w-lg p-btc-8',
  },

  // Contenido centrado horizontalmente
  centered: 'mx-auto',

  // Ilustración dentro del círculo de marca
  illustration:
    'flex size-16 rounded-btc-full bg-btc-brand/10 items-center justify-center text-btc-brand',

  // Bloque de texto
  content: 'flex flex-col gap-btc-2 w-full',
  title: 'text-btc-h3 font-semibold text-btc-text-primary',
  description: 'text-btc-body text-btc-text-primary',

  // Bloque de acciones
  actions:
    'flex flex-col sm:flex-row items-center justify-center gap-btc-2 w-full mt-btc-2',
  actionButton: 'w-full sm:w-auto',
} as const;
