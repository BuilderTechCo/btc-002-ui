---
title: 'QualificationDistribution'
sidebar_label: 'QualificationDistribution'
---

# QualificationDistribution

QualificationDistribution es un widget presentacional: recibe datos por props y no contiene lógica de negocio, acceso a red ni catálogos de dominio.

## Importación

```tsx
import { QualificationDistribution } from '@buildertechco/ui';
```

## Uso

```tsx
<QualificationDistribution label='Distribución de calificación' />
```

## API

Consulta `qualification-distribution.types.ts` para las props exactas. Todos los datos son aportados por la app consumidora.

## Accesibilidad

Renderiza un `section` con `aria-label`; los datos se muestran como texto y listas semánticas. El estado `loading` se anuncia mediante una región `role="status"` polite.

## Comportamiento responsive

Usa solo utilidades `btc-*`; el layout se adapta al contenedor.

## Demostración

Abre la story `components-qualification-distribution--default` en [Storybook](../demos-storybook.mdx).
