// @buildertechco/ui - DropdownMenu Styles
// ÚNICA responsabilidad: mapear props/sub-componentes → clases Tailwind btc-*
// Lookup tables `as const`; los roles ARIA son datos, no condicionales.

export const dropdownMenuStyles = {
  trigger: 'inline-flex items-center gap-btc-2',

  content:
    'fixed z-btc-popover bg-btc-surface border border-btc-border-default rounded-btc-md shadow-btc-2 p-btc-1 min-w-[160px] max-h-[300px] overflow-y-auto animate-zoom-in outline-none',
  contentLayout: 'flex flex-col',

  item: {
    base: 'flex items-center justify-between gap-btc-2 w-full px-btc-3 py-btc-2 text-btc-control rounded-btc-sm text-btc-text-primary hover:bg-btc-raised focus:bg-btc-raised focus:outline-none focus:ring-2 focus:ring-btc-brand focus:ring-offset-2 focus:ring-offset-btc-surface disabled:opacity-50 disabled:cursor-not-allowed',
    inset: 'pl-btc-8',
    iconInset: 'ml-btc-4',
    label: 'flex-1 text-left',
    shortcut: 'text-btc-caption text-btc-text-muted font-btc-mono',
  },

  checkboxItem: {
    base: 'flex items-center gap-btc-2 w-full px-btc-3 py-btc-2 text-btc-control rounded-btc-sm text-btc-text-primary hover:bg-btc-raised focus:bg-btc-raised focus:outline-none focus:ring-2 focus:ring-btc-brand focus:ring-offset-2 focus:ring-offset-btc-surface disabled:opacity-50 disabled:cursor-not-allowed',
    indicator:
      'flex size-4 items-center justify-center rounded-btc-sm border bg-btc-surface text-btc-brand',
    indicatorState: (checked: boolean) =>
      checked ? 'border-btc-brand' : 'border-btc-border-default',
  },

  radioItem: {
    base: 'flex items-center gap-btc-2 w-full px-btc-3 py-btc-2 text-btc-control rounded-btc-sm text-btc-text-primary hover:bg-btc-raised focus:bg-btc-raised focus:outline-none focus:ring-2 focus:ring-btc-brand focus:ring-offset-2 focus:ring-offset-btc-surface disabled:opacity-50 disabled:cursor-not-allowed',
    indicator:
      'flex size-4 items-center justify-center rounded-btc-full border bg-btc-surface text-btc-brand',
    indicatorState: (checked: boolean) =>
      checked ? 'border-btc-brand' : 'border-btc-border-default',
    dot: 'size-1.5 rounded-btc-full bg-current',
  },

  separator: 'my-btc-1 border-t border-btc-border-subtle',

  label: {
    base: 'px-btc-3 py-btc-1 text-btc-caption font-medium text-btc-text-muted uppercase tracking-wider',
    inset: 'pl-btc-8',
  },

  roles: {
    menu: 'menu',
    item: 'menuitem',
    checkboxItem: 'menuitemcheckbox',
    radioItem: 'menuitemradio',
  },
} as const;
