// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-* y datos de estado
// Lookup tables as const, sin lógica ni condicionales.

export const statusNetworkStyles = {
  base: 'inline-flex items-center gap-btc-2',
  dot: 'h-2 w-2 shrink-0 rounded-btc-full',
  column: 'flex min-w-0 flex-col',
  title: 'font-medium text-btc-control text-btc-text-primary',
  message: 'text-btc-caption text-btc-text-secondary',

  // Color del punto y título por defecto por estado (coherente con la paleta de Toast)
  status: {
    operational: {
      dot: 'bg-btc-success',
      defaultTitle: 'Operacional',
    },
    degraded: {
      dot: 'bg-btc-warning',
      defaultTitle: 'Rendimiento degradado',
    },
    outage: {
      dot: 'bg-btc-error',
      defaultTitle: 'Interrupción',
    },
    maintenance: {
      dot: 'bg-btc-info',
      defaultTitle: 'Mantenimiento',
    },
  },

  // Tipografía del título por tamaño
  size: {
    sm: 'text-btc-caption',
    md: 'text-btc-control',
  },
} as const;
