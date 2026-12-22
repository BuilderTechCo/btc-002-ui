---
title: 'Select'
sidebar_label: 'Select'
---

# Select

Selección única o múltiple de un conjunto finito de opciones. Usa el vocabulario canónico del glosario v1.0.0: `appearance` para la superficie del campo, `invalid` para la validación y la forma de opción compartida (`value`, `label`, `iconStart`/`iconEnd`, `className`, `disabled`).

## Cuándo usarlo

De 6 a 10 opciones conocidas o cuando el espacio es limitado.

## Cuándo evitarlo

Para 2–5 opciones visibles: usa radios; para búsqueda remota, un combobox de la app.

## Importación

```tsx
import { Select } from '@buildertechco/ui';
```

**Archivo**: `src/components/select/select.types.ts`

```tsx
type SelectAppearance = 'default' | 'filled' | 'outline';
type SelectSize = 'sm' | 'md' | 'lg';

interface SelectOption {
  value: string;
  label: string; // obligatorio
  disabled?: boolean;
  group?: string;
  iconStart?: string;
  iconStartCategory?: 'nav' | 'action' | 'status' | 'empty';
  iconEnd?: string;
  iconEndCategory?: 'nav' | 'action' | 'status' | 'empty';
  className?: string;
}

interface SelectGroup {
  label: string;
  options: SelectOption[];
}

interface SingleSelectProps extends SelectBaseProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

interface MultipleSelectProps extends SelectBaseProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
}

type SelectProps = SingleSelectProps | MultipleSelectProps;
```

`SelectBaseProps` incluye además: `placeholder`, `clearable`, `searchable`, `noResultsText`, `appearance`, `size`, `invalid`, `errorMessage`, `label`, `labelId`, `helpText`, `disabled`, `loading`, `name` y `required`.

### Equivalencias del glosario v1.0.0

| Antes     | Ahora        |
| --------- | ------------ |
| `variant` | `appearance` |
| `error`   | `invalid`    |

Comportamiento:

- **Single sin búsqueda**: renderiza un `<select>` nativo estilizado.
- **Single con `searchable` o multiple**: renderiza un combobox/listbox propio con `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-activedescendant` y navegación por teclado.
- **Multiple**: muestra chips con botón de quitar, `aria-multiselectable`, búsqueda opcional y `Backspace` para quitar el último valor.
- Soporta opciones planas o agrupadas (`SelectGroup[]`).
- Las opciones aceptan la forma compartida del glosario: `iconStart`/`iconEnd` con sus categorías (se muestran en el listbox propio; el `<select>` nativo solo muestra texto), `className` por opción y `disabled`.
- El indicador de selección (check) es un elemento propio: no consume `iconEnd`.
- `loading` muestra un spinner y deshabilita la interacción.
- `clearable` muestra el botón de limpiar cuando hay selección.
- Los botones para quitar chips y limpiar la selección tienen un target mínimo de 24×24 CSS px (WCAG 2.5.8 AA).
- `invalid` aplica `aria-invalid="true"`, borde de error y `role="alert"` en `errorMessage`.

```tsx
<Select
  label='Rol'
  placeholder='Selecciona un rol'
  options={[
    { value: 'admin', label: 'Administrador' },
    { value: 'editor', label: 'Editor' },
  ]}
  value={role}
  onChange={setRole}
  searchable
  clearable
/>
```

```tsx
<Select
  label='Permisos'
  multiple
  options={permissions}
  value={selected}
  onChange={setSelected}
  searchable
  clearable
/>
```

`SelectOption`, `SelectGroup`, `SelectAppearance` y `SelectSize` se exportan desde el barrel.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-select` en [Storybook](/docs/demos-storybook) para inspeccionar apariencias, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `placement` unifica `side`+`align`. Los alias `side`/`align` quedan deprecados.
