// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const accordionStyles = {
  item: 'border-b border-btc-border-default',

  trigger:
    'flex w-full items-center justify-between gap-btc-2 py-btc-4 text-left text-btc-control font-medium text-btc-text-primary transition-btc-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  triggerIcon:
    'shrink-0 transition-btc-transform duration-btc-base ease-btc-standard',

  content: 'text-btc-body text-btc-text-secondary pb-btc-4',

  // Estado abierto del icono trigger: rota 180°
  state: (isOpen: boolean) => (isOpen ? 'rotate-180' : ''),
} as const;
