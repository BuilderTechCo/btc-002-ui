// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const numberFieldStyles = {
  wrapper: 'w-full',

  label: 'block text-btc-control font-medium text-btc-text-primary mb-btc-1',

  requiredMark: 'text-btc-error ml-btc-1',

  field:
    'w-full appearance-none rounded-btc-md text-btc-text-primary placeholder:text-btc-text-muted transition-btc-colors duration-btc-base ease-btc-standard bg-btc-surface border border-btc-border-default hover:border-btc-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:border-btc-border-focus disabled:bg-btc-raised/50 disabled:opacity-60 disabled:cursor-not-allowed read-only:bg-btc-raised/40',

  // Tamaño: altura + padding horizontal + tipografía (glosario: xs–xl)
  size: {
    xs: 'h-btc-btn-xs px-btc-btn-px-xs text-btc-caption',
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-caption',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-control',
    xl: 'h-btc-btn-xl px-btc-btn-px-xl text-btc-body',
  },

  // Reserva espacio para los steppers cuando se muestran
  stepperPadding: 'pr-btc-12',

  invalid:
    'border-btc-error hover:border-btc-error focus-visible:ring-btc-error focus-visible:border-btc-error',

  steppers: 'absolute inset-y-0 right-btc-1 flex flex-col justify-center',

  stepperButton:
    'flex items-center justify-center rounded-btc-sm p-btc-1 text-btc-text-muted hover:text-btc-text-primary transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus disabled:cursor-not-allowed disabled:opacity-60',

  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',

  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
