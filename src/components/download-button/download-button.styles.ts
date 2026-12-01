// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const downloadButtonStyles = {
  base: 'inline-flex items-center justify-center font-medium rounded-btc-md transition-btc-colors duration-btc-base ease-btc-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-app',

  // Peso visual; el tone es siempre "brand" (acción de descarga de marca)
  emphasis: {
    strong:
      'bg-btc-action-primary text-btc-text-on-brand hover:bg-btc-action-hover active:bg-btc-action-pressed',
    outline:
      'bg-btc-action-primary-outline-bg border border-btc-action-primary-outline-border text-btc-action-primary-outline-text hover:bg-btc-action-primary-outline-hover-bg',
    quiet:
      'bg-btc-action-ghost-bg text-btc-action-ghost-text hover:bg-btc-action-ghost-hover-bg hover:text-btc-action-ghost-hover-text',
  },

  size: {
    sm: 'h-btc-btn-sm px-btc-btn-px-sm text-btc-control gap-btc-1',
    md: 'h-btc-btn-md px-btc-btn-px-md text-btc-control gap-btc-2',
    lg: 'h-btc-btn-lg px-btc-btn-px-lg text-btc-body gap-btc-2',
  },

  // Tamaño del icono por tamaño del botón
  iconSize: {
    sm: 'xs',
    md: 'sm',
    lg: 'md',
  },
} as const;
