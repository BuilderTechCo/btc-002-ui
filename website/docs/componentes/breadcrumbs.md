---
title: 'Breadcrumbs'
sidebar_label: 'Breadcrumbs'
---

# Breadcrumbs

Miga de pan accesible que muestra la jerarquía de navegación desde la raíz hasta la página actual.

## Cuándo usarlo

Cabeceras de sección con jerarquía profunda (organización → proyecto → expediente) donde el usuario necesita contexto y retorno a niveles superiores.

## Cuándo evitarlo

Para flujos secuenciales guiados (wizard, checkout): usa `Steps`, que comunica estado de progreso, no jerarquía. En apps con jerarquía plana o con navegación lateral suficiente, valora omitirlo.

## Importación

```tsx
import { Breadcrumbs } from '@buildertechco/ui';
```

**Archivo**: `src/components/breadcrumbs/breadcrumbs.types.ts`

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

/** Elemento de la miga de pan */
export interface BreadcrumbItem {
  /** Contenido visible del elemento */
  label: ReactNode;

  /** Enlace del elemento; el último normalmente no lo lleva */
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Elementos de la miga de pan, del nivel raíz al actual */
  items: BreadcrumbItem[];

  /** Etiqueta accesible del nav (default: "Miga de pan") */
  'aria-label'?: string;

  /**
   * Número máximo de elementos visibles: si hay más, los intermedios se
   * colapsan en un elemento de puntos suspensivos.
   */
  maxItems?: number;

  /** Separador personalizado entre elementos (por defecto, chevron-right) */
  separator?: ReactNode;
}
```

- Estructura `nav` > `ol` (`flex flex-wrap items-center gap-btc-2 list-none`) > `li`.
- Elementos con `href` renderizan como `<a>`; el último elemento se marca con `aria-current="page"` (como `<span>` cuando no lleva `href`).
- El separador por defecto es un icono chevron-right decorativo (`aria-hidden`); se omite tras el último elemento.
- `maxItems`: si `items.length > maxItems`, los intermedios se colapsan en un `<li aria-hidden="true">…</li>` conservando el primero y los últimos `maxItems - 1`.

```tsx
<Breadcrumbs
  aria-label='Ruta del proyecto'
  items={[
    { label: 'Inicio', href: '/' },
    { label: 'Proyectos', href: '/proyectos' },
    { label: 'Torre Norte', href: '/proyectos/torre-norte' },
    { label: 'Presupuesto' },
  ]}
/>
```

## Accesibilidad

- `nav` con `aria-label` (personalizable, "Miga de pan" por defecto) y lista ordenada `ol` que comunica la profundidad.
- El último elemento expone `aria-current="page"` para que los lectores de pantalla anuncien la página actual.
- Separadores `aria-hidden`: no contaminan el árbol accesible.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- `flex-wrap` permite que la miga de pan salte a varias líneas con etiquetas largas; no trunca texto.
- Con `maxItems` la jerarquía se colapsa de forma controlada, útil en anchos reducidos; en móvil valora rutas cortas o un botón de retroceso (`BackButton`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-breadcrumbs` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
