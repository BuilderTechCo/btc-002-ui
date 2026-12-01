---
title: 'EmptyState'
sidebar_label: 'EmptyState'
---

# EmptyState

Comunicar que no hay datos y ofrecer una acción de recuperación. Estructura canónica de 6 archivos (types, styles, componente, barrel, tests y stories); la ilustración se conserva tal cual.

## Cuándo usarlo

Tablas, listas y secciones sin resultados.

## Cuándo evitarlo

Durante carga inicial: usa `LoadingState`; en errores: `ErrorState`.

## Importación

```tsx
import { EmptyState } from '@buildertechco/ui';
```

**Archivo**: `src/components/empty-state/empty-state.types.ts`

```tsx
type EmptyStateIllustration =
  | 'default'
  | 'folder'
  | 'inbox'
  | 'users'
  | 'package'
  | 'target'
  | 'building'
  | 'building2';

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  illustration?: EmptyStateIllustration; // default: "default"
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'outline' | 'ghost';
    icon?: string;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  size?: 'sm' | 'md' | 'lg'; // default: "md"
  centered?: boolean; // default: true
}
```

- El componente se renderiza sobre un `<div>` con `forwardRef`; acepta las props nativas del contenedor.
- `action.variant` se traduce internamente al vocabulario del glosario del `Button` (`primary` → `tone=brand` + `emphasis=strong`; `outline` → `emphasis=outline`; `ghost` → `emphasis=quiet`).
- `action.icon` se aplica como `iconStart` del botón.

```tsx
<EmptyState
  title='No hay proyectos'
  description='Crea tu primer proyecto para empezar.'
  illustration='folder'
  action={{ label: 'Nuevo proyecto', onClick: create, icon: 'plus' }}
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

Abre la story `components-emptystate` en [Storybook](/docs/demos-storybook) para inspeccionar ilustraciones, tamaños, controles y resultados de accesibilidad.
