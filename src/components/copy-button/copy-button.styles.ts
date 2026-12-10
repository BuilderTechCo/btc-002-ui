// @buildertechco/ui - CopyButton Styles
// ÚNICA responsabilidad: mapear props/estado → clases Tailwind btc-*
// Lookup tables `as const`, sin condicionales en el tsx.

export const copyButtonStyles = {
  base: 'transition-btc-colors',

  state: (status: 'idle' | 'copied' | 'error') =>
    status === 'copied'
      ? 'bg-btc-success-bg text-btc-success border-btc-success/20'
      : status === 'error'
        ? 'bg-btc-error-bg text-btc-error border-btc-error/20'
        : '',
} as const;
