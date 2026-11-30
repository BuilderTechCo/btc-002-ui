---
title: 'Label'
sidebar_label: 'Label'
---

# Label

Etiqueta accesible asociada a un control de formulario.

## Cuándo usarlo

Delante de `TextField`, `Select` o controles nativos con `htmlFor`.

## Cuándo evitarlo

Como texto decorativo: usa `Text` o un elemento semántico.

## Importación

```tsx
import { Label } from '@buildertechco/ui';
```

**Archivo**: `src/components/label/label.types.ts`

```tsx
type LabelSize = 'sm' | 'md' | 'lg';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  required?: boolean; // default: false
  hint?: string; // antes helpText
  invalid?: boolean; // antes error — default: false
  size?: LabelSize; // default: "md"
}
```

**Equivalencias del paquete 0.3.2**:

| Antes      | Ahora     |
| ---------- | --------- |
| `helpText` | `hint`    |
| `error`    | `invalid` |

- `required` añade un `*` decorativo (`aria-hidden`).
- `hint` se oculta cuando `invalid` es `true`.
- `invalid` cambia el color a `text-btc-error`.

```tsx
<Label htmlFor="email" required>Correo electrónico</Label>

<Label htmlFor="password" hint="Mínimo 8 caracteres">Contraseña</Label>

<Label htmlFor="email" invalid>Correo electrónico</Label>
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

Abre la story `components-label` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
