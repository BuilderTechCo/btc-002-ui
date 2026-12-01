// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const cardStyles = {
  base: 'rounded-btc-lg',

  // raised × bordered: la matriz completa es lookup puro
  surface: {
    plain: {
      plain: 'bg-btc-surface border border-btc-border-default',
      bordered: 'bg-transparent border border-btc-border-strong',
    },
    raised: {
      plain: 'bg-btc-surface border-none shadow-btc-2',
      bordered: 'bg-btc-surface border border-btc-border-default shadow-btc-2',
    },
  },

  padding: {
    none: '',
    sm: 'p-btc-3',
    md: 'p-btc-4',
    lg: 'p-btc-6',
  },

  /**
   * Cuando el Card ya aporta padding, Header/Footer lo cancelan con márgenes
   * negativos para que sus divisores lleguen a los bordes del contenedor.
   */
  sectionBleed: {
    none: {
      header: 'px-btc-4 pt-btc-4 pb-btc-3',
      footer: 'px-btc-4 pt-btc-3 pb-btc-4',
    },
    sm: {
      header: '-mx-btc-3 -mt-btc-3 px-btc-3 pt-btc-3 pb-btc-2',
      footer: '-mx-btc-3 -mb-btc-3 px-btc-3 pt-btc-2 pb-btc-3',
    },
    md: {
      header: '-mx-btc-4 -mt-btc-4 px-btc-4 pt-btc-4 pb-btc-3',
      footer: '-mx-btc-4 -mb-btc-4 px-btc-4 pt-btc-3 pb-btc-4',
    },
    lg: {
      header: '-mx-btc-6 -mt-btc-6 px-btc-6 pt-btc-6 pb-btc-4',
      footer: '-mx-btc-6 -mb-btc-6 px-btc-6 pt-btc-4 pb-btc-6',
    },
  },

  header:
    'flex flex-col items-start gap-btc-1 border-b border-btc-border-subtle',
  headerRow: 'flex w-full items-center justify-between gap-btc-2',
  headerColumn: 'flex flex-col items-start gap-btc-1 flex-1 min-w-0',
  headerClose:
    'flex h-btc-8 w-btc-8 items-center justify-center rounded-btc-md text-btc-text-muted hover:text-btc-text-primary hover:bg-btc-raised transition-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',
  title: 'text-btc-h3 font-semibold text-btc-text-primary',
  description: 'text-btc-caption text-btc-text-primary',
  content: 'flex flex-col gap-btc-3 min-w-0 py-btc-3',
  footer:
    'flex items-center justify-end gap-btc-2 mt-btc-4 border-t border-btc-border-subtle',
  actions: 'flex items-center justify-end gap-btc-2',
} as const;
