// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const headingStyles = {
  // Tamaño tipográfico explícito (prioridad sobre el nivel)
  size: {
    display: 'text-btc-display',
    h1: 'text-btc-h1',
    h2: 'text-btc-h2',
    h3: 'text-btc-h3',
    h4: 'text-btc-h4',
  },

  // Tamaño por defecto según el nivel semántico (4, 5 y 6 usan h4)
  sizeByLevel: {
    1: 'text-btc-h1',
    2: 'text-btc-h2',
    3: 'text-btc-h3',
    4: 'text-btc-h4',
    5: 'text-btc-h4',
    6: 'text-btc-h4',
  },

  // Peso de la fuente ("regular" no añade clase)
  weight: {
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  // Alineación del contenido ("start" no añade clase)
  align: {
    start: '',
    center: 'text-center',
    end: 'text-right',
  },
} as const;
