---
title: 'Button'
sidebar_label: 'Button'
---

# Button

Acciones principales, secundarias y destructivas en formularios, tablas y diálogos.

## Cuándo usarlo

Cuando necesitas una acción explícita con una jerarquía visual clara (`tone` + `emphasis`).

## Cuándo evitarlo

Para navegación entre páginas: usa `NavLink` o un `<a>`; para retroceso usa `BackButton`.

## Importación

```tsx
import { Button } from '@buildertechco/ui';
```

**Archivo**: `src/components/button/button.types.ts`

```tsx
type ButtonTone =
  'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

type ButtonEmphasis = 'strong' | 'soft' | 'outline' | 'quiet';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone; // default: "brand"
  emphasis?: ButtonEmphasis; // default: "strong"
  size?: ButtonSize; // default: "md"
  loading?: boolean; // default: false
  iconStart?: string;
  iconStartCategory?: 'nav' | 'action' | 'status' | 'empty'; // default: "action"
  iconEnd?: string;
  iconEndCategory?: 'nav' | 'action' | 'status' | 'empty'; // default: "action"
  fullWidth?: boolean; // default: false
}
```

**Equivalencias del paquete 0.3.2** (`variant` → `tone` + `emphasis`):

| Antes            | Ahora                                          |
| ---------------- | ---------------------------------------------- |
| `primary`        | `tone="brand"` + `emphasis="strong"` (default) |
| `outline`        | `emphasis="outline"`                           |
| `ghost`          | `emphasis="quiet"`                             |
| `danger`         | `tone="danger"` + `emphasis="strong"`          |
| `danger-outline` | `tone="danger"` + `emphasis="outline"`         |
| `info`           | `tone="info"` + `emphasis="strong"`            |
| `info-outline`   | `tone="info"` + `emphasis="outline"`           |
| `leftIcon`       | `iconStart`                                    |
| `rightIcon`      | `iconEnd`                                      |

- `loading` deshabilita el botón y sustituye `iconStart` por un spinner.
- Durante la carga el botón informa el estado con `aria-busy="true"`.
- `fullWidth` aplica `w-full`.
- El botón brand strong usa `bg-btc-action-primary` (`coral-600`) + `text-btc-text-on-brand` → **5.12:1** ✅ WCAG AA. Hover `coral-700` (6.61:1), pressed `coral-800` (8.95:1).

```tsx
<Button tone="brand" size="md" iconStart="plus">
  Nuevo usuario
</Button>

<Button tone="danger" emphasis="outline" loading>
  Eliminar
</Button>

<Button tone="neutral" emphasis="quiet">
  Cancelar
</Button>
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

Abre la story `components-button` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
