---
title: 'Radio'
sidebar_label: 'Radio'
---

# Radio

Selección única entre opciones mutuamente excluyentes con grupo accesible, descripciones y estado inválido.

## Cuándo usarlo

Cuando todas las opciones deben verse a la vez y solo una puede elegirse (menos de 7 opciones recomendado).

## Cuándo evitarlo

Para muchas opciones usa `Select`; para selecciones independientes usa `Checkbox`.

## Importación

```tsx
import { Radio, RadioGroup } from '@buildertechco/ui';
```

**Archivo**: `src/components/radio/radio.tsx`

```tsx
type RadioGroupOrientation = 'vertical' | 'horizontal';

interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  helpText?: string;
  invalid?: boolean;
  errorMessage?: string;
  orientation?: RadioGroupOrientation; // default: "vertical"
  disabled?: boolean;
  name?: string;
  required?: boolean;
  className?: string;
  children?: ReactNode;
}

interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'name' | 'onChange'
> {
  value: string;
  label?: ReactNode;
  description?: string;
}
```

- `Radio.Group` (o `RadioGroup`) comparte `name` via contexto: se autogenera con `useId` si no se pasa `name`.
- Grupo controlado (`value`) o no controlado (`defaultValue`); `onValueChange` recibe el valor seleccionado (el valor, nunca el evento).
- `orientation` apila las opciones en vertical (por defecto) o las alinea en horizontal.
- `description` añade texto secundario a cada opción, asociado al input con `aria-describedby`.
- `invalid` (glosario v1.0.0; antes `error`) + `errorMessage` a nivel de grupo se anuncian con `role="alert"` y `aria-describedby` en el `radiogroup`.

```tsx
<Radio.Group
  label='Opción de envío'
  defaultValue='estandar'
  onValueChange={setEnvio}
>
  <Radio value='estandar' label='Estándar (3-5 días)' />
  <Radio value='express' label='Express (24h)' description='Coste adicional' />
</Radio.Group>
```

## Accesibilidad

- Contenedor con `role="radiogroup"`, `aria-labelledby` (label del grupo) y `aria-describedby` (ayuda/error).
- Inputs `type="radio"` nativos ocultos (`sr-only`) con el mismo `name`: exclusión mutua y navegación con flechas del navegador.
- Control visual decorativo (`aria-hidden`); el punto activo usa `bg-btc-action-primary`.
- Teclado: `Tab` entra al grupo, `ArrowUp`/`ArrowDown` (vertical) o `ArrowLeft`/`ArrowRight` (horizontal) navegan opciones, `Space` selecciona.
- `disabled` en el grupo deshabilita todas las opciones.

## Comportamiento responsive

- En `orientation="horizontal"` las opciones envuelven a la siguiente línea (`flex-wrap`) cuando no caben.
- El label completo es el área clicable de cada opción; el ancho lo controla el contenedor de la app.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-radio` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
