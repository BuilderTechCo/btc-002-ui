---
title: 'DownloadButton'
sidebar_label: 'DownloadButton'
---

# DownloadButton

Enlace de descarga (`<a download>`) con apariencia y comportamiento de `Button`.

## Cuándo usarlo

Para descargar recursos directamente: planos, informes, facturas, plantillas.

## Cuándo evitarlo

Para navegación entre páginas: usa `LinkButton` o un `<a>` normal. Para descargas que requieren autenticación o generación en el servidor, deja la lógica en la app y usa este componente con la URL final.

## Importación

```tsx
import { DownloadButton } from '@buildertechco/ui';
```

**Archivo**: `src/components/download-button/download-button.types.ts`

```tsx
type DownloadButtonEmphasis = 'strong' | 'outline' | 'quiet';

type DownloadButtonSize = 'sm' | 'md' | 'lg';

interface DownloadButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  download?: string | boolean; // default: true (nombre original del recurso)
  emphasis?: DownloadButtonEmphasis; // default: "outline"
  size?: DownloadButtonSize; // default: "md"
  iconStart?: string;
  iconEnd?: string;
  fullWidth?: boolean; // default: false
}
```

- `download={true}` (o sin prop) renderiza el atributo `download` vacío: el navegador usa el nombre original del recurso.
- `download="nombre.pdf"` sugiere un nombre de archivo; `download={false}` omite el atributo (navega en lugar de descargar).
- Sin `iconStart` ni `iconEnd`, se muestra el icono `download` (categoría `action`) al final; si se aporta `iconStart`, no se añade el icono por defecto.
- El peso visual usa el vocabulario del glosario con `tone="brand"` interno (el mapa de clases es una copia del de `Button` para coherencia visual exacta).
- `children` es la etiqueta del enlace.

### Migración de vocabulario

- `variant="primary"` → `emphasis="strong"`; `variant="ghost"` → `emphasis="quiet"`; `outline` se renombra 1:1.
- `leftIcon` → `iconStart`; `rightIcon` → `iconEnd` (glosario: no usar `leftIcon`/`rightIcon`).

```tsx
<DownloadButton href="/files/informe-proyecto.pdf">Descargar informe</DownloadButton>

<DownloadButton
  href="/files/informe-proyecto.pdf"
  emphasis="strong"
  iconStart="externalLink"
  download="informe-2024.pdf"
>
  Abrir y descargar
</DownloadButton>
```

## Accesibilidad

- Renderiza un `<a>` nativo con nombre accesible a partir de `children`.
- Los iconos son decorativos (`aria-hidden`).
- El foco visible usa el patrón de `Button` (`focus-visible:ring-btc-border-focus` con ring-offset); no lo elimines sin alternativa equivalente.
- El panel de axe de la story permite comprobar contraste, nombre accesible y estado de foco.

## Comportamiento responsive

- `fullWidth` aplica `w-full`; el ancho del contenedor es responsabilidad de la app consumidora.
- Los tamaños usan los tokens de botón (`h-btc-btn-*`, `px-btc-btn-px-*`) en `rem`/`clamp()`.
- La validación visual cubre 360, 768, 1024 y 1440 px en temas claro y oscuro.

## Demostración interactiva

Abre la story `components-download-button` en [Storybook](/docs/demos-storybook) para inspeccionar variantes, estados, controles y resultados de accesibilidad.
