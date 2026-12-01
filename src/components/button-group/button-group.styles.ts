// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const buttonGroupStyles = {
  // El padre lleva border y radius; overflow-hidden recorta las esquinas de
  // los hijos cuadrados dentro del redondeo del grupo.
  base: 'inline-flex overflow-hidden rounded-btc-md border border-btc-border-default [&>*]:[border-radius:0] focus-within:outline-none focus-within:ring-2 focus-within:ring-btc-border-focus',

  // Botones unidos: sin gap; separadores con el token de borde.
  orientation: {
    horizontal: 'flex-row divide-x divide-btc-border-default',
    vertical:
      'flex-col items-stretch divide-y divide-btc-border-default [&>*]:w-full',
  },
} as const;
