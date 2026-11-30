// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const listStyles = {
  // Espaciado vertical entre ítems ("none" no añade clase)
  spacing: {
    none: '',
    tight: 'space-y-btc-1',
    normal: 'space-y-btc-2',
  },

  // Marcador de los ítems; el padding del marcador usa la escala btc-*
  marker: {
    disc: 'list-disc pl-btc-6',
    decimal: 'list-decimal pl-btc-6',
    none: 'list-none',
  },
} as const;
