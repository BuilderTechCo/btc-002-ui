---
title: 'Container'
sidebar_label: 'Container'
---

# Container

Contenedor de ancho máximo que centra el contenido de una página o sección.

## Cuándo usarlo

Para limitar la línea de texto y el ancho del contenido principal de una vista, manteniéndolo centrado en pantallas grandes.

## Cuándo evitarlo

Dentro de tarjetas o columnas que ya controlan su propio ancho, o cuando necesites layout con paneles laterales fijos (usa `Box` y la rejilla de la app).

## Importación

```tsx
import { Container } from '@buildertechco/ui';
```

**Archivo**: `src/components/container/container.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Ancho máximo del contenedor (utilidades de estructura de Tailwind permitidas) */
export type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** Padding horizontal (0 = sin padding) */
export type ContainerPadding = 0 | 2 | 4 | 6 | 8;

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Ancho máximo del contenedor (default: "lg") */
  maxWidth?: ContainerMaxWidth;

  /** Centra horizontalmente con mx-auto (default: true) */
  centered?: boolean;

  /** Padding horizontal (0 = sin padding) (default: 4) */
  padding?: ContainerPadding;
}
```

- Renderiza el elemento nativo `<div>`.
- `maxWidth` aplica `max-w-sm`, `max-w-md`, `max-w-lg`, `max-w-xl` o `max-w-full` (utilidades estándar de Tailwind permitidas para estructura).
- `centered` añade `mx-auto`; con `false` el contenedor se alinea al inicio.
- `padding` aplica `px-btc-{n}`; con `0` no se añade clase.

```tsx
<Container maxWidth='lg' padding={6}>
  <Paragraph>Contenido principal de la página</Paragraph>
</Container>
```

## Accesibilidad

- Renderiza el elemento `div` nativo y acepta las props ARIA del elemento raíz.
- No introduce roles ni landmarks por sí mismo: si necesitas un landmark usa `Box` con `as="main"` o etiquetas semánticas en la app.
- El panel de axe de la story correspondiente permite comprobar estructura y contraste.

## Comportamiento responsive

- El ancho máximo se aplica siempre; en viewports menores que el `maxWidth` el contenedor ocupa el ancho disponible.
- Los paddings provienen de la escala `btc-*` en `rem`, por lo que escalan con la raíz del documento.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-container` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
