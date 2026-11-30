---
title: Primeros pasos
sidebar_label: Primeros pasos
sidebar_position: 2
---

# Primeros pasos

## Instalación

El paquete se publica en GitHub Packages con acceso restringido. Configura el token a nivel de usuario (nunca lo versiones):

```bash
npm config set --location=user //npm.pkg.github.com/:_authToken "$NODE_AUTH_TOKEN"
pnpm add @buildertechco/ui@0.1.0
```

`@buildertechco:registry=https://npm.pkg.github.com` se configura en el consumidor; el token requiere permiso `read:packages`. El ejemplo instala `0.1.0` (última versión publicada); el borrador `0.4.0` de este repositorio aún no está en el registry.

## CSS

Con Tailwind CSS v4 no necesitas `tailwind.config.ts`:

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@buildertechco/ui/styles/globals.css';

/* Tailwind debe detectar las clases usadas dentro de node_modules. */
@source "../node_modules/@buildertechco/ui/dist";
```

`globals.css` importa `tokens.css` y expone los roles semánticos como utilidades `btc-*`:

```css
@import '@buildertechco/ui/styles/tokens.css';
```

Para consumir los tokens sin Tailwind, importa solo `tokens.css`.

> `globals.css` usa `@theme static` para publicar variables CSS reales y `@theme inline` para mapearlas a utilidades. No declares `@import "tailwindcss"` dos veces: el archivo ya importa `theme.css` y `utilities.css` por capas.

## Primer componente

```tsx
import { Button, Card, Icon } from '@buildertechco/ui';

export function Usuarios() {
  return (
    <Card variant='default' padding='md'>
      <Card.Header>
        <Card.Title>Usuarios</Card.Title>
        <Card.Description>Lista de usuarios activos</Card.Description>
      </Card.Header>
      <Card.Content>
        <Button
          tone='brand'
          emphasis='strong'
          size='md'
          iconStart='plus'
          iconStartCategory='action'
        >
          Nuevo usuario
        </Button>
      </Card.Content>
    </Card>
  );
}
```

`Card`, `Dialog` y `DropdownMenu` son compound: exponen sub-componentes estáticos (`Card.Header`, `Dialog.Footer`, `DropdownMenu.Item`) y también exports nombrados.

## Tipografías en Next.js

```tsx
import { getFontSans, getFontMono } from '@buildertechco/ui/lib/fonts';

const sans = getFontSans();
const mono = getFontMono();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Los helpers devuelven `{ variable, className, style }`, requieren `next >= 14` y no se exportan desde el barrel raíz.

## Siguiente paso

Recorre los [fundamentos](fundamentos/color.md), consulta la [referencia de tokens](tokens/referencia.md) o abre el [catálogo de componentes](componentes/index.md).
