// @buildertechco/ui - BackButton Styles
// ÚNICA responsabilidad: mapear props → clases Tailwind btc-*
// Lookup tables `as const`; el tamaño de icono viaja como dato.

import { disabledLinkClasses } from '@/lib/disabled-link-classes';

export const backButtonStyles = {
  base: 'inline-flex items-center gap-btc-2 font-medium rounded-btc-md transition-btc-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-app',

  emphasis: {
    quiet:
      'bg-btc-action-ghost-bg text-btc-action-ghost-text hover:bg-btc-action-ghost-hover-bg hover:text-btc-action-ghost-hover-text',
    outline:
      'bg-btc-action-primary-outline-bg border border-btc-action-primary-outline-border text-btc-action-primary-outline-text hover:bg-btc-action-primary-outline-hover-bg',
  },

  disabled: disabledLinkClasses,

  size: {
    sm: 'px-btc-2 py-btc-1 text-btc-caption',
    md: 'px-btc-3 py-btc-2 text-btc-control',
    lg: 'px-btc-4 py-btc-3 text-btc-body',
  },

  // Tamaño de icono por tamaño de botón (datos no-clase)
  iconSize: {
    sm: 'xs',
    md: 'sm',
    lg: 'md',
  },
} as const;
