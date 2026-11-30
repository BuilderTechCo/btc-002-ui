---
title: 'Insumo para el traslado al repo oficial — v1.0.0'
sidebar_label: 'Insumo para el traslado al repo oficial — v1.0.0'
---

# Insumo para el traslado al repo oficial — v1.0.0

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->
> Último release oficial del paquete: **0.3.2**. Destino: **1.0.0**.
> Este documento es insumo, **no un plan de PRs**. No se proponen ramas, PRs ni calendario.

## 1. Cambios de API por componente

| Componente         | API antigua (0.3.2)              | API nueva (1.0.0)                                             | Rompe   | Alias deprecado propuesto     |
| ------------------ | -------------------------------- | ------------------------------------------------------------- | ------- | ----------------------------- |
| Button             | `variant=primary/outline/ghost`  | `tone=brand` + `emphasis=strong/outline/quiet`                | Sí      | `variant` → `tone`+`emphasis` | <!-- VOCAB-LEGACY --> |
| Button             | `elevated`                       | `raised`                                                      | Sí      | `elevated` → `raised`         | <!-- VOCAB-LEGACY --> |
| Button             | `plain`                          | eliminado (usa `quiet`)                                       | Sí      | `plain` → `quiet`             | <!-- VOCAB-LEGACY --> |
| Button             | `leftIcon`/`rightIcon`           | `iconStart`/`iconEnd`                                         | Sí      | mantener 1 versión            | <!-- VOCAB-LEGACY --> |
| Badge              | `variant=default/error/outline`  | `tone=neutral/danger`, `emphasis=outline`                     | Sí      | `variant` → `tone`+`emphasis` | <!-- VOCAB-LEGACY --> |
| Badge              | (Chip)                           | absorbido: `size xs–xl`, `icon`, `removable`, `disabled`      | Sí      | `Chip` → `Badge`              | <!-- VOCAB-LEGACY --> |
| NavLink            | `badgeVariant`                   | `badgeTone`                                                   | Sí      | `badgeVariant` → `badgeTone`  | <!-- VOCAB-LEGACY --> |
| Card               | `variant`, "Horizontal"          | `raised`, `bordered`, `orientation`                           | Sí      | `variant` → booleanos         |
| Table              | `variant`, `size`                | `striped`, `bordered`, `density`                              | Sí      | `size` → `density`            |
| Table              | —                                | `TableFooter` nuevo                                           | No      | —                             |
| Separator          | `variant` de línea, `thick`      | `stroke`, `size`                                              | Sí      | `variant` → `stroke`          |
| Separator          | texto por prop                   | `children`                                                    | Sí      | —                             |
| Toast              | `variant`, `position`, `onClose` | `tone`, `placement`, `dismissible`/`onDismiss`/`dismissLabel` | Sí      | `position` → `placement`      |
| ErrorState         | `variant` default/inline/toast   | `tone` + `kind`                                               | Sí      | `variant` → `kind`            |
| TextField / Select | `variant` default/filled/outline | `appearance`                                                  | Sí      | `variant` → `appearance`      |
| TextField          | `error` (boolean)                | `invalid`                                                     | Sí      | `error` → `invalid`           |
| Dialog             | `align`                          | `placement`                                                   | Sí      | `align` → `placement`         |
| DropdownMenu       | `side` + `align`                 | `placement`                                                   | Sí      | —                             |
| Todos              | `closeAriaLabel`, `retryLabel`   | `dismissLabel`, `retryLabel` (sufijo `*Label`)                | Sí      | sin "Aria"                    | <!-- VOCAB-LEGACY --> |
| Todos              | `size` 3 valores                 | `xs sm md lg xl` (`full` solo Dialog/Image)                   | Parcial | —                             |

Se mantienen sin cambio: `disabled`, `loading`, `orientation`, `children`, `placeholder`, `onXChange`.

## 2. Componentes nuevos y dependencias

| Componente            | Depende de                                                                                                                                                                                                                                                                       | Tokens                                                     |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| ButtonGroup           | Button                                                                                                                                                                                                                                                                           | `--btc-btn-*`, `--btc-space-2`                             |
| Avatar                | Image, Tipografía                                                                                                                                                                                                                                                                | `--btc-radius-full/md`, `--btc-bg-raised`                  |
| Image                 | —                                                                                                                                                                                                                                                                                | `--btc-radius-md/full`                                     |
| Heading               | tokens tipográficos                                                                                                                                                                                                                                                              | `--btc-text-h*-size/leading/weight`                        |
| Paragraph             | tokens tipográficos                                                                                                                                                                                                                                                              | `--btc-text-body-*/caption-*`                              |
| Text                  | tokens tipográficos                                                                                                                                                                                                                                                              | `--btc-text-control-*/caption-*/mono-*`                    |
| Accordion             | —                                                                                                                                                                                                                                                                                | `--btc-border-subtle`, `--btc-radius-md`                   |
| List                  | Switch (ya existente)                                                                                                                                                                                                                                                            | `--btc-space-*`, `--btc-border-subtle`                     |
| Separator             | —                                                                                                                                                                                                                                                                                | `--btc-border-subtle`, `--btc-radius-*`                    |
| Breadcrumbs           | Separator                                                                                                                                                                                                                                                                        | `--btc-text-secondary`, `--btc-border-*`                   |
| Pagination            | Button                                                                                                                                                                                                                                                                           | `--btc-btn-*`, `--btc-radius-md`                           |
| Pagination (API real) | 17 props: `currentPage`, `totalItems`, `itemsPerPage`, `totalPages`, `onPageChange`, `onPageSizeChange`, `pageSizeOptions`, `maxPageButtons`, `showItemsInfo`, `showPageSizeSelector`, `showFirstLastButtons`, `labels`, `isLoading`, `disabled`, `size`, `variant`, `className` | `size` y `variant` son legacy del paquete 0.3.2            |
| Sidebar               | NavLink, Button, Avatar                                                                                                                                                                                                                                                          | `--btc-layout-*`, `--btc-nav-active-bg`                    |
| Tooltip               | —                                                                                                                                                                                                                                                                                | `--btc-text-primary`, `--btc-radius-sm`, `--z-btc-tooltip` |

### Tokens añadidos o cambiados

- **Añadido:** `--btc-btn-size-xl: 3.5rem` (56 px). No existía en 0.3.2; `lg`=48 px y `space-16`=64 px no cubrían el tamaño `xl` del catálogo.
- Sin otros tokens nuevos: los 11 componentes nuevos se resuelven con roles existentes (justificación en `docs/especificaciones/ALTURAS-v1.0.0.md`).
- Radio canónico `md` 8 px; excepciones documentadas: swatch 2 px, nav activo 0 px, avatar persona `full`, avatar organización `md`, imagen `rounded=md`/`circle=full`.

## 3. Brechas del inventario del repo que esta documentación NO resuelve

Decisiones abiertas para el repo, no defects del DS:

1. **`forwardRef` ausente en 5 raíces.** La documentación define API y comportamiento, pero no la implementación de refs. Debe decidirse en el repo.
2. **`Toast` hoja interno.** Existe dentro del provider pero no se exporta como raíz del barrel. Esta documentación lo trata como componente; el repo debe decidir si lo expone.
3. **`DropdownMenuCompound`.** El catálogo pide un compuesto; aquí se documenta el contrato con `placement`, no la estructura de subcomponentes del repo.
4. **Motor de posicionamiento compartido (Tooltip / DropdownMenu).** `placement` unifica el vocabulario, pero el repositorio necesita un único motor de posicionamiento; no se implementa aquí.
5. **Índice del repo pendiente.** `docs/inventario-componentes.md` y `docs/brechas-catalogo-ui.md` no están en esta carpeta; la columna "repo" de `COBERTURA-v1.0.0.md` queda pendiente.

## 4. Notas de traslado

- El alcance de esta entrega es documentación; la verificación visual final queda registrada como pendiente en el plan.
- El gate de contraste lee `tokens.css` en vivo; al trasladar, conservar `test-contrast-gate` y `test-api-vocab` como regresiones obligatorias.
- El vocabulario canónico y sus equivalencias viven en `docs/glosario-api.md`; las equivalencias llevan marcador `VOCAB-LEGACY` y el linter estricto debe pasar en 0.
- Versión con único punto de verdad en `package.json`, propagada por `scripts/sync-version.mjs`.

## 5. Contrato de datos propuesto para Widgets (insumo de `@buildertech/packages/shared`)

Decisión abierta en el repo: estas formas son insumo documental, no tipos implementados. Los nombres de dominio son los descritos en la especificación (etapas Descubrir → Investigar → Calificar → Gestionar; vistas `/prospecting` y `/crm`; organización activa «BuilderTech»; worker de investigación en cola / en curso / fallida / desactualizado).

| Widget                     | Forma propuesta                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Widget (contenedor)        | `{ kind, span, size, period, organization, loading, retryLabel, stale }`                                              |
| KPI de etapa               | `{ kind, size, value, unit, format, change, changeLabel, target, goodWhen, period, loading, retryLabel, href }`       |
| Prospecting Funnel         | `{ stages: [{ id, label, count, rate }], organization }` con `id` en `descubrir · investigar · calificar · gestionar` |
| Research Queue             | `{ states: [{ id: 'queued' · 'running' · 'failed', count, retryLabel }], organization }`                              |
| To Qualify                 | `{ items: [{ company, score }], limit, href }`                                                                        |
| Top Prospects              | `{ items: [{ company, score, lastActivity }], limit, sort }`                                                          |
| Recent Activity            | `{ events: [{ company, action, relativeDate, absoluteDate }], limit }`                                                |
| Discovery Sources          | `{ sources: [{ label, share }], otherLabel, organization }`                                                           |
| Data Quality               | `{ fields: [{ field: 'name' · 'sector' · 'city' · 'contact', completeness }], threshold }`                            |
| Qualification Distribution | `{ levels: [{ level, count }], organization }`                                                                        |
| No Follow-up               | `{ items: [{ company, daysWithoutActivity }], days, href }`                                                           |
| Active Organization        | `{ organization: 'BuilderTech', members, companiesManaged }`                                                          |

Reglas compartidas para el paquete: un solo número protagonista por KPI, formatos es-CO, `goodWhen` por defecto `up`, sin `aria-live`, alternativa textual para cada gráfico y ninguna mezcla de organizaciones.

## 6. Ruptura de compatibilidad: ThemeToggle

`ThemeToggle` pasa a ser un _menu button_ APG con opciones `menuitemradio`; ya no es un control que cicla ni un campo de formulario.

- **Se eliminan:** `variant` (`button | dropdown`) y `themes` (`light | dark | system`).
- **Se añade:** `options?: ThemeOption[]` (por defecto Claro, Oscuro, Sistema) y `placement` (`start | end`).
- **Se mantiene:** `value`, `defaultValue` (`system`), `onChange`, `size`, `showLabels`, `disabled`, `label` y las props nativas del disparador.
- **Alias deprecados propuestos:** `showLabels` → `showLabel` en la documentación; `themes` → `options`; `variant` → sin reemplazo directo (el patrón es el menú). <!-- VOCAB-LEGACY -->
- **Dependencia:** usa la forma de opción compartida de `Select` y `DropdownMenu` (`value`, `label` obligatorio, `iconStart`/`iconEnd`, `className`, `disabled`).
- **Comportamiento a conservar:** persistencia en `localStorage` (`btc-theme`), `matchMedia` para «system», `data-theme` en la raíz y aplicación antes del primer pintado.

**Prospect Card** pertenece al grupo Datos, no a Widgets: es una tarjeta de una empresa prospecto (Card + Avatar de organización + Badge de estado + acción), con `radius="md"` en el Avatar y estado/puntaje recibidos como datos. Sus supuestos están en `docs/SUPUESTOS-DOMINIO.md`.

## 7. Compatibilidad por ficha (52)

Criterio: **genérico (paquete de UI)** si el componente puede renderizarse sin conocer empresas, etapas ni calificaciones; **de dominio (apps/web)** si necesita esos conceptos de BuilderTech Prospect. Widgets y Prospect Card son de dominio; Button, Card, Badge, TextField y los componentes de feedback son genéricos.

| Ficha                                                    | API antigua (0.3.2)                                                      | API nueva (1.0.0-draft)                          | Rompe         | Alias deprecado |
| -------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------ | ------------- | --------------- |
| Button (`boton`)                                         | `variant`, `leftIcon` → `tone`, `emphasis`, `iconStart`                  | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| TextField (`campo`)                                      | `variant` → `appearance`; `error` → `invalid`                            | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Select (`selector`)                                      | `variant` → `appearance`                                                 | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| TextArea (`area`)                                        | `variant` → `appearance`                                                 | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Checkbox (`casilla`)                                     | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Switch (`interruptor`)                                   | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Badge (`insignia`)                                       | `variant` → `tone`, `emphasis`                                           | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Tabs (`pestanas`)                                        | `variant` → `emphasis`                                                   | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Progress (`progreso`)                                    | `variant` → `kind`                                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Card (`tarjeta`)                                         | `variant`, `leftIcon` → `raised`, `bordered`, `iconStart`                | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Container (`widget`)                                     | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| KPI (`kpi`)                                              | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Prospecting Funnel (`embudo`)                            | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Research Queue (`cola-investigacion`)                    | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| To Qualify (`por-calificar`)                             | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Top Prospects (`top-prospectos`)                         | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Recent Activity (`actividad-reciente`)                   | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Discovery Sources (`fuentes-descubrimiento`)             | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Data Quality (`calidad-datos`)                           | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Qualification Distribution (`distribucion-calificacion`) | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| No Follow-up (`sin-seguimiento`)                         | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Active Organization (`organizacion-activa`)              | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Table (`tabla`)                                          | `variant`, `size` → `striped`, `bordered`, `density`                     | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Alert (`alerta`)                                         | `variant` → `tone`                                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Toast (`notificacion`)                                   | `variant`, `position` → `tone`, `placement`                              | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Dialog (`dialogo`)                                       | `align` → `placement`                                                    | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| StatusNetwork (`banner`)                                 | `variant` → `tone`                                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| ButtonGroup (`boton-group`)                              | `size`, `variant` → `size`, `emphasis`                                   | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Avatar (`avatar`)                                        | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Image (`image`)                                          | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Heading (`heading`)                                      | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Paragraph (`paragraph`)                                  | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Text (`text`)                                            | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Accordion (`accordion`)                                  | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| List (`list`)                                            | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Separator (`separator`)                                  | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| Breadcrumbs (`breadcrumbs`)                              | `placeholder` eliminado; `appearance` conservado                         | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Pagination (`pagination`)                                | 17 props → `page`, `total`, `onChange`, `pageSize`, `disabled`           | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Sidebar (`sidebar`)                                      | `persistence` eliminado (la persiste la app)                             | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Tooltip (`tooltip`)                                      | `dismissible` pasa a comportamiento; `content` añadido                   | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| ProspectCard (`prospecto`)                               | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| LinkButton (`link-button`)                               | API antigua (0.3.2): por conciliar                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | —               | <!-- VOCAB-LEGACY --> |
| BackButton (`back-button`)                               | `variant`, `leftIcon`, `onClick` → `emphasis`, `iconStart`, `onNavigate` | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| CopyButton (`copy-button`)                               | `variant`, `leftIcon` → `emphasis`, `icon`                               | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| NavLink (`nav-link`)                                     | `leftIcon`, `badgeVariant` → `iconStart`, `badgeTone`                    | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| ThemeToggle (`theme-toggle`)                             | `variant`, `themes` → `options` <!-- VOCAB-LEGACY -->                    | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               |
| Skeleton (`skeleton`)                                    | `variant` → `kind`                                                       | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| LoadingState (`loading-state`)                           | `variant`, `text` → `kind`, `label`                                      | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| DropdownMenu (`dropdown-menu`)                           | `align`, `side` → `placement`, `side`                                    | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| ErrorState (`error-state`)                               | `variant`, `leftIcon` → `kind`, `iconStart`                              | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| ErrorPage (`error-page`)                                 | `showBackButton` → `showBack`                                            | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |
| Label (`label`)                                          | `helpText`, `error` → `hint`, `invalid`                                  | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Sí            | —               | <!-- VOCAB-LEGACY --> |

## 8. Props de estado y control (Fase 3j)

Todas las formas nuevas de control son **por conciliar** con los tipos del repo (0.3.2): `checked`, `defaultChecked`, `indeterminate`, `onChange(value|checked)`, `value`, `defaultValue`, `options`, `placeholder`, `label`, `hint`, `errorMessage`, `open`, `defaultOpen`, `onOpenChange(open)`, `duration`, `src`, `alt`, `kind` de Heading y `emphasis` de Breadcrumbs. `showBack` de ErrorPage se mantiene como excepción documentada. La tabla de compatibilidad por ficha (sección 7) queda como insumo; el inventario real del repo sigue pendiente.
| EmptyState (`empty-state`) | por conciliar | Ver ficha en `especificaciones/FICHA-TECNICA.md` | Por conciliar | — | <!-- VOCAB-LEGACY -->
