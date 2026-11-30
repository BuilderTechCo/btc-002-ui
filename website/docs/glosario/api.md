---
title: 'Glosario de API — @buildertechco/ui v1.0.0'
sidebar_label: 'Glosario de API — @buildertechco/ui v1.0.0'
---

# Glosario de API — @buildertechco/ui v1.0.0

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

Vocabulario propio de la API de los componentes. Sustituye mezclas de `variant`, `position`, `leftIcon` y etiquetas de aria adaptadas. **Este glosario manda sobre los nombres heredados** del paquete 0.3.2. <!-- VOCAB-LEGACY -->

## Hacer

- Usar **`tone`** para color semántico: `brand`, `neutral`, `success`, `warning`, `danger`, `info`.
- Usar **`emphasis`** para peso visual: `strong`, `soft`, `outline`, `quiet`.
- Usar booleanos **`raised`**, **`bordered`**, **`striped`** para relieve y borde.
- Usar **`kind`** cuando el tipo estructural cambia el componente (LoadingState, Skeleton, ErrorState).
- Usar **`size`** con `xs sm md lg xl`; `full` solo en Dialog e Image.
- Usar **`density`** en tablas: `compact`, `regular`, `relaxed`.
- Usar **`icon`** (uno) o **`iconStart` / `iconEnd`** (dos).
- Usar **`dismissible` + `onDismiss` + `dismissLabel`** para cerrar.
- Conservar **`removable` + `onRemove`** y añadir **`removeLabel`**.
- Usar **`placement`** para posición: `top`, `bottom`, `start`, `end`, `top-start`…
- Usar **`align`** solo para alineación del contenido: `start`, `center`, `end`.
- Usar **`invalid`** (boolean) para validación.
- Usar sufijo **`*Label`** sin "Aria" en textos de apoyo.
- Usar **`radius`** con la escala del DS: `none`, `xs`, `md`, `full`.
- Mantener términos universales: `disabled`, `loading`, `orientation`, `children`, `placeholder`, `onXChange`.

## Evitar

- No usar `variant` para color ni para peso: separa `tone` y `emphasis`.
- No usar `leftIcon` / `rightIcon`: usa `iconStart` / `iconEnd`. <!-- VOCAB-LEGACY -->
- No usar `closeAriaLabel`: usa `dismissLabel`. <!-- VOCAB-LEGACY -->
- No usar `side` ni `align` para posición: usa `placement`.
- No usar `error` como tono: usa `tone="danger"` e `invalid` para validación. <!-- VOCAB-LEGACY -->
- No usar `tonal`, `elevated`, `plain` ni `ghost` como valores de API. <!-- VOCAB-LEGACY -->
- No llamar `Chip` a nada: sus capacidades viven en Badge. <!-- VOCAB-LEGACY -->

## Vocabulario canónico

| Concepto         | Prop                                       | Valores                                                    |
| ---------------- | ------------------------------------------ | ---------------------------------------------------------- |
| Color semántico  | `tone`                                     | `brand`, `neutral`, `success`, `warning`, `danger`, `info` |
| Peso visual      | `emphasis`                                 | `strong`, `soft`, `outline`, `quiet`                       |
| Relieve          | `raised`                                   | boolean                                                    |
| Borde            | `bordered`                                 | boolean                                                    |
| Rayas            | `striped`                                  | boolean                                                    |
| Tipo estructural | `kind`                                     | valores de cada componente                                 |
| Tamaño           | `size`                                     | `xs`, `sm`, `md`, `lg`, `xl` (`full` solo Dialog/Image)    |
| Densidad         | `density`                                  | `compact`, `regular`, `relaxed`                            |
| Icono            | `icon` / `iconStart` + `iconEnd`           | nombre del icono                                           |
| Cierre           | `dismissible`, `onDismiss`, `dismissLabel` | —                                                          |
| Quitar dato      | `removable`, `onRemove`, `removeLabel`     | —                                                          |
| Posición         | `placement`                                | `top`, `bottom`, `start`, `end`, combinaciones             |
| Alineación       | `align`                                    | `start`, `center`, `end`                                   |
| Validación       | `invalid`                                  | boolean                                                    |
| Forma            | `radius`                                   | `none`, `xs`, `md`, `full`                                 |

## Tabla de equivalencias <!-- VOCAB-LEGACY -->

Estas equivalencias son el único lugar legítimo donde aparecen las etiquetas heredadas. <!-- VOCAB-LEGACY -->

| Antes                                                         | Ahora                                      | Nota <!-- VOCAB-LEGACY -->                                 |
| ------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------- |
| `variant` (Badge/Toast), `primary`, `default`, `error`        | `tone`                                     | `error` → `danger`                                         | <!-- VOCAB-LEGACY --> |
| `variant: primary/outline/ghost`                              | `emphasis: strong/outline/quiet`           | `ghost` → `quiet`                                          | <!-- VOCAB-LEGACY --> |
| `elevated`, `outlined`, `striped`, `bordered`                 | `raised`, `bordered`, `striped`            | booleanos                                                  | <!-- VOCAB-LEGACY --> |
| `variant` en LoadingState/Skeleton/ErrorState                 | `kind`                                     | —                                                          |
| `size` de 3 valores                                           | `size` xs–xl                               | —                                                          |
| `size` en Table                                               | `density`                                  | —                                                          |
| `leftIcon` / `rightIcon`, `icon`                              | `icon` o `iconStart` / `iconEnd`           | un solo tipo                                               | <!-- VOCAB-LEGACY --> |
| `onClose`, `onDismiss`, `dismissible`, `closeAriaLabel`       | `dismissible`, `onDismiss`, `dismissLabel` | —                                                          | <!-- VOCAB-LEGACY --> |
| `removable`, `onRemove`                                       | se mantienen + `removeLabel`               | —                                                          |
| Toast `position`, DropdownMenu `side`+`align`, Dialog `align` | `placement`                                | —                                                          |
| `align` left/center/right                                     | `align` start/center/end                   | solo contenido                                             |
| `error` (boolean)                                             | `invalid`                                  | —                                                          | <!-- VOCAB-LEGACY --> |
| `closeAriaLabel`, `retryLabel`                                | sufijo `*Label`                            | sin "Aria"                                                 | <!-- VOCAB-LEGACY --> |
| (nuevo)                                                       | `radius`                                   | `none`, `xs`, `md`, `full`                                 |
| `className` (consumidor)                                      | `className`                                | string · clase adicional aplicada a la raíz del componente |

### Por componente <!-- VOCAB-LEGACY -->

| Componente         | Equivalencia <!-- VOCAB-LEGACY -->                                                                                                                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Button             | `primary` → `tone=brand` + `emphasis=strong`; `outline` → `emphasis=outline`; `ghost` → `emphasis=quiet`; `danger`/`info` → su `tone` + `strong`; `danger-outline`/`info-outline` → su `tone` + `outline`. Nuevos: `emphasis=soft` (antes "tonal") y `raised` (antes "elevated"). "flat" es el default; "plain" se elimina por redundante con `quiet`. | <!-- VOCAB-LEGACY --> |
| Badge              | `default` → `tone=neutral`; `error` → `tone=danger`; `outline` → `emphasis=outline`. Gana `xs`, `xl`, `disabled`, `icon`, `removable`/`onRemove`/`removeLabel`. `NavLink.badgeVariant` → `badgeTone`.                                                                                                                                                  | <!-- VOCAB-LEGACY --> |
| Card               | `variant` → `raised` + `bordered`; "Horizontal" → `orientation`.                                                                                                                                                                                                                                                                                       |
| Table              | `variant` → `striped` + `bordered`; `size` → `density`; nuevo `TableFooter`.                                                                                                                                                                                                                                                                           |
| Separator          | `variant` de línea → `stroke` (`solid`, `dashed`, `dotted`); `thick` → `size`; texto visible en `children`.                                                                                                                                                                                                                                            |
| Toast / ErrorState | `variant` → `tone`; ErrorState `default/inline/toast` → `kind`; Toast `position` → `placement`; `onClose` → `onDismiss`.                                                                                                                                                                                                                               | <!-- VOCAB-LEGACY --> |
| TextField / Select | `variant default/filled/outline` → `appearance`.                                                                                                                                                                                                                                                                                                       | <!-- VOCAB-LEGACY --> |

## Decisiones de forma (D1)

- Avatar de persona → `radius="full"`.
- Avatar de organización → `radius="md"`.
- Image `rounded` → `md`; Image `circle` → `full`.
- Chip no existe: Badge absorbe sus capacidades. <!-- VOCAB-LEGACY -->
- Typographic: categoría con tres componentes — Heading, Paragraph y Text — sobre tokens tipográficos existentes. No se usan etiquetas HTML planas con atributos del DS (ADR-007).
- Accordion: compuesto directo, sin `Collapse` aparte.
- Sidebar: compuesto sin persistencia (la persiste la app).
- Pagination: solo presentacional (`page`, `total`, `onChange`).
- Breadcrumbs: fino, sobre enlaces + Separator.

## Vocabulario de Widgets (familia 3e)

| Prop            | Valores                                                                          | Uso                                                                                                             |
| --------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `goodWhen`      | `up` · `down`                                                                    | Dirección favorable del cambio en un KPI; default `up`. El `tone` del delta se deriva de `change` y `goodWhen`. |
| `kind` (widget) | `widget` · `kpi` · `chart` · `queue` · `list` · `table` · `timeline` · `summary` | Patrón que documenta la ficha.                                                                                  |
| `kind` (KPI)    | `basic` · `goal` · `trend` · `compare` · `breakdown`                             | Tipo de indicador.                                                                                              |
| `span`          | `1` · `2` · `3` · `4`                                                            | Columnas ocupadas en la rejilla de widgets.                                                                     |
| `stale`         | boolean                                                                          | Marca un dato desactualizado; se acompaña de «Actualizado hace N min».                                          |

### `goodWhen` — Hacer / Evitar

- **Hacer:** derivar el `tone` del delta de la dirección y `goodWhen`: `success` si coincide, `danger` si no, `neutral` si no hay cambio. Ejemplo: costo por lead con `goodWhen="down"` que sube → `danger`.
- **Evitar:** fijar el color del delta por el signo del número sin considerar `goodWhen`; usar coral como color de serie o de estado.

### `kind` de widget — Hacer / Evitar

- **Hacer:** elegir el patrón mínimo que comunica el dato (KPI, embudo, cola, lista, tabla, línea de tiempo, resumen) y declararlo en la ficha.
- **Evitar:** crear un componente nuevo para cada métrica; documentar un widget de estado de servicios (`api`/`worker`) dentro del DS, porque es de operación y queda fuera.

## LinkButton

Enlace con apariencia de botón: conserva `href` real y aplica `tone`, `emphasis`, `size`, `iconStart`/`iconEnd`, `label` (texto visible, alternativa a `children`) y `className`. Por defecto en los pies de Widget: `tone=brand · emphasis=soft`. Es un enlace, no un `button`; no simula navegación.

## BackButton

Acción "Volver" accesible: `history.back()` con `fallbackHref`, o `href` real. Equivalencias del paquete 0.3.2: `variant="ghost|outline"` → `emphasis="quiet|outline"` <!-- VOCAB-LEGACY -->; `icon="chevronLeft"` → `icon="arrow-left"`; `onClick` → `onNavigate`. Siempre con icono `aria-hidden`, texto visible y `className` (string, clase adicional del consumidor).

## Componentes añadidos (fichas 44–50)

- **LinkButton:** enlace con `href` real; `tone`, `emphasis`, `size`, `iconStart`/`iconEnd`, `label`, `className`. Sin fondo ni subrayado en pies de Widget.
- **BackButton:** `variant="ghost|outline"` → `emphasis="quiet|outline"`; `chevronLeft` → `arrow-left`; `onClick` → `onNavigate`. <!-- VOCAB-LEGACY -->
- **CopyButton:** `variant` → `emphasis`; `leftIcon` → `icon`; `aria-label` → `label`. <!-- VOCAB-LEGACY -->
- **NavLink:** `leftIcon` → `icon`; `badgeVariant` → `badgeTone`; `align="left"` → `align="start"`. <!-- VOCAB-LEGACY -->
- **ThemeToggle:** es un _menu button_ APG con opciones `menuitemradio`; no es `select` ni campo de formulario. Se eliminan `variant` y `themes` en favor de `options` <!-- VOCAB-LEGACY -->; `showLabels` → `showLabel`. <!-- VOCAB-LEGACY -->
- **Skeleton:** `variant` → `kind`. <!-- VOCAB-LEGACY -->
- **LoadingState:** `variant` → `kind`; `text` → `label`. <!-- VOCAB-LEGACY -->
- **DropdownMenu:** `align` → `placement`; `side="left|right"` → `side="start|end"`. <!-- VOCAB-LEGACY -->
- **ErrorState:** `variant` → `kind`; `leftIcon` → `icon`. <!-- VOCAB-LEGACY -->

- **Label:** `helpText` → `hint`; `error` → `invalid`. `htmlFor` y `required` se conservan; `className` (string, clase adicional del consumidor). <!-- VOCAB-LEGACY -->

## Términos de Widgets (dirigidos por datos)

| Término    | Valor                                                                            | Uso                                                                                |
| ---------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `goodWhen` | `up` · `down`                                                                    | Dirección favorable del cambio; deriva el tono del delta.                          |
| `kind`     | `widget` · `kpi` · `chart` · `queue` · `list` · `table` · `timeline` · `summary` | Patrón del widget.                                                                 |
| `stages`   | array                                                                            | Etapas del embudo; el componente no codifica nombres.                              |
| `levels`   | array                                                                            | Niveles de calificación; pendientes de definir, el componente no codifica nombres. |
| `days`     | number                                                                           | Umbral de días sin actividad; pendiente de definir.                                |

- **`stages` — Hacer/Evitar:** recibir etapas en orden con conteo y calcular el `%` de paso entre consecutivas. Evitar fijar nombres de etapas en la anatomía, la API o el código.
- **`levels` — Hacer/Evitar:** recibir niveles con su conteo y distinguirlos con etiqueta directa, posición o patrón si superan 4. Evitar codificar niveles provisionales como definitivos.
- **`days` — Hacer/Evitar:** recibir el umbral como parámetro y mostrarlo en el encabezado. Evitar fijar `7` como valor del componente.
- **Sin dependencia del color:** si `stages` o `levels` superan 4 elementos, usar etiquetas directas, patrón o posición además de los 4 tonos `btc-chart-*`.

## Forma de opción compartida

Select, DropdownMenu y ThemeToggle usan la misma forma de opción: `value` (string), `label` (obligatorio), `iconStart` / `iconEnd` con sus categorías de icono existentes, `className` y `disabled`.

- **Hacer:** reservar espacio para el indicador de selección (check + texto accesible, `aria-selected`/`aria-checked`) sin consumir `iconEnd`; el estado nunca depende solo del color.
- **Evitar:** `iconLeft`, `iconRight`, `leftIcon`, `rightIcon` ni `customClass`. <!-- VOCAB-LEGACY -->
- Select con iconos por opción: patrón _select-only combobox_ (`role="combobox"` + `role="listbox"`, WAI-ARIA APG) y `<select>` oculto con `name`/`value` para formularios.

## Regla de callbacks

- Acciones con forma de botón: `onClick`.
- Valores de entrada: `onChange(value)` o `onChange(checked)` — reciben el valor, nunca el evento.
- Apertura: `onOpenChange(open)`.
- Cierre: `onDismiss`.
- Quitar un dato: `onRemove`.

`appearance` queda reservado a campos de formulario; las superficies usan `emphasis`. `showBack` de ErrorPage es una excepción documentada (control «Volver»).
