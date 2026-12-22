// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const fileUploadStyles = {
  wrapper: 'w-full',

  label: 'mb-btc-1 text-btc-control font-medium text-btc-text-primary',

  dropzone:
    'flex flex-col items-center gap-btc-3 rounded-btc-lg border-2 border-dashed p-btc-8 text-center transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  state: ({
    dragging,
    hasError,
    disabled,
  }: {
    dragging?: boolean;
    hasError?: boolean;
    disabled?: boolean;
  }) => {
    if (dragging)
      return 'border-btc-action-primary bg-btc-action-primary-outline-bg cursor-pointer';
    if (disabled)
      return 'border-btc-border-default bg-btc-surface cursor-not-allowed opacity-60 pointer-events-none';
    if (hasError) return 'border-btc-error bg-btc-surface cursor-pointer';
    return 'border-btc-border-default bg-btc-surface hover:border-btc-border-strong hover:bg-btc-raised cursor-pointer';
  },

  hint: 'text-btc-control text-btc-text-secondary',

  browseButton:
    'rounded-btc-md border border-btc-border-default bg-btc-surface px-btc-btn-px-md text-btc-control text-btc-text-primary hover:bg-btc-raised transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus disabled:cursor-not-allowed disabled:opacity-60',

  list: 'mt-btc-3 flex flex-col gap-btc-2',

  listItem:
    'flex items-center gap-btc-3 rounded-btc-md border border-btc-border-default bg-btc-raised px-btc-3 py-btc-2',

  fileName: 'min-w-0 flex-1 truncate text-btc-control text-btc-text-primary',

  fileSize: 'text-btc-caption text-btc-text-secondary',

  removeButton:
    'inline-flex min-w-btc-6 min-h-btc-6 shrink-0 items-center justify-center rounded-btc-sm p-btc-1 text-btc-text-muted hover:text-btc-error transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  message: 'mt-btc-1 text-btc-error text-btc-control',

  helpText: 'mt-btc-1 text-btc-caption text-btc-text-muted',
} as const;
