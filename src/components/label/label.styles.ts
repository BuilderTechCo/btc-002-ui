// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const labelStyles = {
  base: 'block font-medium mb-btc-1',

  size: {
    sm: 'text-btc-caption',
    md: 'text-btc-control',
    lg: 'text-btc-body',
  },

  // Estado de validación × color del texto
  color: {
    valid: 'text-btc-text-primary',
    invalid: 'text-btc-error',
  },

  required: 'text-btc-error ml-btc-1',
  hint: 'ml-btc-2 text-btc-text-secondary font-normal',
} as const;
