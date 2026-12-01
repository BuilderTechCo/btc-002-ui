// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const imageStyles = {
  // object-fit del img
  fit: {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
    none: 'object-none',
  },

  // Proporción del contenedor (solo cuando ratio ≠ auto)
  ratio: {
    '1/1': 'aspect-square',
    '4/3': 'aspect-4/3',
    '16/9': 'aspect-video',
    '21/9': 'aspect-21/9',
  },

  // Radio de esquina en la escala canónica (glosario v1.0.0, D1)
  radius: {
    md: 'rounded-btc-md',
    full: 'rounded-btc-full',
  },

  // img sin ratio fijo: escala con ancho máximo
  auto: 'max-w-full',

  // img con ratio fijo: llena el contenedor
  fill: 'h-full w-full',

  // Contenedor con proporción fija
  wrapper: 'overflow-hidden',

  // Caption
  caption: 'text-btc-caption text-btc-text-secondary mt-btc-2',
} as const;
