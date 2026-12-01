// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const radioStyles = {
  wrapper: 'w-full',

  label: 'block text-btc-control font-medium text-btc-text-primary mb-btc-2',

  requiredMark: 'text-btc-error ml-btc-1',

  options: {
    vertical: 'flex flex-col gap-btc-3',
    horizontal: 'flex flex-row flex-wrap gap-btc-6',
  },

  itemRow: 'flex items-start gap-btc-3',

  state: ({ disabled }: { disabled?: boolean }) =>
    disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',

  input: 'sr-only peer',

  control:
    'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-btc-border-focus flex size-5 shrink-0 items-center justify-center rounded-btc-full border-2 bg-btc-surface transition-btc-colors duration-btc-base ease-btc-standard',

  controlChecked: 'border-btc-action-primary',

  controlUnchecked: 'border-btc-border-default',

  controlInvalid: 'border-btc-error',

  dot: 'size-2.5 rounded-btc-full bg-btc-action-primary',

  itemLabel: 'text-btc-control text-btc-text-primary',

  description: 'ml-btc-8 mt-btc-1 text-btc-control text-btc-text-secondary',

  errorMessage: 'mt-btc-1 text-btc-caption text-btc-error',

  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
