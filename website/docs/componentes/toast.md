---
title: 'Toast'
sidebar_label: 'Toast'
---

# Toast

Notificación temporal y no bloqueante.

## Cuándo usarlo

Confirmaciones de guardado, copiado o errores leves.

## Cuándo evitarlo

Para decisiones que requieren respuesta del usuario: usa `Dialog`.

## Importación

```tsx
import { Toast } from '@buildertechco/ui';
```

**Archivo**: `src/components/toast/toast.tsx`

```tsx
type ToastVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  title?: string;
  message?: string;
  variant?: ToastVariant; // default: "default"
  duration?: number; // default: 5000 ms; 0 = sin auto-cierre
  action?: {
    label: string;
    onClick: () => void;
  };
  onClose?: (id: string) => void;
  dismissible?: boolean; // default: true
  variantStyle?: ToastStyle; // inyectado por el provider
}
```

- Usa un único contrato polite: `role="status"` con `aria-atomic="true"`; `status` ya implica `aria-live="polite"`, por lo que no se duplica `aria-live` ni se combina con `role="alert"`.
- El auto-cierre (5000 ms por defecto; `duration={0}` lo desactiva) se pausa mientras el puntero o el foco están dentro del toast y reanuda con el tiempo restante.
- El botón de cierre tiene `aria-label="Cerrar notificación"` y target mínimo de 24×24 CSS px (WCAG 2.5.8 AA).
- La acción se renderiza como un botón subrayado.
- Normalmente no se monta a mano: se usa `ToastProvider` + `useToast`.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-toast` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `tone` (`neutral|success|warning|danger|info`) · `placement` en `ToastProvider` · `onDismiss` · `dismissLabel`. Los aliases `variant`, `position` y `onClose` quedan deprecados.
