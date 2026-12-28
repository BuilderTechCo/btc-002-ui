---
title: 'NoFollowUp'
sidebar_label: 'NoFollowUp'
---

# NoFollowUp

NoFollowUp es un widget presentacional: recibe datos por props y no contiene lógica de negocio, acceso a red ni catálogos de dominio.

## Importación

```tsx
import { NoFollowUp } from '@buildertechco/ui';
```

## Uso

```tsx
<NoFollowUp label='Sin seguimiento' />
```

## API

Consulta `no-follow-up.types.ts` para las props exactas. Todos los datos son aportados por la app consumidora.

## Accesibilidad

Renderiza un `section` con `aria-label`; los datos se muestran como texto y listas semánticas. El estado `loading` se anuncia mediante una región `role="status"` polite.

## Comportamiento responsive

Usa solo utilidades `btc-*`; el layout se adapta al contenedor.

## Demostración

Abre la story `components-no-follow-up--default` en [Storybook](../demos-storybook.mdx).

## Enlace «Ver todos»

Cuando se pasa `href`, el widget muestra al pie un enlace «Ver todos» con `text-btc-text-brand` y subrayado en hover. El componente no navega por su cuenta: solo renderiza el `<a>`.
