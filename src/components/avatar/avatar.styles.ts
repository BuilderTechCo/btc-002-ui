// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const avatarStyles = {
  // Base: superficie, tipografía y recorte siempre presentes
  base: 'inline-flex items-center justify-center overflow-hidden select-none bg-btc-brand/10 text-btc-brand font-semibold uppercase',

  // Tamaño: caja + tipografía de las iniciales
  size: {
    xs: 'w-6 h-6 text-btc-caption',
    sm: 'w-8 h-8 text-btc-caption',
    md: 'w-10 h-10 text-btc-h4',
    lg: 'w-12 h-12 text-btc-h4',
    xl: 'w-16 h-16 text-btc-h4',
  },

  // Radio de esquina (glosario v1.0.0, D1): full persona, md organización
  radius: {
    full: 'rounded-btc-full',
    md: 'rounded-btc-md',
  },

  // Imagen de perfil
  image: 'h-full w-full object-cover',
} as const;
