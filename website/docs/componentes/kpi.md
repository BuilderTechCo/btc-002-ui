---
title: 'Kpi'
sidebar_label: 'Kpi'
---

# Kpi

Tarjeta de indicador clave con etiqueta, valor, variación direccional y texto de ayuda.

## Cuándo usarlo

Para resúmenes numéricos en dashboards y cabeceras de sección: ingresos, obras activas, costes por m², pendientes de cobro.

## Cuándo evitarlo

Para listas largas de métricas o datos explorables (usa `Table`), o para métricas que requieren comparación temporal detallada (usa un gráfico).

## Importación

```tsx
import { Kpi } from '@buildertechco/ui';
```

**Archivo**: `src/components/kpi/kpi.types.ts`

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

/** Tamaño de la tarjeta */
export type KpiSize = 'sm' | 'md' | 'lg';

/**
 * Dirección favorable del cambio (glosario v1.0.0, widgets):
 * el tono del delta se deriva de `change` y `goodWhen`.
 */
export type KpiGoodWhen = 'up' | 'down';

/** Dirección del cambio derivada del texto de `change` */
export type KpiChangeDirection = 'up' | 'down' | 'flat';

export interface KpiProps extends HTMLAttributes<HTMLDivElement> {
  /** Etiqueta del indicador */
  label: string;

  /** Valor principal (texto o nodo) */
  value: ReactNode;

  /** Texto de variación (ej: "+12%"); vacío o ausente → delta neutro */
  change?: string;

  /** Dirección favorable del cambio (default: "up") */
  goodWhen?: KpiGoodWhen;

  /** Texto de ayuda adicional */
  hint?: string;

  /** Tamaño de la tarjeta (default: "md") */
  size?: KpiSize;
}
```

- Tarjeta con `bg-btc-surface border border-btc-border-default rounded-btc-md p-btc-4`.
- `label` se muestra en `text-btc-caption text-btc-text-secondary`.
- `value` se muestra en `font-semibold text-btc-text-primary`; el tamaño depende de `size`: `sm` → `text-btc-h3`, `md` → `text-btc-h2`, `lg` → `text-btc-h1`.
- `change` es el texto de la variación (ej: "+12%"); su tono **se deriva** de la dirección del texto y de `goodWhen` (glosario v1.0.0): sin cambio o vacío → `text-btc-text-secondary`; si la dirección del cambio coincide con `goodWhen` → `text-btc-success`; si no → `text-btc-error`. El icono de flecha sigue la dirección derivada (`chevronUp`/`chevronDown`/`moreHorizontal`).
- `hint` se muestra en `text-btc-caption text-btc-text-secondary`.
- La raíz usa `role="group"` con `aria-label={label}`.

```tsx
<Kpi
  label="Ingresos del mes"
  value="1.200,00 €"
  change="+12%"
  hint="Actualizado hace 5 minutos"
/>

<Kpi
  label="Coste por lead"
  value="18,40 €"
  change="+8%"
  goodWhen="down"
/>
```

## Accesibilidad

- La raíz es un `div` con `role="group"` y `aria-label` con la etiqueta del indicador: los lectores de pantalla anuncian el grupo antes de su contenido.
- El icono de la flecha es decorativo (`aria-hidden="true"`); la dirección solo se comunica por color y por el texto de `change`.
- No uses el color del delta como única vía de información: el texto de la variación siempre acompaña al icono, y `goodWhen` declara la semántica de la métrica.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- El valor escala con las tipografías `text-btc-h1`-`h3` basadas en `clamp()`, por lo que crece suavemente entre 360 y 1440 px.
- En rejillas de la app (`grid`, `flex`), la tarjeta se adapta al ancho de la celda; el ejemplo de la story usa `grid-cols-2`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-kpi` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
