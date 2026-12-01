---
title: 'TextField'
sidebar_label: 'TextField'
---

# TextField

Campo de texto controlado o no controlado con soporte de iconos, validación y limpieza. Usa el vocabulario canónico del glosario v1.0.0: `appearance` para la superficie del campo, `invalid` para la validación y `iconStart`/`iconEnd` para los iconos.

## Cuándo usarlo

Formularios de búsqueda, nombres, correos y datos libres.

## Cuándo evitarlo

Para selección cerrada de opciones: usa `Select`.

## Importación

```tsx
import { TextField } from '@buildertechco/ui';
```

**Archivo**: `src/components/textfield/textfield.types.ts`

```tsx
type TextFieldAppearance = 'default' | 'filled' | 'outline';
type TextFieldSize = 'sm' | 'md' | 'lg';

interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'onChange'
> {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, e: ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  appearance?: TextFieldAppearance; // default: "default"
  size?: TextFieldSize; // default: "md"
  invalid?: boolean;
  errorMessage?: string;
  helpText?: string;
  iconStart?: string;
  iconStartCategory?: 'nav' | 'action' | 'status' | 'empty';
  iconEnd?: string;
  iconEndCategory?: 'nav' | 'action' | 'status' | 'empty';
  clearable?: boolean;
  showPasswordToggle?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
}
```

### Equivalencias del glosario v1.0.0

| Antes       | Ahora        |
| ----------- | ------------ |
| `variant`   | `appearance` |
| `error`     | `invalid`    |
| `leftIcon`  | `iconStart`  |
| `rightIcon` | `iconEnd`    |

- `onChange` recibe el valor como primer argumento, no el evento.
- `clearable` muestra un botón para vaciar el valor.
- `showPasswordToggle` solo aplica con `type="password"`.
- `errorMessage` se anuncia con `role="alert"` y se asocia con `aria-describedby`; `helpText` se usa cuando el campo no es inválido.
- `invalid` aplica `aria-invalid="true"` y las clases de borde de error.
- `label` se asocia al input con `htmlFor`/`id`.

```tsx
<TextField
  label='Correo'
  type='email'
  placeholder='tu@empresa.com'
  helpText='Usaremos este correo para notificaciones.'
  iconStart='mail'
  iconStartCategory='action'
  clearable
  value={email}
  onChange={setEmail}
/>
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

Abre la story `components-textfield` en [Storybook](/docs/demos-storybook) para inspeccionar apariencias, estados, controles y resultados de accesibilidad.
