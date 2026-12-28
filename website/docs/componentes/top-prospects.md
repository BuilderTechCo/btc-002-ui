---
title: 'TopProspects'
sidebar_label: 'TopProspects'
---

# TopProspects

TopProspects es un widget presentacional: recibe datos por props y no contiene lógica de negocio, acceso a red ni catálogos de dominio.

## Importación

```tsx
import { TopProspects } from '@buildertechco/ui';
```

## Uso

```tsx
<TopProspects label='Top prospectos' />
```

## API

Consulta `top-prospects.types.ts` para las props exactas. Todos los datos son aportados por la app consumidora.

## Accesibilidad

Renderiza un `section` con `aria-label`; los datos se muestran como texto y listas semánticas. El estado `loading` se anuncia mediante una región `role="status"` polite.

## Comportamiento responsive

Usa solo utilidades `btc-*`; el layout se adapta al contenedor.

## Demostración

Abre la story `components-top-prospects--default` en [Storybook](../demos-storybook.mdx).
