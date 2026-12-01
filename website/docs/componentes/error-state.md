---
title: 'ErrorState'
sidebar_label: 'ErrorState'
---

# ErrorState

Mostrar un error recuperable dentro de una sección.

## Cuándo usarlo

Fallo de carga de un bloque o widget con acción de reintento.

## Cuándo evitarlo

Para páginas completas: usa `ErrorPage`.

## Importación

```tsx
import { ErrorState } from '@buildertechco/ui';
```

**Archivo**: `src/components/error-state/error-state.tsx`

```tsx
interface ErrorStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  onDismiss?: () => void;
  details?: string;
  variant?: 'default' | 'inline' | 'toast';
  size?: 'sm' | 'md' | 'lg';
}
```

```tsx
<ErrorState
  title='No se pudieron cargar los datos'
  message='Revisa tu conexión e inténtalo de nuevo.'
  details={error.message}
  onRetry={refetch}
/>
```

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-error-state` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `kind` (`default|inline|toast`) · `tone` (`neutral|danger|warning|info`). El alias `variant` queda deprecado.
