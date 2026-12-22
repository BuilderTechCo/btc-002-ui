---
title: 'BackButton'
sidebar_label: 'BackButton'
---

# BackButton

Volver a una vista anterior con semántica de navegación.

## Cuándo usarlo

Detalles, formularios multipaso y páginas de error.

## Cuándo evitarlo

Cuando no existe historial o destino: omítelo.

## Importación

```tsx
import { BackButton } from '@buildertechco/ui';
```

**Archivo**: `src/components/back-button/back-button.tsx`

```tsx
interface BackButtonProps {
  children?: React.ReactNode; // default: "Volver"
  icon?: string; // default: "chevronLeft"
  variant?: 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  useHistoryBack?: boolean; // default: true
  fallbackHref?: string;
  href?: string; // si existe, renderiza <a>
  disabled?: boolean;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  onFocus?: (e: FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  onBlur?: (e: FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  onKeyUp?: (e: KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}
```

- Con `href` renderiza un `<a>`; sin `href`, un `<button>`.
- Con `useHistoryBack` llama a `history.back()` y usa `fallbackHref` cuando no hay historial.
- Si `disabled` se combina con `href`, el enlace declara `aria-disabled`, sale del orden de Tab y no navega por teclado ni puntero.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-back-button` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
