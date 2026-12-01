---
title: 'Switch'
sidebar_label: 'Switch'
---

# Switch

Interruptor accesible con `role="switch"` para activar o desactivar una preferencia de forma inmediata.

## Cuándo usarlo

Ajustes que se aplican al instante (modo oscuro, notificaciones) con un estado binario claro.

## Cuándo evitarlo

Si la opción forma parte de un formulario que se envía después, usa `Checkbox`; para selección única entre opciones usa `Radio`.

## Importación

```tsx
import { Switch } from '@buildertechco/ui';
```

**Archivo**: `src/components/switch/switch.tsx`

```tsx
type SwitchSize = 'sm' | 'md' | 'lg';

interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  hideLabel?: boolean;
  size?: SwitchSize; // default: "md"
  id?: string;
  className?: string;
}
```

- Controlado (`checked`) o no controlado (`defaultChecked`).
- `onCheckedChange` recibe el estado booleano resultante (el valor, nunca el evento).
- `hideLabel` oculta el label visualmente (`sr-only`) pero lo mantiene como nombre accesible del switch.
- `size` documenta el subconjunto aplicable del sistema: sm–md–lg (los tamaños xs/xl no aplican a interruptores).
- El thumb se desplaza con `transition-btc-transform duration-btc-fast ease-btc-standard`.

```tsx
<Switch
  label='Modo oscuro'
  checked={activo}
  onCheckedChange={(checked) => setActivo(checked)}
/>
```

## Accesibilidad

- Botón nativo con `role="switch"` y `aria-checked`; el track y el thumb son decorativos (`aria-hidden`).
- Teclado: `Space` y `Enter` activan el switch (manejados en `keydown` con `preventDefault` para evitar doble activación).
- El anillo de foco usa el token `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- Con `disabled` recibe `opacity` reducida y `cursor-not-allowed`.

## Comportamiento responsive

- Tamaños de track 40, 48 y 56 px de ancho según `size`; apto para touch targets en móvil.
- El ancho total depende del label; el layout del contenedor es responsabilidad de la app consumidora.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-switch` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
