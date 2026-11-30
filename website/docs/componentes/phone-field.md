---
title: 'PhoneField'
sidebar_label: 'PhoneField'
---

# PhoneField

Campo de teléfono con input nativo `type="tel"` y prefijo de país visual opcional.

## Cuándo usarlo

Recogida de números de teléfono con teclado telefónico en móvil y autocompletado del navegador.

## Cuándo evitarlo

Si necesitas selector de país, formateo automático o validación E.164, este componente no lo incluye: componlo en la app con un `Select` o una librería especializada.

## Importación

```tsx
import { PhoneField } from '@buildertechco/ui';
```

**Archivo**: `src/components/phone-field/phone-field.tsx`

```tsx
type PhoneFieldSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface PhoneFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange' | 'size'
> {
  label?: string;
  helpText?: string;
  invalid?: boolean;
  errorMessage?: string;
  size?: PhoneFieldSize; // default: "md"
  countryCode?: string;
  onValueChange?: (value: string) => void;
}
```

- Input nativo `type="tel"` con `inputMode="tel"` y `autoComplete="tel"`.
- `countryCode` dibuja un prefijo visual no editable (`text-btc-text-secondary`) dentro del wrapper; no forma parte del valor del input ni es editable.
- `onValueChange` entrega el texto crudo del input, sin normalizar ni validar. Recibe el valor, nunca el evento.
- `errorMessage` se anuncia con `role="alert"` y `aria-describedby`; `helpText` se usa cuando el campo no es inválido.
- Mismo wrapper y tamaños que `TextField` (`size` xs–xl).

```tsx
<PhoneField
  label='Teléfono'
  countryCode='+34'
  placeholder='600 000 000'
  helpText='Introduce el número sin prefijo'
  value={telefono}
  onValueChange={setTelefono}
/>
```

## Accesibilidad

- Input nativo etiquetable con teclado telefónico en dispositivos móviles.
- `aria-invalid` cuando es inválido y `aria-describedby` hacia el mensaje (error o ayuda).
- El prefijo de país es texto plano de solo lectura; el valor del input no lo incluye.
- El foco visible usa el anillo `focus-visible:ring-btc-border-focus`.

## Comportamiento responsive

- Mismo wrapper que `TextField`: ancho completo del contenedor y alturas `h-btc-btn-*` por `size` (xs–xl: 32/36/44/48/56 px).
- Con `countryCode` se reserva padding izquierdo (`pl-btc-8` en xs/sm, `pl-btc-12` en md–xl); el layout del contenedor es responsabilidad de la app consumidora.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-phone-field` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
