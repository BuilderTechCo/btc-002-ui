// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const progressStyles = {
  wrapper: 'flex w-full items-center gap-btc-2',
  track: 'min-w-0 flex-1 rounded-btc-full bg-btc-surface overflow-hidden',
  fill: 'h-full rounded-btc-full transition-btc-colors duration-btc-base ease-btc-standard',

  // Altura del track por tamaño
  size: {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  },

  // Color del relleno por tone (coherente con la paleta de Toast)
  tone: {
    brand: 'bg-btc-action-primary',
    success: 'bg-btc-success',
    warning: 'bg-btc-warning',
    danger: 'bg-btc-error',
    info: 'bg-btc-info',
  },

  // Porcentaje junto a la barra
  value: 'text-btc-caption text-btc-text-secondary',
} as const;
