---
title: 'ButtonGroup'
sidebar_label: 'ButtonGroup'
---

# ButtonGroup

Contenedor que agrupa botones relacionados **unidos borde a borde, sea cual sea su cantidad**: el `border` y el `radius` los lleva el contenedor padre, no cada botón.

## Cuándo usarlo

Barras de acciones, segmentadores de vista (Día/Semana/Mes…) o cualquier conjunto de botones que forma **una sola unidad visual**: se ven como un único control con separadores internos.

## Cuándo evitarlo

Para acciones separadas con jerarquía visual propia: usa `Button` individuales con `gap` en un flex de tu app. Para toggles de selección exclusiva con estado, el grupo no gestiona estado: la selección la refleja la app.

## Importación

```tsx
import { ButtonGroup } from '@buildertechco/ui';
```

**Archivo**: `src/components/button-group/button-group.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Orientación del grupo */
export type ButtonGroupOrientation = 'horizontal' | 'vertical';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Orientación del grupo (default: "horizontal") */
  orientation?: ButtonGroupOrientation;
}
```

- **Los botones van unidos**: sin `gap`; se colocan uno al lado del otro (o uno debajo de otro en vertical) sea cual sea su cantidad.
- **El contenedor padre lleva el border y el radius**: `border border-btc-border-default rounded-btc-md overflow-hidden`; los hijos quedan con radio cero y sus esquinas las recorta el grupo.
- Los separadores entre botones son `divide-x`/`divide-y` con `--btc-border-default`.
- En vertical los botones ocupan el ancho del grupo (`[&>*]:w-full`).
- El anillo de foco se dibuja **en el grupo** (`focus-within:ring-2 focus-within:ring-btc-border-focus`); cada botón conserva además su foco interno.
- Usa variantes rellenas o `ghost`: las variantes `outline` dibujan su propio borde y se duplicarían con el del grupo.
- Renderiza `role="group"`; añade `aria-label` para nombrarlo.

```tsx
<ButtonGroup aria-label='Vista por periodos'>
  <Button tone='brand' emphasis='quiet'>
    Día
  </Button>
  <Button tone='brand' emphasis='quiet'>
    Semana
  </Button>
  <Button tone='brand' emphasis='strong'>
    Mes
  </Button>
</ButtonGroup>
```

## Accesibilidad

- `role="group"` agrupa semánticamente los botones; asígnale `aria-label` para que los lectores de pantalla lo anuncien con contexto.
- El grupo muestra un anillo exterior con `focus-within` cuando el foco entra en cualquiera de sus botones; el patrón de teclado es el nativo de cada `Button` (Tab para entrar/salir entre grupos).
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- No colapsa automáticamente en pantallas pequeñas: en móvil prefiere `orientation="vertical"` (los botones pasan a ancho completo) o revisa que el conjunto quepa en el ancho disponible.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-button-group` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
