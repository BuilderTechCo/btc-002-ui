---
title: 'DropdownMenu'
sidebar_label: 'DropdownMenu'
---

# DropdownMenu

Menú de acciones contextual anclado a un disparador.

## Cuándo usarlo

Acciones secundarias por fila o cabecera, agrupadas y con estado.

## Cuándo evitarlo

Para navegación principal: usa `NavLink`.

## Importación

```tsx
import { DropdownMenu } from '@buildertechco/ui';
```

**Archivo**: `src/components/dropdown-menu/dropdown-menu.tsx`

```tsx
interface DropdownMenuProps {
  children: ReactNode;
  modal?: boolean; // declarado; actualmente no se usa
  onOpenChange?: (open: boolean) => void;
}

interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  align?: 'start' | 'end' | 'center'; // default: "start"
  side?: 'top' | 'bottom' | 'left' | 'right';
  sideOffset?: number;
  avoidCollisions?: boolean;
}

interface DropdownMenuItemProps extends Omit<
  HTMLAttributes<HTMLButtonElement>,
  'onSelect'
> {
  children: ReactNode;
  disabled?: boolean;
  inset?: boolean;
  shortcut?: string;
  icon?: string;
  iconCategory?: 'nav' | 'action' | 'status' | 'empty';
  onSelect?: (value: string) => void;
}

interface DropdownMenuCheckboxItemProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  checked?: boolean;
  disabled?: boolean;
  value: string;
  onCheckedChange?: (checked: boolean) => void;
}

interface DropdownMenuRadioItemProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  checked?: boolean;
  disabled?: boolean;
  value: string;
  onCheckedChange?: (value: string) => void;
}
```

Sub-componentes: `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioItem`, `Separator`, `Label` (y exports nombrados).

Comportamiento:

- Portal a `document.body`, posicionamiento con `getBoundingClientRect` y colisiones.
- Cierre con `Escape` y click fuera.
- Navegación con `ArrowUp`/`ArrowDown`/`Home`/`End`.
- `role="menu"` / `role="menuitem"`; checkbox y radio usan `menuitemcheckbox` / `menuitemradio` con `aria-checked`.
- `Trigger` requiere `aria-label` obligatorio (accesibilidad).
- `Select` nativo oculto en modo combobox usa `role="presentation"` para evitar violaciones de axe.

```tsx
<DropdownMenu onOpenChange={setOpen}>
  <DropdownMenu.Trigger aria-label='Acciones de cuenta'>
    Acciones
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align='end'>
    <DropdownMenu.Label>Cuenta</DropdownMenu.Label>
    <DropdownMenu.Item icon='user' onSelect={() => goProfile()}>
      Perfil
    </DropdownMenu.Item>
    <DropdownMenu.Item shortcut='⌘K' onSelect={() => openSearch()}>
      Buscar
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item disabled>Deshabilitado</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

> `DropdownMenuTrigger` extiende `ButtonHTMLAttributes<HTMLButtonElement>` y renderiza un `<button>`; **no implementa `asChild`**. Pasa props de botón directamente.

---

## 4. Barrel público

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-dropdown-menu` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
