// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const skeletonStyles = {
  // Base: bloque gris sobre el token de borde
  base: 'bg-btc-border-strong',

  // Animación de pulso (se aplica solo cuando animated)
  animated: 'animate-skeleton',

  // Tipo estructural: forma y altura por kind (glosario v1.0.0)
  kind: {
    text: 'h-4 rounded-btc-sm',
    circle: 'aspect-square rounded-btc-full',
    rect: 'h-8 rounded-btc-md',
    card: 'h-32 rounded-btc-lg',
    'table-row': 'h-10 rounded-btc-sm',
  },

  // Envoltura de múltiples líneas (kind="text" con lines > 1)
  linesWrapper: 'flex flex-col gap-btc-2',

  // Última línea más corta para simular texto cortado
  lastLine: 'w-3/4',
} as const;
