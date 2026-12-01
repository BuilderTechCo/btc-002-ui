// ÚNICA responsabilidad: mapear props → strings de clases Tailwind btc-*
// Lookup tables as const, sin lógica ni condicionales.

export const paragraphStyles = {
  // Escala tipográfica del DS (incluye el interlineado en el token)
  size: {
    'body-l': 'text-btc-body-l',
    body: 'text-btc-body',
    control: 'text-btc-control',
    caption: 'text-btc-caption',
  },

  // Color de texto según `muted`
  color: {
    primary: 'text-btc-text-primary',
    secondary: 'text-btc-text-secondary',
  },

  // Alineación del contenido ("start" no añade clase)
  align: {
    start: '',
    center: 'text-center',
    end: 'text-right',
  },
} as const;
