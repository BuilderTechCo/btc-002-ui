---
title: 'Steps'
sidebar_label: 'Steps'
---

# Steps

Indicador de progreso para flujos multi-paso (wizard, onboarding, checkout) con estados completado, actual y pendiente.

## Cuándo usarlo

Procesos secuenciales guiados donde importa el estado del progreso: el usuario está en el paso N, los anteriores están completados y los futuros pendientes.

## Cuándo evitarlo

Para jerarquía de navegación histórica: usa `Breadcrumbs`, que comunica ubicación, no progreso. Para navegación entre páginas de una app: `NavLink` o `LinkButton`.

## Importación

```tsx
import { Steps } from '@buildertechco/ui';
```

**Archivo**: `src/components/steps/steps.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Definición de un paso del flujo */
export interface StepItem {
  /** Etiqueta del paso */
  label: string;

  /** Descripción opcional del paso */
  description?: string;
}

/** Orientación del indicador */
export type StepsOrientation = 'horizontal' | 'vertical';

/** Estado visual de un paso */
export type StepState = 'completed' | 'current' | 'pending';

export interface StepsProps extends HTMLAttributes<HTMLElement> {
  /** Definición de los pasos, en orden */
  steps: StepItem[];

  /** Índice del paso actual, 0-based (default: 0) */
  current?: number;

  /** Orientación del indicador (default: "horizontal") */
  orientation?: StepsOrientation;

  /** Si los pasos completados son navegables (botones) (default: false) */
  clickable?: boolean;

  /** Callback al hacer click en un paso completado; recibe el índice */
  onStepClick?: (index: number) => void;

  /** Etiqueta accesible del nav (default: "Pasos") */
  'aria-label'?: string;
}
```

- Estructura `nav aria-label="Pasos"` > `ol` > `li` por paso, con conector `aria-hidden` entre items (`h-px flex-1` en horizontal; `w-px flex-1` en vertical).
- Estados del indicador: completado (índice < `current`) fondo `bg-btc-brand` con check; actual fondo `bg-btc-action-primary` con anillo `ring-2 ring-btc-border-focus`; pendiente borde `border-btc-border-default`.
- `clickable` convierte los pasos completados en botones; el paso actual y los pendientes permanecen como texto.
- `onStepClick` recibe el índice del paso completado pulsado.

```tsx
<Steps
  steps={[
    { label: 'Carrito', description: 'Revisar productos' },
    { label: 'Envío', description: 'Dirección y método' },
    { label: 'Pago', description: 'Método de pago' },
  ]}
  current={1}
  clickable
  onStepClick={(index) => goToStep(index)}
/>
```

## Accesibilidad

- `nav` con `aria-label` (personalizable, "Pasos" por defecto) y lista ordenada `ol` que comunica la secuencia.
- El paso actual se anuncia con `aria-current="step"`; los completados muestran un check decorativo (`aria-hidden`), de modo que el estado no depende solo del color.
- Con `clickable`, cada paso completado es un `<button type="button">` con `aria-label="Ir al paso N: <etiqueta>"`; el foco visible usa los tokens `--btc-focus-ring-*`.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- La orientación horizontal distribuye los pasos en una línea; no colapsa sola en móvil: cambia a `orientation="vertical"` o acorta etiquetas/descripciones en anchos pequeños.
- Las descripciones pueden omitirse (`StepItem.description` opcional) para layouts compactos.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`. La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-steps` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
