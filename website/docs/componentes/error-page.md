---
title: 'ErrorPage'
sidebar_label: 'ErrorPage'
---

# ErrorPage

Pantalla de error a nivel de página con código, mensaje y acción.

## Cuándo usarlo

404, 403, 500 y estados de mantenimiento.

## Cuándo evitarlo

Para errores locales dentro de un componente: usa `ErrorState`.

## Importación

```tsx
import { ErrorPage } from '@buildertechco/ui';
```

**Archivo**: `src/components/error-page/error-page.tsx`

```tsx
type ErrorPageCode = 401 | 403 | 404 | 500 | 503 | 'maintenance' | 'offline';

interface ErrorPageProps extends HTMLAttributes<HTMLDivElement> {
  code: ErrorPageCode;
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
    href?: string; // reservado: no implementado
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    href?: string; // reservado: no implementado
  };
  showBackButton?: boolean;
  onBack?: () => void;
  centered?: boolean;
}
```

- `action` y `secondaryAction` renderizan `<Button>`, no enlaces. `href` está en el tipo pero **no se usa**.
- Para navegación, pasa `onClick` con el router de la app.
- `showBack` añade `BackButton`; `onBack` se delega.

```tsx
<ErrorPage
  code={404}
  action={{ label: 'Ir al inicio', onClick: () => router.push('/') }}
  secondaryAction={{ label: 'Contactar soporte', onClick: openSupport }}
  showBackButton
/>
```

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-error-page` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `showBack` sustituye a `showBackButton`.
