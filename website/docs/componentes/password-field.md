---
title: 'PasswordField'
sidebar_label: 'PasswordField'
---

# PasswordField

Campo de contraseña con botón para alternar visibilidad y guía estática de requisitos.

## Cuándo usarlo

Formularios de acceso y registro donde el usuario necesita verificar lo que escribe.

## Cuándo evitarlo

Para cualquier otro texto usa `TextField` (con `type="password"` cubre casos simples sin requisitos).

## Importación

```tsx
import { PasswordField } from '@buildertechco/ui';
```

**Archivo**: `src/components/password-field/password-field.tsx`

```tsx
type PasswordFieldSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface PasswordFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'size'
> {
  onValueChange?: (value: string) => void;
  label?: string;
  helpText?: string;
  invalid?: boolean;
  errorMessage?: string;
  size?: PasswordFieldSize; // default: "md"
  showToggle?: boolean; // default: true
  showRequirements?: boolean; // default: false
}
```

- El input alterna entre `type="password"` y `type="text"`; `autoComplete` y demás props pasan al input nativo.
- `onValueChange` entrega el valor del campo en cada cambio; recibe el valor, nunca el evento.
- `showToggle` (activado por defecto) muestra el botón con `aria-pressed` y `aria-label` "Mostrar contraseña"/"Ocultar contraseña" con los iconos `eye`/`eyeOff`.
- `showRequirements` muestra una lista informativa estática (`aria-label` "Requisitos de contraseña"); no valida nada: sin lógica de negocio en el paquete.
- `errorMessage` se anuncia con `role="alert"` y `aria-describedby`; `helpText` se usa cuando el campo no es inválido.
- Mismo wrapper y tamaños que `TextField` (`size` xs–xl).

```tsx
import { useState } from 'react';

function FormularioRegistro() {
  const [password, setPassword] = useState('');

  return (
    <PasswordField
      label='Nueva contraseña'
      autoComplete='new-password'
      showRequirements
      value={password}
      onValueChange={setPassword}
    />
  );
}
```

## Accesibilidad

- `aria-pressed` en el botón de visibilidad y nombre accesible que cambia según el estado; el icono es decorativo (`aria-hidden`).
- `aria-invalid` cuando es inválido y `aria-describedby` hacia el mensaje (error o ayuda).
- La lista de requisitos se anuncia con `aria-label` "Requisitos de contraseña" y es solo guía informativa.
- Teclado: `Tab` alcanza el input y el botón de visibilidad; `Enter`/`Space` activan el botón (nativo).

## Comportamiento responsive

- Mismo wrapper que `TextField`: ancho completo del contenedor y alturas `h-btc-btn-*` por `size` (xs–xl: 32/36/44/48/56 px).
- El botón de visibilidad se mantiene dentro del campo en 360 px (padding derecho reservado).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-password-field` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
