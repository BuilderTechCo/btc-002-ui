---
title: 'Sidebar'
sidebar_label: 'Sidebar'
---

# Sidebar

Contenedor de navegación lateral persistente: `<aside>` con `<nav>` interior, ancho tokenizado y estado colapsado.

## Cuándo usarlo

Navegación principal de la aplicación en vistas de escritorio, con enlaces `NavLink` y acciones secundarias al pie.

## Cuándo evitarlo

En móvil o pantallas estrechas: usa `Drawer` (diálogo lateral) que se superpone y se cierra. `Sidebar` ocupa espacio del layout de forma permanente.

## Importación

```tsx
import { Sidebar } from '@buildertechco/ui';
```

**Archivo**: `src/components/sidebar/sidebar.types.ts`

```tsx
import type { HTMLAttributes } from 'react';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Etiqueta accesible del nav interior (default: "Navegación lateral") */
  label?: string;

  /** Estado colapsado: aplica el ancho reducido tokenizado (default: false) */
  collapsed?: boolean;
}
```

- Renderiza `<aside>` con `<nav aria-label={label}>` interior; el contenido va dentro del nav.
- Ancho tokenizado: `w-btc-sidebar` expandido, `w-btc-sidebar-collapsed` con `collapsed`.
- Superficie `bg-btc-surface` con borde derecho `border-btc-border-default`, scroll propio (`overflow-y-auto`) y transición `transition-btc-colors duration-btc-base`.
- `h-full`: la altura la controla el contenedor de la app (normalmente el viewport en un layout flex).

```tsx
<Sidebar label='Menú principal'>
  <NavLink href='/dashboard' leftIcon='dashboard' active>
    Dashboard
  </NavLink>
  <NavLink href='/proyectos' leftIcon='components'>
    Proyectos
  </NavLink>
</Sidebar>
```

## Accesibilidad

- `<aside>` + `<nav aria-label>`: la región queda identificada y navegable; personaliza `label` cuando haya más de un nav en la página.
- El estado colapsado es solo visual; el contenido sigue accesible. Si colapsas a solo iconos, conserva el nombre accesible de cada enlace (tooltip o `aria-label`).
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- No se oculta automáticamente: en móvil la app debe cambiarlo por un `Drawer` o apilarlo; el componente no implementa ese cambio por sí mismo.
- El ancho viene de los tokens `--width-btc-sidebar(-collapsed)`; no acepta anchos arbitrarios.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-sidebar` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
