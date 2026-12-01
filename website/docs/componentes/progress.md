---
title: 'Progress'
sidebar_label: 'Progress'
---

# Progress

Barra de progreso determinada o indeterminada con variantes de color.

## Cuándo usarlo

Para comunicar el avance de una operación con duración conocida (subidas, formularios multi-paso) o el estado de carga cuando la duración es desconocida (modo indeterminado).

## Cuándo evitarlo

Para avisos puntuales o errores que requieren acción: usa `Toast` o `Alert`.

## Importación

```tsx
import { Progress } from '@buildertechco/ui';
```

**Archivo**: `src/components/progress/progress.types.ts`

```tsx
type ProgressTone = 'brand' | 'success' | 'warning' | 'danger' | 'info';

type ProgressSize = 'sm' | 'md' | 'lg';

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value?: number; // undefined = indeterminado
  max?: number; // default: 100
  label?: string;
  showValue?: boolean; // default: false
  size?: ProgressSize; // default: "md"
  tone?: ProgressTone; // default: "brand"
}
```

- Sin `value`, la barra es indeterminada: relleno al 40 % con `animate-pulse` y `aria-busy="true"`.
- Con `value`, el valor se acota al rango `[0, max]` para el relleno y para `aria-valuenow`.
- El ancho del relleno se calcula como porcentaje de `max` (estilo inline, no clase).
- `showValue` muestra el porcentaje redondeado junto a la barra; solo aplica en modo determinado.

### Migración de vocabulario

- `variant="primary"` → `tone="brand"`; `variant="error"` → `tone="danger"`. Los demás valores se renombran 1:1 (`success`, `warning`, `info`).

```tsx
<Progress label="Subida de archivos" value={75} showValue />
<Progress label="Sincronización" value={100} tone="success" showValue />
<Progress label="Consultando red" tone="info" />
```

## Accesibilidad

- El wrapper tiene `role="progressbar"` con `aria-valuemin="0"`, `aria-valuemax={max}` y `aria-valuenow` solo cuando el valor es determinado.
- En modo indeterminado se añade `aria-busy="true"` y se omite `aria-valuenow`.
- Pasa `label` para exponer un nombre accesible (`aria-label`); también acepta `aria-labelledby` vía props.
- El color no es el único medio de comunicación del estado del relleno; `showValue` añade el porcentaje textual.
- El panel de axe de la story permite comprobar contraste y roles.

## Comportamiento responsive

- El track ocupa el ancho disponible (`w-full`); el tamaño solo cambia la altura (`sm: h-1`, `md: h-2`, `lg: h-3`) mediante tokens.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-progress` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
