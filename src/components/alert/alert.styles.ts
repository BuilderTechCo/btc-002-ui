// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-* y datos de tono
// Lookup tables as const, sin lógica ni condicionales.

export const alertStyles = {
  base: 'flex w-full items-start gap-btc-3 rounded-btc-lg border p-btc-4',
  content: 'flex min-w-0 flex-1 flex-col gap-btc-1',
  title: 'text-btc-control font-semibold text-btc-text-primary',
  body: 'text-btc-control text-btc-text-secondary',
  icon: 'mt-btc-1 shrink-0',

  action:
    'mt-btc-1 w-fit self-start rounded-btc-sm text-btc-caption font-semibold text-btc-text-primary underline underline-offset-2 transition-btc-colors duration-btc-fast hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  dismiss:
    'inline-flex min-w-btc-6 min-h-btc-6 shrink-0 items-center justify-center rounded-btc-md p-btc-1 text-btc-text-muted hover:bg-btc-raised hover:text-btc-text-primary transition-btc-colors duration-btc-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-btc-border-focus',

  // Paleta por tone, coherente con Toast (toast.tsx). Incluye el icono de la
  // categoría "status" y el rol ARIA (`alert` para warning/danger, `status` para el resto).
  tone: {
    neutral: {
      bg: 'bg-btc-surface',
      border: 'border-btc-border-default',
      icon: 'info',
      iconColor: 'text-btc-info',
      role: 'status',
    },
    info: {
      bg: 'bg-btc-info-bg',
      border: 'border-btc-info/20',
      icon: 'info',
      iconColor: 'text-btc-info',
      role: 'status',
    },
    success: {
      bg: 'bg-btc-success-bg',
      border: 'border-btc-success/20',
      icon: 'checkCircle',
      iconColor: 'text-btc-success',
      role: 'status',
    },
    warning: {
      bg: 'bg-btc-warning-bg',
      border: 'border-btc-warning/20',
      icon: 'alertTriangle',
      iconColor: 'text-btc-warning',
      role: 'alert',
    },
    danger: {
      bg: 'bg-btc-error-bg',
      border: 'border-btc-error/20',
      icon: 'alertCircle',
      iconColor: 'text-btc-error',
      role: 'alert',
    },
  },
} as const;
