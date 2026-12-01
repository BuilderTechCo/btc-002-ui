---
title: 'Checkbox'
sidebar_label: 'Checkbox'
---

# Checkbox

Casilla de verificación accesible con control visual propio, descripción, estado inválido y estado indeterminado.

## Cuándo usarlo

Selección múltiple independiente (aceptar términos, filtros, seleccionar todo en tablas).

## Cuándo evitarlo

Para selección única dentro de un conjunto excluyente usa `Radio`; para encender/apagar una preferencia inmediata usa `Switch`.

## Importación

```tsx
import { Checkbox } from '@buildertechco/ui';
```

**Archivo**: `src/components/checkbox/checkbox.tsx`

```tsx
interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  label?: ReactNode;
  description?: string;
  invalid?: boolean;
  errorMessage?: string;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
```

- Controlado (`checked`) o no controlado (`defaultChecked`).
- `onCheckedChange` recibe el estado booleano resultante (el valor, nunca el evento); el evento nativo sigue disponible con `onChange`.
- `indeterminate` asigna `el.indeterminate` sobre el input nativo y pinta el guion central (precede al check).
- `invalid` (glosario v1.0.0; antes `error`) pinta el borde en rojo y `errorMessage` se anuncia con `role="alert"` y `aria-describedby`.
- `description` muestra texto secundario con `text-btc-control text-btc-text-secondary`.
- Sin `size`: el checkbox usa un único tamaño del sistema (control de 20 px, icono de 12 px).

```tsx
<Checkbox
  label='Aceptar términos'
  description='He leído y acepto las condiciones'
  onCheckedChange={(checked) => setAceptado(checked)}
/>
```

## Accesibilidad

- `input[type="checkbox"]` nativo (oculto con `sr-only`): estado, teclado y lectores de pantalla nativos.
- Label asociado con `htmlFor`/`id`; el control visual es decorativo (`aria-hidden`).
- El anillo de foco se aplica al control visual via `peer-focus-visible` con el token `--btc-focus-ring-*`.
- En estado inválido: `aria-invalid="true"` y `aria-describedby` hacia el mensaje con `role="alert"`.
- Teclado: `Space` alterna el estado (comportamiento nativo).

## Comportamiento responsive

- Área clicable completa (label envolvente); el control visual es único del sistema (20 px) y no depende de `size`.
- El layout es en línea y no requiere ajustes responsive; el ancho lo controla el contenedor de la app.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-checkbox` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
