// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const sidebarStyles = {
  // Superficie del aside: borde derecho, fondo y scroll propio
  base: 'flex h-full flex-col gap-btc-4 overflow-y-auto border-r border-btc-border-default bg-btc-surface p-btc-4 transition-btc-colors duration-btc-base ease-btc-standard',

  // Nav interior que contiene los enlaces
  nav: 'flex flex-1 flex-col gap-btc-4',

  // Ancho tokenizado según el estado colapsado
  width: {
    expanded: 'w-btc-sidebar',
    collapsed: 'w-btc-sidebar-collapsed',
  },
} as const;
