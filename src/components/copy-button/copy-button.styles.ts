// @buildertechco/ui - CopyButton Styles
// ÚNICA responsabilidad: mapear props/estado → clases Tailwind btc-*
// Lookup tables `as const`, sin condicionales en el tsx.

export const copyButtonStyles = {
  base: 'transition-btc-colors',

  state: (copied: boolean) =>
    copied ? 'bg-btc-success-bg text-btc-success border-btc-success/20' : '',
} as const;
