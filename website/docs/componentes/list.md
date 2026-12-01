---
title: 'List'
sidebar_label: 'List'
---

# List

Listas accesibles `<ul>`/`<ol>` con espaciado vertical y marcador configurables.

## Cuándo usarlo

Para colecciones cortas de ítems de texto en contenido: instrucciones paso a paso (`ordered`), resúmenes con viñetas o listas sin marcador.

## Cuándo evitarlo

Para colecciones de datos tabulares (usa `Table`) o menús de navegación e interfaz (usa los componentes de navegación); `List` es para contenido.

## Importación

```tsx
import { List } from '@buildertechco/ui';
```

**Archivo**: `src/components/list/list.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Espaciado vertical entre ítems */
export type ListSpacing = 'none' | 'tight' | 'normal';

/** Marcador de los ítems; por defecto disc (ul) o decimal (ol) */
export type ListMarker = 'disc' | 'decimal' | 'none';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** Renderiza <ol> con numeración en lugar de <ul> (default: false) */
  ordered?: boolean;

  /** Espaciado vertical entre ítems (default: "normal") */
  spacing?: ListSpacing;

  /** Marcador de los ítems; por defecto disc (ul) o decimal (ol) */
  marker?: ListMarker;
}
```

- Renderiza `<ul>` por defecto y `<ol>` con `ordered`.
- `spacing`: `none` no añade clase, `tight` aplica `space-y-btc-1` y `normal` aplica `space-y-btc-2`.
- `marker`: `disc` aplica `list-disc pl-btc-6`, `decimal` aplica `list-decimal pl-btc-6` y `none` aplica `list-none` (sin padding). Por defecto usa `disc` en `<ul>` y `decimal` en `<ol>`.
- El marcador se dibuja fuera del bloque de texto usando `pl-btc-6` (no `list-inside`).

```tsx
<List ordered spacing="tight">
  <li>Registra la obra</li>
  <li>Añade los participantes</li>
</List>

<List marker="none">
  <li>Ítem sin viñeta</li>
</List>
```

## Accesibilidad

- Renderiza los elementos nativos `ul`/`ol`/`li`: los lectores de pantalla anuncian el tipo de lista y el número de ítems.
- Con `marker="none"` la lista sigue siendo semántica; no la uses para simular layout (para eso existen las utilidades de flex).
- El panel de axe de la story correspondiente permite comprobar estructura de listas y contraste.

## Comportamiento responsive

- El espaciado proviene de la escala `btc-*` en `rem`, por lo que escala con la raíz del documento.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El ancho disponible lo gestiona la app consumidora; los ítems largos se ajustan a varias líneas conservando la sangría del marcador.

## Demostración interactiva

Abre la story `components-list` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
