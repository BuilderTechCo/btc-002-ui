// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const navLinkStyles = {
  base: 'inline-flex items-center gap-btc-2 font-medium rounded-btc-md transition-btc-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-app',

  // Tamaño del padding
  padding: {
    sm: 'px-btc-2 py-btc-1',
    md: 'px-btc-3 py-btc-2',
    lg: 'px-btc-4 py-btc-3',
  },

  // Alineación del contenido (start es el flujo por defecto del flex)
  align: {
    start: '',
    center: 'justify-center',
    end: 'justify-end',
  },

  // Estado activo / inactivo
  active: 'bg-btc-brand/10 text-btc-error',
  inactive:
    'text-btc-text-secondary hover:bg-btc-raised hover:text-btc-text-primary',

  // Estado deshabilitado
  disabled: 'pointer-events-none opacity-50 cursor-not-allowed',

  // Texto truncado
  label: 'truncate',

  // Badge de notificación
  badge:
    'inline-flex items-center justify-center px-btc-1 py-btc-0 text-btc-caption font-medium rounded-btc-full',

  // Tono del badge (glosario v1.0.0: brand/success/warning/danger/info)
  badgeTone: {
    brand: 'bg-btc-brand text-btc-text-on-brand',
    success: 'bg-btc-success-bg text-btc-success',
    warning: 'bg-btc-warning-bg text-btc-warning',
    danger: 'bg-btc-error-bg text-btc-error',
    info: 'bg-btc-info-bg text-btc-info',
  },
} as const;
