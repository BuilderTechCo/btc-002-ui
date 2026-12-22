---
title: 'Alert'
sidebar_label: 'Alert'
---

# Alert

Alerta en línea para mensajes contextuales dentro del contenido.

## Cuándo usarlo

Para mensajes persistentes ligados a una sección: validaciones de formulario, avisos de estado, errores recuperables.

## Cuándo evitarlo

Para notificaciones temporales y no bloqueantes: usa `Toast`. Para estados de vacío o error de página completa: usa `EmptyState` o `ErrorState`.

## Importación

```tsx
import { Alert } from '@buildertechco/ui';
```

**Archivo**: `src/components/alert/alert.types.ts`

```tsx
type AlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

interface AlertActionProps {
  label: string;
  onClick: () => void;
}

interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: AlertTone; // default: "neutral"
  title?: ReactNode;
  children?: ReactNode;
  dismissible?: boolean; // default: false
  onDismiss?: () => void;
  dismissLabel?: string; // default: "Cerrar alerta"
  action?: AlertActionProps;
}
```

- `tone="danger"` y `tone="warning"` usan `role="alert"`; el resto usa `role="status"`.
- La paleta es coherente con `Toast`: fondo `bg-btc-{info|success|warning|error}-bg`, texto del icono `text-btc-{...}` y borde `border-btc-{...}/20`; el tono `neutral` usa `bg-btc-surface`.
- `dismissible` muestra el botón de cierre (`aria-label={dismissLabel}`, por defecto `"Cerrar alerta"`) con target mínimo de 24×24 CSS px (WCAG 2.5.8 AA); el componente no se oculta solo: `onDismiss` deja que la app desmonte la alerta.
- `action` se renderiza como botón subrayado, igual que la acción de `Toast`.
- El icono por tono usa los nombres válidos de `icon.types.ts` (`info`, `checkCircle`, `alertTriangle`, `alertCircle`) y es decorativo.

### Migración de vocabulario

- `variant="default"` → `tone="neutral"`; `variant="error"` → `tone="danger"`. Los demás valores se renombran 1:1 (`info`, `success`, `warning`).
- `closeAriaLabel` → `dismissLabel` (glosario: sufijo `*Label`, sin "Aria").

```tsx
<Alert tone="success" title="Operación completada">
  Los 3 documentos se firmaron sin errores.
</Alert>

<Alert
  tone="warning"
  dismissible
  dismissLabel="Descartar aviso"
  onDismiss={() => setOpen(false)}
  title="Espacio de almacenamiento bajo"
>
  Te queda menos del 10 % de espacio en disco.
</Alert>
```

## Accesibilidad

- `role="alert"` (danger/warning) anuncia el contenido de forma assertiva; `role="status"` (resto) lo hace de forma educada.
- El botón de cierre tiene `aria-label={dismissLabel}` (por defecto `"Cerrar alerta"`) y el icono es `aria-hidden`.
- La acción y el cierre usan el patrón de foco visible con tokens `--btc-focus-ring-*`.
- El panel de axe de la story permite comprobar contraste (la paleta es la misma que ya pasó axe en `Toast`), roles y nombres accesibles.

## Comportamiento responsive

- La alerta ocupa el ancho disponible (`w-full`) y envuelve el texto; el ancho del contenedor es responsabilidad de la app consumidora.
- Los tamaños y espaciados provienen de las escalas `btc-*` en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-alert` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
