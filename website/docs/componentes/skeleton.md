---
title: 'Skeleton'
sidebar_label: 'Skeleton'
---

# Skeleton

Placeholder de contenido durante la carga. Usa el vocabulario canónico del glosario v1.0.0: `kind` para el tipo estructural (antes `variant`).

## Cuándo usarlo

Tarjetas, tablas y bloques de texto con forma conocida.

## Cuándo evitarlo

Para dar feedback de una acción del usuario: usa `Button loading`.

## Importación

```tsx
import { Skeleton } from '@buildertechco/ui';
```

**Archivo**: `src/components/skeleton/skeleton.types.ts`

```tsx
type SkeletonKind = 'text' | 'circle' | 'rect' | 'card' | 'table-row';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  kind?: SkeletonKind; // default: "text"
  width?: string | number;
  height?: string | number;
  lines?: number; // default: 1 (solo kind="text")
  animated?: boolean; // default: true
}
```

### Equivalencias del glosario v1.0.0

| Antes     | Ahora  |
| --------- | ------ |
| `variant` | `kind` |

- El componente se renderiza sobre un `<div>` con `forwardRef`; acepta las props nativas del contenedor.
- `kind="circle"` usa 40 px de ancho por defecto si no se pasa `width`.
- `lines > 1` solo aplica con `kind="text"`: renderiza varias líneas con la última más corta.

```tsx
<Skeleton kind="text" lines={3} />
<Skeleton kind="circle" width={48} height={48} />
<Skeleton kind="table-row" />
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

Abre la story `components-skeleton` en [Storybook](/docs/demos-storybook) para inspeccionar tipos estructurales, estados, controles y resultados de accesibilidad.
