---
title: 'Slot'
sidebar_label: 'Slot'
---

# Slot

Primitiva para composición de props sobre un único hijo.

## Cuándo usarlo

Componentes internos que necesitan propagar `className` y refs.

## Cuándo evitarlo

Como componente de layout visible.

## Importación

```tsx
import { Slot } from '@buildertechco/ui';
```

**Archivo**: `src/components/slot/slot.types.ts`

```tsx
type SlotProps<T extends ElementType = "div"> = {
  as?: T; // default: "div"
  className?: string;
  children?: React.ReactNode;
} & Omit<ComponentPropsWithRef<T>, "as" | "children" | "ref">;

const Slot: ForwardRefExoticComponent<...> & (<T extends ElementType>(props: SlotProps<T> & { as: T }) => JSX.Element);
```

- Implementación propia del patrón Radix Slot: renderiza el elemento indicado en `as` y reenvía `ref`, `className` y props.
- No fusiona clases con el hijo; el `className` se aplica al elemento generado.

```tsx
<Slot as='a' href='/dashboard' className='text-btc-brand'>
  Ir al dashboard
</Slot>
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

Abre la story `components-slot` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
