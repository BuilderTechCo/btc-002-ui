// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const separatorStyles = {
  // Estilo de línea: border-solid es el default de <hr>, solid no añade clases
  stroke: {
    solid: '',
    dashed: 'border-dashed',
    dotted: 'border-dotted',
  },

  // Grosor × orientación: la matriz completa es lookup puro
  width: {
    sm: {
      horizontal: 'border-t',
      vertical: 'border-l',
    },
    md: {
      horizontal: 'border-t-2',
      vertical: 'border-l-2',
    },
  },

  // Color del grosor: md (antiguo thick) usa el borde fuerte
  color: {
    sm: 'border-btc-border-default',
    md: 'border-btc-border-strong',
  },

  // Contenedores por orientación
  layout: {
    horizontal: 'w-full',
    vertical: 'w-0 self-stretch',
  },

  // Separador con texto visible
  labeled: 'my-btc-4 flex items-center gap-btc-3',
  labeledLine: 'flex-1',
  labelText:
    'whitespace-nowrap text-btc-caption font-medium text-btc-text-secondary',
} as const;
