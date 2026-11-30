---
title: 'Tabs'
sidebar_label: 'Tabs'
---

# Tabs

Pestañas accesibles (ARIA tabs) para organizar contenido relacionado en paneles alternos.

## Cuándo usarlo

Contenido paralelo dentro de una misma página (detalles, ajustes, resultados) que cabe en paneles y no requiere comparación simultánea.

## Cuándo evitarlo

Para navegación entre páginas: usa `NavLink` o `LinkButton`. Para flujos secuenciales paso a paso: usa `Steps`.

## Importación

```tsx
import { Tabs } from '@buildertechco/ui';
```

**Archivo**: `src/components/tabs/tabs.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Orientación de la lista de pestañas */
export type TabsOrientation = 'horizontal' | 'vertical';

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor de la pestaña activa (controlado) */
  value?: string;

  /** Valor inicial en modo no controlado */
  defaultValue?: string;

  /** Callback al cambiar la pestaña activa; recibe el valor, nunca el evento */
  onValueChange?: (value: string) => void;

  /** Orientación de la lista de pestañas (default: "horizontal") */
  orientation?: TabsOrientation;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  /** Etiqueta accesible de la lista (recomendado) */
  'aria-label'?: string;
}

export interface TabsTabProps extends HTMLAttributes<HTMLButtonElement> {
  /** Valor que identifica la pestaña (único dentro del grupo) */
  value: string;

  /** Si la pestaña está deshabilitada */
  disabled?: boolean;
}

export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor de la pestaña a la que pertenece el panel */
  value: string;
}
```

Compound: `Tabs.List`, `Tabs.Tab` y `Tabs.Panel` (también exportados como `TabsList`, `TabsTab`, `TabsPanel`).

- Estado controlado (`value` + `onValueChange`) o no controlado (`defaultValue`).
- Si ni `value` ni `defaultValue` coinciden con una pestaña, se selecciona la primera registrada.
- La lista lleva `border-b-btc-border-default` y la pestaña activa subrayado `border-b-2 border-btc-brand`.
- Las pestañas `disabled` se excluyen de la navegación por teclado.

```tsx
<Tabs defaultValue='general'>
  <Tabs.List aria-label='Ajustes del proyecto'>
    <Tabs.Tab value='general'>General</Tabs.Tab>
    <Tabs.Tab value='miembros'>Miembros</Tabs.Tab>
    <Tabs.Tab value='notificaciones'>Notificaciones</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value='general'>Ajustes generales.</Tabs.Panel>
  <Tabs.Panel value='miembros'>Miembros y permisos.</Tabs.Panel>
  <Tabs.Panel value='notificaciones'>Preferencias.</Tabs.Panel>
</Tabs>
```

## Accesibilidad

- `TabsList` renderiza `role="tablist"` con `aria-orientation`; cada `Tabs.Tab` es `role="tab"` con `aria-selected`, `aria-controls`, `id={baseId}-tab-{value}` y roving `tabIndex` (activa 0, resto -1).
- Cada `Tabs.Panel` es `role="tabpanel"` con `id={baseId}-panel-{value}`, `aria-labelledby` hacia su pestaña y `hidden` cuando no está activo.
- Teclado en la lista: `ArrowLeft`/`ArrowRight` mueven foco y seleccionan (en vertical `ArrowUp`/`ArrowDown`), con ciclo; `Home` y `End` van a la primera y última pestaña; las deshabilitadas se omiten.
- El foco visible usa el patrón de `Button` (`--btc-focus-ring-*`); no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- La lista horizontal no hace scroll automático: con muchas pestañas, el contenedor consumidor debe habilitar `overflow-x` o reducir etiquetas.
- En `orientation="vertical"` el layout en dos columnas es responsabilidad de la app; el componente apila `flex-col`.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`. La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-tabs` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
