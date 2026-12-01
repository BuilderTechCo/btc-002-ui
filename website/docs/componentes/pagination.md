---
title: 'Pagination'
sidebar_label: 'Pagination'
---

# Pagination

Paginación accesible para listados: botones de primera/anterior/siguiente/última, páginas numeradas con elipsis y marcado de la página actual. **Solo presentacional** (D1 del glosario): recibe `page`, `total` y `onChange`; los datos los posee la app.

## Cuándo usarlo

Tablas y listados largos paginados en el cliente (la app consumidora posee `page`, `total` y el fetch de datos).

## Cuándo evitarlo

Para scroll infinito o carga incremental no hay páginas que anunciar. Para pasos de un flujo guiado: usa `Steps`.

## Importación

```tsx
import { Pagination } from '@buildertechco/ui';
```

**Archivo**: `src/components/pagination/pagination.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Tamaño de los botones (glosario: xs–xl) */
export type PaginationSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface PaginationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'onChange'
> {
  /** Página actual (1-based) */
  page: number;

  /** Número total de páginas (D1 glosario: solo presentacional) */
  total: number;

  /** Callback al cambiar de página; recibe la página, nunca el evento */
  onChange?: (page: number) => void;

  /** Páginas vecinas visibles alrededor de la actual (default: 1) */
  siblingCount?: number;

  /** Mostrar botones de primera y última página (default: true) */
  showFirstLast?: boolean;

  /** Tamaño de los botones (default: "md") */
  size?: PaginationSize;
}
```

- Estructura `nav aria-label="Paginación"` > `ul` > `li` > `button`.
- Página actual con `aria-current="page"` y estilo `bg-btc-action-primary text-btc-text-on-brand`.
- Elipsis (`aria-hidden`) cuando `total` excede las ranuras disponibles; `siblingCount` controla cuántas páginas vecinas se muestran.
- Los botones extremos se deshabilitan en los bordes (`page` 1 y `total`).
- Renderiza `null` si `total < 1`.
- `size` sigue la escala del glosario `xs sm md lg xl`.

```tsx
<Pagination page={page} total={totalPages} onChange={(next) => setPage(next)} />
```

## Accesibilidad

- `nav` con `aria-label="Paginación"`; los botones de navegación llevan `aria-label` explícito ("Página anterior", "Ir a la primera página", "Página siguiente", "Ir a la última página").
- La página activa se anuncia vía `aria-current="page"`; los números son el nombre accesible de cada botón.
- El foco visible usa el patrón de `Button` (`--btc-focus-ring-*`); no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- `flex` en una sola línea: con muchas páginas y pantallas estrechas, reduce `siblingCount` o el `size`; el componente no hace scroll ni salto de línea automático.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-pagination` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
