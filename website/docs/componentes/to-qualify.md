---
title: 'ToQualify'
sidebar_label: 'ToQualify'
---

# ToQualify

ToQualify es un widget presentacional: recibe datos por props y no contiene lógica de negocio, acceso a red ni catálogos de dominio.

## Importación

```tsx
import { ToQualify } from '@buildertechco/ui';
```

## Uso

```tsx
<ToQualify label='Por calificar' />
```

## API

Consulta `to-qualify.types.ts` para las props exactas. Todos los datos son aportados por la app consumidora.

## Accesibilidad

Renderiza un `section` con `aria-label`; los datos se muestran como texto y listas semánticas. El estado `loading` se anuncia mediante una región `role="status"` polite.

## Comportamiento responsive

Usa solo utilidades `btc-*`; el layout se adapta al contenedor.

## Demostración

Abre la story `components-to-qualify--default` en [Storybook](../demos-storybook.mdx).

## Enlace «Ver todos»

Cuando se pasa `href` y hay más elementos que `limit`, el widget muestra al pie un enlace «Ver todos (N)» con el total de elementos. El componente no navega por su cuenta: solo renderiza el `<a>`.
