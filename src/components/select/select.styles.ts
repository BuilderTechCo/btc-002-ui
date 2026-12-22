// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const selectStyles = {
  // Contenedor exterior (label + trigger + mensajes)
  wrapper: 'relative w-full',

  label: 'block text-btc-control font-medium text-btc-text-primary mb-btc-1',

  requiredMark: 'text-btc-error ml-btc-1',

  // Control base: sin color de fondo ni de borde (los define `appearance`)
  control:
    'w-full appearance-none rounded-btc-md border text-btc-text-primary transition-btc-colors duration-btc-base ease-btc-standard focus:outline-none focus:ring-2 focus:ring-btc-border-focus focus:border-btc-border-focus disabled:opacity-50 disabled:cursor-not-allowed',

  // Apariencia: superficie y borde del trigger (glosario v1.0.0)
  appearance: {
    default:
      'bg-btc-surface border-btc-border-default hover:border-btc-border-strong',
    filled: 'bg-btc-raised border-transparent hover:border-btc-border-default',
    outline:
      'bg-transparent border-btc-border-strong hover:border-btc-border-focus',
  },

  // Estado inválido
  invalid:
    'border-btc-error hover:border-btc-error focus:ring-btc-error focus:border-btc-error',

  // Tamaños del trigger simple
  size: {
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-control',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-body',
  },

  // Tamaños del trigger múltiple (crece con los chips)
  multipleSize: {
    sm: 'min-h-btc-btn-sm px-btc-btn-px-sm py-btc-1 text-btc-caption',
    md: 'min-h-btc-btn-md px-btc-btn-px-md py-btc-1 text-btc-control',
    lg: 'min-h-btc-btn-lg px-btc-btn-px-lg py-btc-1 text-btc-body',
  },

  disabled: 'opacity-50 cursor-not-allowed',

  // Chips del multiple
  chip: 'inline-flex max-w-full items-center gap-btc-1 rounded-btc-sm bg-btc-raised px-btc-2 py-btc-1 text-btc-caption text-btc-text-primary',
  chipLabel: 'truncate',
  chipRemove:
    'inline-flex size-4 min-w-btc-6 min-h-btc-6 shrink-0 items-center justify-center rounded-btc-full text-btc-text-muted hover:bg-btc-border-default hover:text-btc-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',
  chipsRegion: 'flex min-w-0 flex-1 flex-wrap items-center gap-btc-1',
  placeholder: 'truncate text-btc-text-muted',
  triggerSuffix: 'flex shrink-0 items-center gap-btc-1',

  // Botón de limpiar (en trigger múltiple y absoluto en simple)
  clearButton:
    'inline-flex size-5 min-w-btc-6 min-h-btc-6 items-center justify-center rounded-btc-sm text-btc-text-muted hover:text-btc-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',
  clearButtonAbsolute:
    'absolute inset-y-0 right-btc-3 flex min-w-btc-6 items-center justify-center px-btc-1 rounded-btc-sm text-btc-text-muted hover:text-btc-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Indicadores de sufijo (chevron / spinner)
  suffixIcon:
    'absolute inset-y-0 right-0 flex items-center pr-btc-3 pointer-events-none',

  // Panel desplegable
  dropdown:
    'absolute left-0 right-0 z-btc-dropdown mt-btc-1 overflow-hidden rounded-btc-md border border-btc-border-default bg-btc-surface shadow-btc-3 animate-zoom-in',

  // Buscador
  searchWrapper: 'border-b border-btc-border-subtle p-btc-2',
  searchInput:
    'w-full rounded-btc-sm border border-btc-border-default bg-btc-surface px-btc-2 py-btc-1 text-btc-control text-btc-text-primary placeholder:text-btc-text-muted focus:outline-none focus:ring-2 focus:ring-btc-border-focus focus:border-btc-border-focus',

  // Listbox
  listbox: 'max-h-60 overflow-y-auto p-btc-1',
  groupLabel:
    'px-btc-3 pb-btc-1 pt-btc-2 text-btc-caption font-medium text-btc-text-muted',
  noResults: 'p-btc-4 text-center text-btc-control text-btc-text-muted',

  // Opción del listbox (el estado lo completa el componente)
  option:
    'flex w-full cursor-pointer items-center justify-between gap-btc-2 rounded-btc-sm px-btc-3 py-btc-2 text-left text-btc-control transition-btc-colors',
  optionDisabled: 'cursor-not-allowed opacity-50',
  optionActive: 'bg-btc-raised',
  optionLabel: 'truncate',

  // Mensajes
  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',
  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
