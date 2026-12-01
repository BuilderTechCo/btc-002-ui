---
title: Icon
sidebar_label: Icon
---

# Icon

Wrapper semántico sobre `lucide-react`, exportado desde el barrel raíz. Es la única forma admitida de iconos en el paquete.

## Cuándo usarlo

- Para iconos informativos dentro de botones, campos, estados vacíos y navegación.
- Cuando necesitas un tamaño o trazo de la escala `btc-*`.

## Cuándo evitarlo

- Para ilustraciones complejas: usa una imagen con texto alternativo.
- Para iconos decorativos sin valor: usa `decorative` y omite `aria-label`.

## Importación

```tsx
import { Icon } from '@buildertechco/ui';
```

## API pública

```tsx
interface IconProps {
  name: IconName;
  category?: 'nav' | 'action' | 'status' | 'empty';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string; // rol btc-*
  decorative?: boolean;
  'aria-label'?: string;
  className?: string;
}
```

| Prop         | Default | Notas                                |
| :----------- | :------ | :----------------------------------- |
| `name`       | —       | Nombre del icono Lucide              |
| `category`   | `nav`   | Agrupa iconos por intención          |
| `size`       | `md`    | De 14px (`xs`) a 24px (`xl`)         |
| `decorative` | `false` | Si es `true`, se marca `aria-hidden` |

Los tipos `IconName`, `IconCategory`, `IconSize` e `IconProps` se exportan desde `@buildertechco/ui`.

## Ejemplo

```tsx
<Button iconStart="plus" iconStartCategory="action">
  Nuevo prospecto
</Button>

<Icon name="alert-circle" category="status" color="text-btc-error" aria-label="Error" />
```

## Accesibilidad

- Icono informativo: `aria-label` descriptivo.
- Icono decorativo: `decorative` o `aria-hidden="true"` y `focusable="false"`.
- El tamaño mínimo táctil lo aporta el control contenedor, no el icono.

## Accesibilidad

- El componente se apoya en elementos HTML nativos y acepta las props ARIA del elemento raíz.
- El foco visible usa los tokens `--btc-focus-ring-*`; no lo elimines sin alternativa equivalente.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración

Icon no tiene story propia: se muestra dentro de las stories de `Button`, `TextField`, `Badge`, `NavLink` y `EmptyState` en [Storybook](../demos-storybook.mdx).

## Seguridad

Los nombres de icono se resuelven contra un mapa estático de `lucide-react`; el fallback dinámico solo consulta ese mapa (no evalúa el texto ni accede a red). Un nombre desconocido renderiza un marcador accesible, nunca HTML arbitrario.
