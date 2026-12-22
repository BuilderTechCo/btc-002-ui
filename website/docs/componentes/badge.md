---
title: 'Badge'
sidebar_label: 'Badge'
---

# Badge

Etiquetas cortas de estado, categoría o recuento.

## Cuándo usarlo

Estados de calificación, conteos y categorías compactas.

## Cuándo evitarlo

Como único indicador de información crítica: acompáñalo con texto accesible.

## Importación

```tsx
import { Badge } from '@buildertechco/ui';
```

**Archivo**: `src/components/badge/badge.types.ts`

```tsx
type BadgeTone =
  'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

type BadgeEmphasis = 'strong' | 'soft' | 'outline';

type BadgeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  tone?: BadgeTone; // default: "neutral"
  emphasis?: BadgeEmphasis; // default: "strong"
  size?: BadgeSize; // default: "md"
  icon?: string;
  iconCategory?: 'nav' | 'action' | 'status' | 'empty'; // default: "status"
  removable?: boolean; // default: false
  onRemove?: () => void;
  removeLabel?: string; // default: "Eliminar"
}
```

**Equivalencias del paquete 0.3.2** (`variant` → `tone` + `emphasis`):

| Antes     | Ahora                                            |
| --------- | ------------------------------------------------ |
| `default` | `tone="neutral"` + `emphasis="strong"` (default) |
| `success` | `tone="success"`                                 |
| `warning` | `tone="warning"`                                 |
| `error`   | `tone="danger"`                                  |
| `info`    | `tone="info"`                                    |
| `outline` | `emphasis="outline"`                             |

- `removable` renderiza un `<button type="button">` interno con `aria-label={removeLabel}` y target mínimo de 24×24 CSS px (WCAG 2.5.8 AA).
- El badge en sí es un `<span>`.
- Los tonos en `emphasis="soft"` usan los fondos suaves (`*-bg`); el antiguo `variant="success|warning|error|info"` equivalía a ese estilo.

```tsx
<Badge tone="success" emphasis="soft" icon="check" iconCategory="action">Activo</Badge>

<Badge tone="warning" emphasis="soft" icon="alertTriangle" iconCategory="status">Pendiente</Badge>

<Badge tone="neutral" emphasis="outline" removable onRemove={() => remove(tag)} removeLabel="Quitar etiqueta">
  {tag}
</Badge>
```

> **Nota**: `tone="brand"` en `emphasis="strong"` usa `bg-btc-action-primary` (`coral-600`) + `text-btc-text-on-brand` → **5.12:1** ✅ WCAG AA.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-badge` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
