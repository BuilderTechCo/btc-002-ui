---
title: 'DiscoverySources'
sidebar_label: 'DiscoverySources'
---

# DiscoverySources

DiscoverySources es un widget presentacional: recibe datos por props y no contiene lógica de negocio, acceso a red ni catálogos de dominio.

## Importación

```tsx
import { DiscoverySources } from '@buildertechco/ui';
```

## Uso

```tsx
<DiscoverySources label='Fuentes de descubrimiento' />
```

## API

Consulta `discovery-sources.types.ts` para las props exactas. Todos los datos son aportados por la app consumidora.

## Accesibilidad

Renderiza un `section` con `aria-label`; los datos se muestran como texto y listas semánticas. El estado `loading` se anuncia mediante una región `role="status"` polite.

## Comportamiento responsive

Usa solo utilidades `btc-*`; el layout se adapta al contenedor.

## Demostración

Abre la story `components-discovery-sources--default` en [Storybook](../demos-storybook.mdx).
