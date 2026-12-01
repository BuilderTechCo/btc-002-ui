---
title: 'NumberField'
sidebar_label: 'NumberField'
---

# NumberField

Campo numérico accesible con parseo de valor y steppers opcionales que respetan `min`, `max` y `step`.

## Cuándo usarlo

Entrada de valores numéricos precisos (cantidades, precios, edades) con validación de rango en el navegador.

## Cuándo evitarlo

Para selección visual aproximada de un rango usa `Slider`; para texto libre usa `TextField`.

## Importación

```tsx
import { NumberField } from '@buildertechco/ui';
```

**Archivo**: `src/components/number-field/number-field.tsx`

```tsx
type NumberFieldSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface NumberFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'size'
> {
  label?: string;
  helpText?: string;
  invalid?: boolean;
  errorMessage?: string;
  size?: NumberFieldSize; // default: "md"
  min?: number;
  max?: number;
  step?: number; // default: 1
  showSteppers?: boolean; // default: false
  onValueChange?: (value: number | undefined) => void;
}
```

- Input nativo `type="number"` con `inputMode="decimal"`: el navegador valida rango y paso.
- `onValueChange` entrega el valor parseado como `number`; vacío o inválido entrega `undefined`. Recibe el valor, nunca el evento.
- `showSteppers` añade botones con `aria-label` "Aumentar valor" y "Reducir valor"; respetan `min`, `max` y `step` y quedan deshabilitados con `disabled`/`readOnly`.
- `errorMessage` se anuncia con `role="alert"` y `aria-describedby`; `helpText` se usa cuando el campo no es inválido.
- El resto de props (`value`, `defaultValue`, `min`, `max`, `step`, `name`, etc.) pasan al input nativo.

```tsx
<NumberField
  label='Cantidad'
  min={1}
  max={10}
  step={1}
  showSteppers
  value={cantidad}
  onValueChange={(value) => setCantidad(value ?? 0)}
/>
```

## Accesibilidad

- Input nativo: etiquetable, spinners de teclado (`ArrowUp`/`ArrowDown`) y validación de rango del navegador.
- `aria-invalid` cuando es inválido y `aria-describedby` hacia el mensaje (error o ayuda).
- Los steppers son botones reales con nombre accesible; no dependen del spinner nativo.
- El foco visible usa el anillo `focus-visible:ring-btc-border-focus`.

## Comportamiento responsive

- Mismo wrapper que `TextField`: ancho completo del contenedor y alturas `h-btc-btn-*` por `size` (xs–xl: 32/36/44/48/56 px).
- Los steppers se mantienen dentro del campo en 360 px; el layout del contenedor es responsabilidad de la app consumidora.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-number-field` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
