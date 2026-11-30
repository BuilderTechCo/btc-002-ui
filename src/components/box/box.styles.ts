// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const boxStyles = {
  padding: {
    0: '',
    1: 'p-btc-1',
    2: 'p-btc-2',
    3: 'p-btc-3',
    4: 'p-btc-4',
    6: 'p-btc-6',
    8: 'p-btc-8',
    12: 'p-btc-12',
    16: 'p-btc-16',
  },

  paddingX: {
    0: '',
    1: 'px-btc-1',
    2: 'px-btc-2',
    3: 'px-btc-3',
    4: 'px-btc-4',
    6: 'px-btc-6',
    8: 'px-btc-8',
    12: 'px-btc-12',
    16: 'px-btc-16',
  },

  paddingY: {
    0: '',
    1: 'py-btc-1',
    2: 'py-btc-2',
    3: 'py-btc-3',
    4: 'py-btc-4',
    6: 'py-btc-6',
    8: 'py-btc-8',
    12: 'py-btc-12',
    16: 'py-btc-16',
  },

  // Escala canónica de radio (glosario v1.0.0, D1)
  radius: {
    none: '',
    xs: 'rounded-btc-xs',
    md: 'rounded-btc-md',
    full: 'rounded-btc-full',
  },

  // Elevación: `raised` aplica shadow-btc-2; false/ausente no añade sombra
  raised: 'shadow-btc-2',

  background: {
    app: 'bg-btc-app',
    surface: 'bg-btc-surface',
    raised: 'bg-btc-raised',
  },

  borderColor: {
    subtle: 'border-btc-border-subtle',
    default: 'border-btc-border-default',
    strong: 'border-btc-border-strong',
  },
} as const;
