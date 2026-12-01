---
title: 'NavLink'
sidebar_label: 'NavLink'
---

# NavLink

Enlace de navegación con estado activo, icono y badge opcional. Usa el vocabulario canónico del glosario v1.0.0: `icon` para un icono, `badgeTone` para el tono del badge y `align` con `start/center/end`.

## Cuándo usarlo

Menús laterales, navegación principal y migas de pan.

## Cuándo evitarlo

Para acciones que no cambian de ruta: usa `Button`.

## Importación

```tsx
import { NavLink } from '@buildertechco/ui';
```

**Archivo**: `src/components/nav-link/nav-link.types.ts`

```tsx
type NavLinkBadgeTone = 'brand' | 'success' | 'warning' | 'danger' | 'info';
type NavLinkAlign = 'start' | 'center' | 'end';
type NavLinkPadding = 'sm' | 'md' | 'lg';

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  icon?: string;
  iconCategory?: 'nav' | 'action' | 'status' | 'empty';
  badge?: string | number;
  badgeTone?: NavLinkBadgeTone; // default: "brand"
  active?: boolean; // default: false
  disabled?: boolean; // default: false
  align?: NavLinkAlign; // default: "start"
  padding?: NavLinkPadding; // default: "md"
}
```

### Equivalencias del glosario v1.0.0

| Antes                    | Ahora                |
| ------------------------ | -------------------- |
| `leftIcon`               | `icon`               |
| `badgeVariant="default"` | `badgeTone="brand"`  |
| `badgeVariant="error"`   | `badgeTone="danger"` |
| `align="left"`           | `align="start"`      |

- **No detecta la ruta automáticamente**: la app debe pasar `active`.
- `active` añade `aria-current="page"` y los estilos de estado activo.
- `disabled` añade `aria-disabled`, quita del tab order y cancela la navegación.
- Un badge numérico anuncia la cantidad (`aria-label="N notificaciones"`).

```tsx
<NavLink
  href='/dashboard'
  icon='dashboard'
  badge={3}
  badgeTone='success'
  active={pathname === '/dashboard'}
>
  Dashboard
</NavLink>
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

Abre la story `components-navlink` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
