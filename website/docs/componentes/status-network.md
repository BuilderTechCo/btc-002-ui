---
title: 'StatusNetwork'
sidebar_label: 'StatusNetwork'
---

# StatusNetwork

Indicador compacto de estado de red o servicio con punto de color y texto.

## Cuándo usarlo

Para mostrar el estado de disponibilidad de un servicio, entorno o integración: páginas de estado, cabeceras de dashboards, listas de monitores.

## Cuándo evitarlo

Para notificar cambios de estado al usuario de forma temporal: usa `Toast`. Para errores que requieren acción o recuperación: usa `Alert` o `ErrorState`.

## Importación

```tsx
import { StatusNetwork } from '@buildertechco/ui';
```

**Archivo**: `src/components/status-network/status-network.types.ts`

```tsx
type StatusNetworkStatus =
  'operational' | 'degraded' | 'outage' | 'maintenance';

type StatusNetworkSize = 'sm' | 'md';

interface StatusNetworkProps extends HTMLAttributes<HTMLDivElement> {
  status?: StatusNetworkStatus; // default: "operational"
  title?: string;
  message?: string;
  size?: StatusNetworkSize; // default: "md"
}
```

- `status` conserva su semántica de dominio (el glosario no lo sustituye por `tone`): cada estado mapea su color — operational→`success`, degraded→`warning`, outage→`danger`, maintenance→`info`.
- Sin `title`, se muestra el título por defecto del estado: «Operacional», «Rendimiento degradado», «Interrupción» o «Mantenimiento».
- El punto de estado usa la paleta coherente con `Toast`: `bg-btc-success` (operational), `bg-btc-warning` (degraded), `bg-btc-error` (outage) y `bg-btc-info` (maintenance).
- El punto es decorativo (`aria-hidden`); la información la transmite el texto.
- `message` es opcional y se renderiza como texto secundario bajo el título.
- La escala aplicable de `size` es `sm | md` (el glosario `xs–xl` no aplica a este indicador).

```tsx
<StatusNetwork status="operational" message="Todos los sistemas funcionan con normalidad." />
<StatusNetwork status="outage" title="API caída" message="Estamos trabajando para restablecer el servicio." />
```

## Accesibilidad

- El componente usa `role="status"` para que los lectores de pantalla anuncien el estado de forma educada.
- El color del punto no es el único medio de comunicación: el título textual expresa el estado.
- Acepta las props ARIA del elemento raíz (por ejemplo `aria-live`).
- El panel de axe de la story permite comprobar contraste, roles y nombres accesibles.

## Comportamiento responsive

- Layout `inline-flex` con `gap-btc-2`: el componente se adapta al ancho disponible y no fuerza saltos de línea.
- `size="sm"` reduce la tipografía del título (`text-btc-caption`); `size="md"` usa `text-btc-control`.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-status-network` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
