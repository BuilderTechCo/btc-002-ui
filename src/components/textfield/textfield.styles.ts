// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const textfieldStyles = {
  // Contenedor exterior del campo (label + input + mensajes)
  wrapper: 'w-full',

  label: 'block text-btc-control font-medium text-btc-text-primary mb-btc-1',

  requiredMark: 'text-btc-error ml-btc-1',

  // Envoltura relativa para iconos y botones de sufijo
  fieldWrapper: 'relative',

  // Apariencia: superficie y borde del input (glosario v1.0.0)
  appearance: {
    default:
      'bg-btc-surface border border-btc-border-default hover:border-btc-border-strong',
    filled:
      'bg-btc-raised border border-transparent hover:border-btc-border-default',
    outline:
      'bg-transparent border border-btc-border-strong hover:border-btc-border-focus',
  },

  // Tamaño: altura + padding horizontal + tipografía
  size: {
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-control',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-body',
  },

  // Tamaño de icono acorde al tamaño del campo
  iconSize: { sm: 'xs', md: 'sm', lg: 'md' },

  // Padding lateral cuando hay icono inicial / final o botón de sufijo
  leftPadding: { sm: 'pl-btc-8', md: 'pl-btc-12', lg: 'pl-btc-12' },
  rightPadding: { sm: 'pr-btc-8', md: 'pr-btc-12', lg: 'pr-btc-12' },

  // Clases base del input (siempre aplican)
  input:
    'w-full appearance-none rounded-btc-md text-btc-text-primary placeholder:text-btc-text-muted transition-btc-colors duration-btc-base ease-btc-standard focus:outline-none focus:ring-2 focus:ring-btc-border-focus focus:border-btc-border-focus disabled:bg-btc-raised/50 disabled:opacity-60 disabled:cursor-not-allowed read-only:bg-btc-raised/40',

  // Estado inválido
  invalid:
    'border-btc-error hover:border-btc-error focus:ring-btc-error focus:border-btc-error',

  // Icono inicial (decorativo, no interactivo)
  iconStart:
    'absolute inset-y-0 left-0 flex items-center pl-btc-3 pointer-events-none text-btc-text-muted',

  // Icono final (decorativo, no interactivo)
  iconEnd:
    'absolute inset-y-0 right-0 flex items-center pr-btc-3 pointer-events-none text-btc-text-muted',

  // Botones de sufijo (limpiar / toggle de contraseña)
  suffixButton:
    'absolute inset-y-0 right-btc-3 flex items-center px-btc-1 rounded-btc-sm text-btc-text-muted hover:text-btc-text-primary transition-btc-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Mensajes
  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',
  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
