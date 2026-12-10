---
title: 'CopyButton'
sidebar_label: 'CopyButton'
---

# CopyButton

Copiar texto al portapapeles y confirmar el resultado de forma accesible.

## Cuándo usarlo

IDs, enlaces, comandos y valores que el usuario necesita reutilizar.

## Cuándo evitarlo

Para acciones destructivas o navegación.

## Importación

```tsx
import { CopyButton } from '@buildertechco/ui';
```

**Archivo**: `src/components/copy-button/copy-button.tsx`

```tsx
interface CopyButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'onCopy'
> {
  text: string;
  'aria-label'?: string; // default: "Copiar al portapapeles"
  successText?: string; // default: "¡Copiado!"
  defaultText?: string; // default: "Copiar"
  icon?: string; // default: "copy"
  successIcon?: string; // default: "check"
  feedbackDuration?: number; // default: 2000 ms
  variant?: 'ghost' | 'outline' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  errorText?: string; // default: "¡Error al copiar!"
  errorIcon?: string; // default: "close"
  errorDuration?: number; // default: 3000 ms
  onCopy?: (success: boolean) => void;
  onError?: (error: Error) => void;
}
```

- Usa `navigator.clipboard.writeText`.
- `aria-label` **fijo** ("Copiar al portapapeles"); no cambia al estado success (WCAG: nombre accesible = acción, no estado).
- `successText` se muestra visualmente al copiar; el botón se deshabilita mientras tanto.
- `onCopy(success)` se invoca tras el intento.
- Si el portapapeles rechaza la copia, muestra `errorText` con `errorIcon` y estilos de error durante `errorDuration` (el botón sigue operativo para reintentar); `onError(error)` se invoca además de `onCopy(false)`.

```tsx
<CopyButton
  text={apiKey}
  defaultText='Copiar API key'
  onCopy={(ok) => !ok && notifyError()}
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

Abre la story `components-copy-button` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
