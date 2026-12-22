---
title: 'LinkButton'
sidebar_label: 'LinkButton'
---

# LinkButton

Enlace con apariencia de botón: reutiliza el mapa de variantes y tamaños de `Button` sobre un `<a>` nativo.

## Cuándo usarlo

Cuando la acción principal es una **navegación o descarga** (href) pero necesitas la jerarquía visual de un botón: llamadas a "ver detalle", enlaces a documentación, descargas de recursos.

## Cuándo evitarlo

- Para acciones que no navegan (submit, eliminar, abrir un diálogo): usa `Button`.
- Para navegación persistente de menús o migas de pan: usa `NavLink` o `Breadcrumbs`.

## Importación

```tsx
import { LinkButton } from '@buildertechco/ui';
```

**Archivo**: `src/components/link-button/link-button.tsx`

```tsx
type LinkButtonVariant =
  | 'primary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-outline'
  | 'info'
  | 'info-outline';

type LinkButtonSize = 'sm' | 'md' | 'lg';

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkButtonVariant; // default: "primary"
  size?: LinkButtonSize; // default: "md"
  leftIcon?: string;
  leftIconCategory?: 'nav' | 'action' | 'status' | 'empty';
  rightIcon?: string;
  rightIconCategory?: 'nav' | 'action' | 'status' | 'empty';
  fullWidth?: boolean; // default: false
  external?: boolean; // default: false
}
```

- Las clases de variante y tamaño son **idénticas** a las de `Button`, por lo que ambos componentes conviven visualmente en una misma barra de acciones.
- `external` aplica `target="_blank"` y `rel="noopener noreferrer"`; si pasas tus propios `target`/`rel`, prevalecen los tuyos.
- Los iconos usan el mismo componente `Icon` y tamaños que `Button` (`xs` en `sm`, `sm` en `md`, `md` en `lg`).

```tsx
<LinkButton href="/informes/2026" variant="outline" leftIcon="download">
  Descargar informe
</LinkButton>

<LinkButton href="https://docs.example.com" external rightIcon="externalLink">
  Documentación externa
</LinkButton>
```

## Accesibilidad

- Renderiza un `<a>` nativo: el foco, `Enter` y los lectores de pantalla lo tratan como un enlace, no como un botón. Etiqueta el destino con claridad ("Ver informe", no "Continuar").
- Con `disabled`, conserva el rol de enlace, declara `aria-disabled`, sale del orden de Tab y bloquea la activación por teclado o puntero.
- El foco visible usa el patrón de `Button` (`--btc-focus-ring-*`); no lo elimines sin alternativa equivalente.
- Los iconos son decorativos (`aria-hidden="true"`); el nombre accesible viene del texto.
- El panel de axe de la story correspondiente permite comprobar contraste, nombres accesibles y estado de foco.

## Comportamiento responsive

- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`; cuando el componente lo necesita, usa utilidades responsive de Tailwind (`sm:`).
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.
- El layout del contenedor es responsabilidad de la app consumidora; el componente se adapta al ancho disponible.

## Demostración interactiva

Abre la story `components-link-button` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
