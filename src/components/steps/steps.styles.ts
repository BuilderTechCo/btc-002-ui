// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const stepsStyles = {
  // Indicador circular del paso (número o check)
  indicator: {
    base: 'flex size-8 flex-none items-center justify-center rounded-btc-full text-btc-control font-medium transition-btc-colors duration-btc-base ease-btc-standard',
    state: {
      completed: 'bg-btc-brand text-btc-text-on-brand',
      current:
        'bg-btc-action-primary text-btc-text-on-brand ring-2 ring-btc-border-focus',
      pending: 'border border-btc-border-default text-btc-text-secondary',
    },
  },

  // Elemento fila de un paso (indicador + etiquetas)
  step: 'flex items-center gap-btc-3 rounded-btc-md transition-btc-colors duration-btc-fast ease-btc-standard',

  // Extra del paso navegable (botón de paso completado)
  button:
    'p-btc-1 text-left hover:bg-btc-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Etiqueta del paso según su estado
  label: {
    completed: 'text-btc-control font-medium text-btc-text-primary',
    current: 'text-btc-control font-medium text-btc-text-primary',
    pending: 'text-btc-control font-medium text-btc-text-secondary',
  },

  // Descripción opcional del paso
  description: 'text-btc-caption text-btc-text-secondary',

  // Lista contenedora según la orientación
  list: {
    horizontal: 'flex flex-row items-start',
    vertical: 'flex flex-col items-stretch',
  },

  // li de cada paso según la orientación
  item: {
    base: 'flex flex-1 gap-btc-3',
    horizontal: 'flex-row items-center',
    vertical: 'flex-col',
  },

  // Conector entre pasos (aria-hidden)
  connector: {
    horizontal: 'h-px flex-1 bg-btc-border-default',
    vertical: 'ml-btc-4 w-px flex-1 bg-btc-border-default',
  },
} as const;
