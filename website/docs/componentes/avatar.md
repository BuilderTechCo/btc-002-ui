---
title: 'Avatar'
sidebar_label: 'Avatar'
---

# Avatar

Avatar con imagen o iniciales derivadas del nombre, en cinco tamaños y con radio de esquina `full` (personas) o `md` (organizaciones).

## Cuándo usarlo

Para representar personas en cabeceras, listas de equipo, comentarios y asignaciones: imagen de perfil si existe, iniciales como identidad de respaldo.

## Cuándo evitarlo

Para representar equipos, empresas o entidades no personales (usa `Icon` o una imagen con su propio componente) o como único identificador de una persona.

## Importación

```tsx
import { Avatar } from '@buildertechco/ui';
```

**Archivo**: `src/components/avatar/avatar.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

/** Tamaño del avatar */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Radio de esquina en la escala canónica del DS (glosario v1.0.0, D1):
 * "full" para personas y "md" para organizaciones (cuadrado redondeado).
 */
export type AvatarRadius = 'full' | 'md';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Nombre para generar las iniciales y el alt por defecto */
  name?: string;

  /** URL de la imagen */
  src?: string;

  /** Texto alternativo de la imagen (por defecto usa name) */
  alt?: string;

  /** Tamaño del avatar (default: "md") */
  size?: AvatarSize;

  /** Radio de esquina: "full" persona, "md" organización (default: "full") */
  radius?: AvatarRadius;
}
```

- Renderiza un `<span>` raíz con `overflow-hidden` y fondo `bg-btc-brand/10` + `text-btc-brand`.
- Las iniciales toman la primera letra de las dos primeras palabras de `name`, en mayúsculas (`text-btc-caption`/`text-btc-h4` según tamaño, `font-semibold uppercase`).
- Con `src` renderiza un `<img>` con `alt={alt ?? name}`; si la imagen falla al cargar, hace fallback automático a las iniciales.
- Tamaños: `xs` → `w-6 h-6`, `sm` → `w-8 h-8`, `md` → `w-10 h-10`, `lg` → `w-12 h-12`, `xl` → `w-16 h-16`.
- `radius` usa la escala canónica del DS (D1): `full` → `rounded-btc-full` (persona, valor por defecto) y `md` → `rounded-btc-md` (organización, cuadrado redondeado).

```tsx
<Avatar name="Ana Pérez" size="lg" />

<Avatar
  name="BuilderTech"
  radius="md"
/>
```

## Accesibilidad

- Renderiza un `span` raíz; con iniciales, el texto accessible es el propio "AP", así que usa `name` real (no abreviaturas) para que se lea como persona.
- El `<img>` usa `alt={alt ?? name}`; proporciona `alt` cuando la imagen aporta información que el nombre no cubre.
- El panel de axe de la story correspondiente permite comprobar nombres accesibles y contraste de las iniciales.

## Comportamiento responsive

- Los tamaños usan utilidades fijas (`w-*`/`h-*`), por lo que no escalan con el viewport; elige el tamaño según el contexto de uso.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- La imagen se recorta con `object-cover` y `overflow-hidden`, sin deformarse a ningún ancho.

## Demostración interactiva

Abre la story `components-avatar` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## Seguridad

`src` se pasa a una etiqueta `<img>` nativa, sin ejecución de código. Si las URLs provienen de usuarios no confiables, la aplicación consumidora debe aplicar una allowlist de dominios y una CSP; `onError` solo muestra las iniciales como fallback.
