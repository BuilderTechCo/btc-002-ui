---
title: 'LoadingState'
sidebar_label: 'LoadingState'
---

# LoadingState

Señalar progreso o carga con texto opcional.

## Cuándo usarlo

Carga de tablas, widgets y secciones completas.

## Cuándo evitarlo

Para una acción puntual: usa el prop `loading` de `Button`.

## Importación

```tsx
import { LoadingState } from '@buildertechco/ui';
```

**Archivo**: `src/components/loading-state/loading-state.tsx`

```tsx
type LoadingStateVariant = 'spinner' | 'skeleton' | 'inline' | 'full';

interface LoadingStateProps extends HTMLAttributes<HTMLDivElement> {
  variant?: LoadingStateVariant; // default: "spinner"
  label?: string; // default: "Cargando…"
  /** @deprecated Usa `label`. */
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  skeletonLines?: number;
  skeletonWidth?: string | string[];
  fullScreen?: boolean;
}
```

- `spinner` / `full` usan el `Spinner` único del DS; `inline` usa `Icon name='loader'` con `animate-spin`.
- `skeleton` reutiliza `Skeleton` (con `bg-btc-border-strong` para contraste).
- `label` es el texto accesible; `text` está deprecado.
- Las variantes de carga exponen `role="status"` y muestran el texto accesible con `sr-only` cuando no hay texto visible.
- `inline` usa `text-btc-text-primary` para el texto (contraste AA).

```tsx
<LoadingState variant="skeleton" skeletonLines={4} label="Cargando usuarios" />
<LoadingState variant="full" fullScreen label="Cargando aplicación" />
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

Abre la story `components-loading-state` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `kind` (`spinner|skeleton|inline|full`) sustituye a `variant`.
