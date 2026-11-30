---
title: 'Separator'
sidebar_label: 'Separator'
---

# Separator

Separador visual y semántico entre bloques de contenido.

## Cuándo usarlo

Menús, tarjetas y grupos de acciones.

## Cuándo evitarlo

Para simular un borde de contenedor: usa utilidades `btc-*`.

## Importación

```tsx
import { Separator } from '@buildertechco/ui';
```

**Archivo**: `src/components/separator/separator.types.ts`

```tsx
type SeparatorOrientation = 'horizontal' | 'vertical';
type SeparatorStroke = 'solid' | 'dashed' | 'dotted';
type SeparatorSize = 'sm' | 'md';

interface SeparatorProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: SeparatorOrientation; // default: "horizontal"
  stroke?: SeparatorStroke; // default: "solid"
  size?: SeparatorSize; // default: "sm" — "md" equivale al antiguo `thick`
  decorative?: boolean; // default: true
  label?: string;
}
```

**Equivalencias del paquete 0.3.2** (`variant` de línea → `stroke`; `thick` → `size`):

| Antes     | Ahora                      |
| --------- | -------------------------- |
| `default` | `stroke="solid"` (default) |
| `dashed`  | `stroke="dashed"`          |
| `dotted`  | `stroke="dotted"`          |
| `thick`   | `size="md"`                |

- `decorative` usa `role="none"`; si es `false`, `role="separator"`.
- Con `label` y `decorative={false}` renderiza un separador con texto centrado (`text-btc-caption`, `text-btc-text-secondary`, 6.85:1 sobre `bg-app` — ratios vigentes en `paleta-visual.md` §3).
- Vertical usa `<hr>` con `aria-orientation="vertical"`.

```tsx
<Separator stroke="dashed" />

<Separator size="md" />

<Separator label="Perfil" decorative={false} />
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

Abre la story `components-separator` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
