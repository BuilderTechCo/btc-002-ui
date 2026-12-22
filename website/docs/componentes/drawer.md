---
title: 'Drawer'
sidebar_label: 'Drawer'
---

# Drawer

Panel deslizable anclado a un borde de la viewport, superpuesto al contenido.

## Cuándo usarlo

Para contenido contextual que no necesita página propia: filtros laterales, carritos, formularios cortos, navegación móvil (bottom sheet).

## Cuándo evitarlo

Para decisiones que requieren respuesta inmediata o contenido centrado: usa `Dialog`. Para navegación persistente en desktop: usa `Sidebar`.

## Importación

```tsx
import { Drawer } from '@buildertechco/ui';
```

**Archivo**: `src/components/drawer/drawer.types.ts`

```tsx
type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

type DrawerSize = 'sm' | 'md' | 'lg';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  placement?: DrawerPlacement; // default: "end"
  title?: ReactNode;
  description?: string;
  size?: DrawerSize; // default: "md"
  closeOnOverlayClick?: boolean; // default: true
  closeOnEscape?: boolean; // default: true
  portal?: boolean; // default: true
  portalId?: string;
  children?: ReactNode;
  className?: string;
}
```

- Arquitectura heredada de `Dialog`: portal a `document.body` (o al contenedor `portalId`), overlay `bg-btc-app/95` y panel `fixed z-btc-modal`.
- `placement` posiciona el panel (`inset-y-0`/`inset-x-0`); `size` usa tokens estándar: `sm` `w-80`/`h-64`, `md` `w-96`/`h-80`, `lg` `max-w-lg w-full`/`h-96`.
- El glosario reserva `full` para `Dialog` e `Image`: para un panel a pantalla completa usa `Dialog`.
- El click en el overlay cierra solo cuando el click ocurre en el overlay (no burbujea desde el panel); `closeOnOverlayClick` y `closeOnEscape` lo desactivan.
- Renderiza `null` cuando `open={false}`; con `portal={false}` se renderiza inline (útil en tests y SSR sin `document`).
- `title` acepta ReactNode; si es texto se usa como `aria-label` de la región de contenido, si no, se aplica una etiqueta genérica.

### Migración de vocabulario

- `side` → `placement` (glosario: no usar `side` para posición): `side="left"` → `placement="start"`, `side="right"` → `placement="end"`; `top` y `bottom` se renombran 1:1.
- `size="full"` desaparece: usa `Dialog` para pantalla completa.

```tsx
<Drawer open={open} onClose={() => setOpen(false)} placement="end" size="md" title="Filtros de búsqueda">
  Contenido del panel.
</Drawer>

<Drawer open={open} onClose={() => setOpen(false)} placement="bottom" size="lg" title="Bottom sheet">
  Contenido del panel.
</Drawer>
```

## Accesibilidad

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` con el título y `aria-describedby` con la descripción; el contenido exterior se marca `inert` mientras está abierto.
- `Escape` cierra el drawer cuando `closeOnEscape` está activo (listener en `document` solo mientras está abierto).
- Al abrir, el foco va al primer control disponible (o al panel si no hay ninguno); `Tab` y `Shift+Tab` ciclan entre controles habilitados; si el foco queda fuera, vuelve al diálogo.
- Al cerrar, se devuelve el foco al elemento que lo tenía antes de abrir; el bloqueo de scroll también se restaura.
- El botón de cierre tiene `aria-label="Cerrar panel"` y el cuerpo usa `role="region"`.

## Comportamiento responsive

- El tamaño del panel se define con tokens estándar (`w-80`, `w-96`, `h-64`–`h-96`, `max-w-lg w-full`); para cubrir toda la pantalla usa `Dialog`.
- En viewports pequeñas, prefiere `placement="bottom"` para bottom sheets; los placements laterales con `size="lg"` se limitan con `max-w-lg`.
- El panel tiene `overflow-y-auto` para contenido largo.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-drawer` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
