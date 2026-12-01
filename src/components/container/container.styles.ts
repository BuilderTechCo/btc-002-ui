// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const containerStyles = {
  // Ancho máximo: utilidades de estructura de Tailwind permitidas
  maxWidth: {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full',
  },

  // Padding horizontal en la escala btc-*
  padding: {
    0: '',
    2: 'px-btc-2',
    4: 'px-btc-4',
    6: 'px-btc-6',
    8: 'px-btc-8',
  },

  // Centrado horizontal
  centered: 'mx-auto',
} as const;
