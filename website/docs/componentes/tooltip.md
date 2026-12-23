---
title: 'Tooltip'
sidebar_label: 'Tooltip'
---

# Tooltip

Etiqueta flotante breve anclada a un trigger, mostrada al hacer hover o foco.

## Cuándo usarlo

Para aclarar el propósito de un icono o control con contenido breve y no interactivo (texto plano o ReactNode simple).

## Cuándo evitarlo

Para contenido interactivo, enlaces o mucho texto: usa `Popover`/`DropdownMenu`. Para descripciones permanentes de un campo: usa el `helpText` de `TextField`.

## Importación

```tsx
import { Tooltip } from '@buildertechco/ui';
```

**Archivo**: `src/components/tooltip/tooltip.types.ts`

```tsx
type TooltipPlacement = 'top' | 'bottom' | 'start' | 'end';

interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement; // default: "top"
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayMs?: number; // default: 200
  children: ReactNode;
  className?: string;
}
```

- El `trigger` lo aporta el consumidor dentro de `children`; el componente lo envuelve en un `<span>` sin romper el foco (`onFocusCapture`/`onBlurCapture`).
- **Contrato de teclado**: el trigger debe ser focuseable por teclado (`<button>`, `<a href>`, un campo o `tabIndex={0}`). Si no lo es, el tooltip no podrá abrirse con Tab y el componente emite un aviso en desarrollo (`console.warn`); con un trigger focuseable, el foco abre el tooltip tras `delayMs` y `Escape`/blur lo cierran.
- Abre con hover o foco tras `delayMs`; cierra con mouse leave, blur o `Escape`.
- El modo controlado (`open`) tiene prioridad sobre el estado interno; `onOpenChange` informa de cada cambio.
- Si `children` es un elemento React válido, el trigger recibe `aria-describedby={id}` fusionado con cualquier valor previo; si no lo es, el wrapper span lo expone.
- **Restricción documentada**: sin portal — el tooltip se posiciona con CSS absoluto y puede recortarse en contenedores con `overflow: hidden` o `overflow: auto`.

### Migración de vocabulario

- `side` → `placement` (glosario: no usar `side` para posición): `side="left"` → `placement="start"`, `side="right"` → `placement="end"`; `top` y `bottom` se renombran 1:1.

```tsx
<Tooltip content="Acción principal de la tabla" placement="top">
  <Button tone="brand" emphasis="outline">Guardar cambios</Button>
</Tooltip>

<Tooltip content="Tooltip al final" placement="end" defaultOpen>
  <Button tone="brand" emphasis="outline">Hover o foco</Button>
</Tooltip>
```

## Accesibilidad

- El tooltip usa `role="tooltip"` y `id` generado con `useId`; el trigger lo referencia vía `aria-describedby` cuando está abierto.
- El foco permanece en el trigger: el wrapper span tiene `tabIndex={-1}` y captura focus/blur de sus descendientes.
- El trigger debe ser focuseable por teclado; en caso contrario se emite un aviso en desarrollo y el tooltip no es alcanzable con Tab.
- `Escape` cierra el tooltip mientras está abierto (listener en `document` solo cuando está abierto).
- El temporizador de apertura se limpia al desmontar y antes de programar uno nuevo.
- El panel de axe de la story permite comprobar roles, nombres accesibles y contraste (paleta `bg-btc-raised` + `text-btc-text-primary`).

## Comportamiento responsive

- El tooltip se posiciona con CSS (`absolute`) respecto al trigger; en los bordes de la viewport puede desbordarse porque no hay posicionamiento con colisiones.
- El texto no envuelve (`whitespace-nowrap`); para contenidos largos prefiere otro patrón.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-tooltip` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
