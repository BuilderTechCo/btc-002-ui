---
title: 'Slider'
sidebar_label: 'Slider'
---

# Slider

Control de rango basado en el `input[type="range"]` nativo, con label y valor visible opcional.

## Cuándo usarlo

Selección numérica aproximada dentro de un rango (volumen, brillo, filtros de precio), donde el feedback visual importa más que la precisión.

## Cuándo evitarlo

Para valores exactos usa `NumberField`; también pueden combinarse para precisión numérica con selección visual.

## Importación

```tsx
import { Slider } from '@buildertechco/ui';
```

**Archivo**: `src/components/slider/slider.tsx`

```tsx
interface SliderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  min?: number; // default: 0
  max?: number; // default: 100
  step?: number; // default: 1
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  label?: string;
  showValue?: boolean; // default: false
  disabled?: boolean;
  id?: string;
  className?: string;
}
```

- Usa el `input[type="range"]` nativo como accesibilidad base: sin `role="slider"` extra.
- Controlado (`value`) o no controlado (`defaultValue`); `onValueChange` recibe el valor numérico (el valor, nunca el evento).
- `showValue` renderiza un `output` asociado al input via `htmlFor` junto al label.
- Si no hay `label`, acepta `aria-label` y la aplica al input nativo.
- Sin `size`: el navegador pinta track y thumb del `input` nativo.

```tsx
<Slider
  label='Presupuesto'
  min={0}
  max={5000}
  step={100}
  defaultValue={1000}
  showValue
  onValueChange={setPresupuesto}
/>
```

## Accesibilidad

- `input[type="range"]` nativo: `role="slider"`, `aria-valuemin/max/now` y navegación con flechas, `Home`, `End`, `PageUp`/`PageDown` las aporta el navegador.
- Label asociado con `htmlFor`/`id`; con `showValue`, el `output` se asocia también al input.
- El anillo de foco usa el token `focus-visible:ring-btc-border-focus` y el color de acento es `accent-btc-brand`.
- Con `disabled` recibe `opacity` reducida y `cursor-not-allowed`.

## Comportamiento responsive

- El input ocupa el ancho completo del contenedor (`w-full`); el layout del contenedor es responsabilidad de la app consumidora.
- El thumb y el track los pinta el navegador: en móvil conserva el área táctil nativa.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-slider` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
