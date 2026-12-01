---
title: 'ThemeToggle'
sidebar_label: 'ThemeToggle'
---

# ThemeToggle

Alternar entre tema claro y oscuro con persistencia.

## Cuándo usarlo

Cabeceras y ajustes cuando la app necesita control de tema.

## Cuándo evitarlo

Si la app fija el tema por política de marca.

## Importación

```tsx
import { ThemeToggle } from '@buildertechco/ui';
```

**Archivo**: `src/components/theme-toggle/theme-toggle.tsx`

```tsx
type Theme = 'light' | 'dark' | 'system';

interface ThemeToggleProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'value' | 'defaultValue'
> {
  themes?: Theme[]; // default: ["light", "dark", "system"]
  value?: Theme;
  defaultValue?: Theme; // default: "system"
  onChange?: (theme: Theme) => void;
  variant?: 'button' | 'dropdown';
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  className?: string;
}
```

- Aplica `data-theme` en `<html>` y persiste en `localStorage` con la clave `btc-theme`.
- `system` resuelve `prefers-color-scheme` y escucha cambios.
- En `variant="dropdown"` usa `DropdownMenu`.
- Antes de montar renderiza un botón deshabilitado para evitar mismatch de hidratación.

> `Theme` se exporta desde el barrel principal y también desde el subpath `@buildertechco/ui/theme-toggle`.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-theme-toggle` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.

## API canónica (v1.0.0)

- `options?: ThemeOption[]` · `placement?: 'start'|'end'`. Los alias `themes` y `variant` quedan deprecados.
