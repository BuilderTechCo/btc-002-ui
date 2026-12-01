// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const checkboxStyles = {
  wrapper: 'w-full',

  row: 'flex items-start gap-btc-3',

  state: ({ disabled }: { disabled?: boolean }) =>
    disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',

  input: 'sr-only peer',

  // Control visual único del sistema (sin size): 20px
  control:
    'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-btc-border-focus flex size-5 shrink-0 items-center justify-center rounded-btc-xs border transition-btc-colors duration-btc-base ease-btc-standard',

  controlChecked:
    'border-btc-action-primary bg-btc-action-primary text-btc-text-on-brand',

  controlUnchecked: 'border-btc-border-default bg-btc-surface',

  controlInvalid: 'border-btc-error',

  icon: 'size-3',

  label: 'text-btc-control text-btc-text-primary',

  description: 'ml-btc-8 mt-btc-1 text-btc-control text-btc-text-secondary',

  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',
} as const;
