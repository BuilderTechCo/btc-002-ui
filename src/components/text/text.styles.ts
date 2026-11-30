// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const textStyles = {
  // Escala tipográfica del DS
  size: {
    caption: 'text-btc-caption',
    control: 'text-btc-control',
    body: 'text-btc-body',
    'body-l': 'text-btc-body-l',
    mono: 'text-btc-mono',
  },

  // Peso de la fuente
  weight: {
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  // Color de texto según `muted`
  color: {
    primary: 'text-btc-text-primary',
    secondary: 'text-btc-text-secondary',
  },

  // Fuente mono adicional cuando `as="code"`
  code: 'font-btc-mono',
} as const;
