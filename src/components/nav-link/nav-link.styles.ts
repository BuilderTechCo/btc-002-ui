// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

import { disabledLinkClasses } from '@/lib/disabled-link-classes';

export const navLinkStyles = {
  // `flex w-full`: el enlace ocupa el 100% del contenedor (p. ej. el nav del
  // Sidebar), no solo su contenido. Quien lo necesite contenido puede pasar
  // `className='w-auto'` (tailwind-merge resuelve el conflicto a su favor).
  // `no-underline`/`hover:no-underline`: pisa el `a:hover` global de
  // globals.css, que subraya todos los enlaces.
  base: 'flex w-full items-center gap-btc-2 font-medium no-underline rounded-btc-md transition-btc-colors duration-btc-fast hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-btc-app',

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
  disabled: disabledLinkClasses,

  // Texto truncado (min-w-0: que pueda encoger dentro del enlace al 100%
  // en vez de empujar al badge fuera del borde)
  label: 'min-w-0 truncate',

  // Badge de notificación: alto fijo h-btc-5 (20px) y ancho mínimo igual
  // (min-w-btc-5) ⇒ con 1 dígito es un círculo exacto; con 2+ dígitos el
  // ancho crece (pill) y `shrink-0` evita que el flex del enlace lo estruje.
  // Sin alto fijo, el alto lo manda el leading de caption (~1.5) y el badge
  // sale ovalado. `leading-none`: el número se centra por flex, no por caja.
  badge:
    'inline-flex h-btc-5 min-w-btc-5 shrink-0 items-center justify-center px-btc-1 text-btc-caption font-medium leading-none rounded-btc-full',

  // Tono del badge (glosario v1.0.0: brand/success/warning/danger/info)
  badgeTone: {
    brand: 'bg-btc-brand text-btc-text-on-brand',
    success: 'bg-btc-success-bg text-btc-success',
    warning: 'bg-btc-warning-bg text-btc-warning',
    danger: 'bg-btc-error-bg text-btc-error',
    info: 'bg-btc-info-bg text-btc-info',
  },
} as const;
