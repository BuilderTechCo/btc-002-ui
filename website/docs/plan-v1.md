---
title: 'PLAN v1.0.0 — documentación del DS BuilderTech Prospect'
sidebar_label: 'PLAN v1.0.0 — documentación del DS BuilderTech Prospect'
---

# PLAN v1.0.0 — documentación del DS BuilderTech Prospect

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->
> Actualizar al terminar cada fase con la salida real de los instrumentos. Si algo está en rojo, corregir la causa antes de continuar.

## Reglas de esta hoja de ruta

- Sin ramas, commits, push, merge ni PR.
- La verificación visual final queda registrada como pendiente; el alcance de esta entrega es únicamente la documentación.
- No tocar código de la librería; solo documentación, HTML/CSS del sitio, tokens y scripts de validación.
- Sin dependencias nuevas, sin `!important`, sin hex sueltos en componentes.
- No debilitar instrumentos: si fallan, corregir la causa.
- Preservar: patrón de ficha, Forest + coral, demos con estado, instrumentos honestos, responsive sin overflow.

## Línea base real (Fase 0, ejecutada hoy)

| Instrumento               | Salida real                                          |
| ------------------------- | ---------------------------------------------------- |
| `check-contrast`          | exit 0 · `Critical passed: 56/56` · 0 fallos         |
| `test-contrast-gate`      | exit 0 · detecta 1,00:1 y falla con exit 1           |
| `check-cvd`               | exit 0 · `Passed (ΔE ≥ 8): 28`                       |
| `check-tokens`            | exit 0 · `PASS: 6 · WARN: 0 · FAIL: 0`               |
| `lint-tokens`             | exit 0 · 0 nuevas ocurrencias legacy (142 heredadas) |
| `validate-ds`             | exit 0 · `PASS: 106 · WARN: 0 · FAIL: 0`             |
| `build` / `build:docs`    | exit 0 · artefactos generados                        |
| `!important`              | 0 declaraciones                                      |
| Verificación visual final | **pendiente**                                        |

## Fases

- [x] **Fase 0 — Línea base y gobernanza**
  - [x] Instrumentos ejecutados y línea base registrada arriba
  - [x] `docs/COBERTURA-v1.0.0.md` (repo pendiente / 16 fichas / 18 catálogo)
  - [x] Grep de rótulos residuales: `v1.2.0` en `docs/componentes/_plantilla-componente.md:186`, `docs/accesibilidad.md:224`, `docs/contribucion-y-versionado.md:91`, `docs/introduccion.md:144`; `schemaVersion` del sidecar **no se toca**
  - [x] Único punto de verdad: `package.json` + `scripts/sync-version.mjs` (30 archivos)
  - [x] `CHANGELOG.md` creado desde 0.3.2 con sección de trabajo
  - [x] `scripts/lint-api-vocab.mjs` + `scripts/test-api-vocab-gate.mjs` (modo informe)

- [x] **Fase 1 — Glosario y migración de lo existente**
  - [x] Glosario de API en sección 04 y `docs/glosario-api.md`
  - [x] Piloto Button + Badge (Badge absorbe Chip)
  - [x] Migrar el resto de las 16 fichas
  - [x] Linter de vocabulario en modo estricto a 0
  - [x] Instrumentos en verde, `validate-ds` ampliado

- [x] **Fase 2 — Fundamentos para lo nuevo**
  - [x] Tabla de alturas por `size` verificada contra `--btc-btn-*`
  - [x] Tokens `btc-` nuevos solo los necesarios y justificados
  - [x] `check-contrast` y `check-cvd` con pares nuevos
  - [x] Documentación de `radius` y excepciones

- [x] **Fase 3 — Fichas nuevas (4 oleadas)**
  - [x] 3a Contenido simple: ButtonGroup, Avatar, Image + Typographic: Heading, Paragraph, Text (ADR-007)
  - [x] 3b Feedback: Alert, StatusNetwork, Tooltip
  - [x] 3c Navegación: Breadcrumbs, Tabs, Pagination, Sidebar
  - [x] 3d Estructura: Accordion, List
  - [x] 18/18 entradas con ficha; buscador y filtros actualizados

- [x] **Fase 4 — Arquitectura de información y carga cognitiva**
  - [x] Reordenar 04/05/07
  - [x] Verificar `/`, `aria-activedescendant`, deep-links, retorno de foco, landmarks, headings
  - [x] Actualizar "Cómo leer una ficha" y glosario

- [x] **Fase 5 — Consistencia documental**
  - [x] Regenerar TOKENS.md, DESIGN.md y README desde `tokens.css`
  - [x] Cero deriva 44/24 px y radios md/excepciones
  - [x] CHANGELOG completado hacia 1.0.0

- [ ] **Fase 6 — Versión v1.0.0 y auditoría** (reabierta en Fase 3i)
  - [ ] `1.0.0-draft` → `1.0.0` en el punto de verdad y propagación
  - [x] Instrumentos en verde con salida real pegada
  - [x] Sección 15 en auditoría con alcance no verificado
  - **Motivo de reapertura:** la versión visible sigue siendo `1.0.0-draft` y quedan decisiones abiertas en `docs/API-PENDIENTE.md`; no se cerrará hasta que se confirmen.

- [ ] **Fase 7 — Insumo para el traslado al repo** (reabierta en Fase 3i)
  - [x] `docs/MIGRACION-REPO.md` (API antigua → nueva, rompientes, alias, dependencias, brechas abiertas)
  - **Motivo de reapertura:** la tabla de compatibilidad y los supuestos siguen abiertos; Fase 3i amplió la tabla a 53 fichas pero el inventario real del repo 0.3.2 sigue pendiente.

## Registro de ejecución por fase

| Fase                  | Fecha      | Instrumentos                              | Resultado                                                                                                           |
| --------------------- | ---------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 0                     | 2026-11-20 | ver línea base                            | ✅ todo en verde                                                                                                    |
| 1                     | 2026-11-20 | `lint:api` estricto + 6 instrumentos      | ✅ vocabulario 0 · instrumentos en verde                                                                            |
| 2                     | 2026-11-20 | check-contrast/cvd/tokens + sync-version  | ✅ 61/61 · 28/28 · 6/0/0 · token xl justificado                                                                     |
| 3                     | 2026-11-20 | 11 fichas nuevas + 6 grupos + validate-ds | ✅ 29/29 fichas · 29 tarjetas · linter 0                                                                            |
| 4                     | 2026-11-20 | verificación estática de foco/deep-links  | ✅ revisión estática; verificación visual pendiente                                                                 |
| 5                     | 2026-11-20 | grep de deriva + sidecar + theme-color    | ✅ sin deriva · sidecar 1.0.0                                                                                       |
| 6                     | 2026-11-20 | change de versión + 8 instrumentos        | ✅ v1.0.0 propagado · todo en verde                                                                                 |
| 7                     | 2026-11-20 | docs/MIGRACION-REPO.md                    | ✅ insumo entregado, sin ramas/PRs                                                                                  |
| 8                     | 2026-11-20 | ADR-007 + reorden de fichas               | ✅ 29/29 · Anatomía 4/8 con Variantes/Tamaños · API → Código → Implementación                                       |
| 9 · corrección        | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ 30/30 fichas · HTML balanceado · ninguna ficha anidada · 116 PASS / 0 FAIL                                       |
| 10 · corrección       | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ escala 14/14 · 117 PASS / 0 FAIL · documentación sin referencias a herramientas de build/testing                 |
| 11 · corrección       | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ espaciado en cuadrícula legible · 117 PASS / 0 FAIL                                                              |
| 12 · corrección       | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ padding Card verificado · variantes/tamaños reconstruidos · 117 PASS / 0 FAIL                                    |
| 13 · auditoría visual | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ 30/30 fichas coherentes · 120 PASS / 0 FAIL                                                                      |
| 14 · corrección       | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ Código en `code` · panel sin fondo · captions API 0 · 121 PASS / 0 FAIL                                          |
| 15 · corrección       | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ nombres canónicos en inglés · párrafo genérico 0 · Text con tonos/tamaños · Accordion pulido · 121 PASS / 0 FAIL |
| 16 · revisión DS      | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ alias circulares 0 · tipografía tokenizada · mobile first · 123 PASS / 0 FAIL                                    |
| 17 · Widgets (3e)     | 2026-11-20 | `validate:ds` + lint + build:docs         | ✅ 12 fichas · 43/43 · gráficos con tabla · 127 PASS / 0 FAIL                                                       |

- El buscador global y el filtro por grupo están verificados por inspección estática y gates (53 fichas, 12 widgets). La interacción real queda pendiente: Playwright.
- Lectores de pantalla reales, zoom 200 %, touch físico, rotación y Safari/Firefox: fuera de alcance.
- Inventario real del repo (0.3.2): columna "repo" de `docs/COBERTURA-v1.0.0.md` pendiente.
- Props pendientes de confirmación: `docs/API-PENDIENTE.md`.

- Verificación visual a 375/768/1440: **pendiente**.
- Lectores de pantalla reales, zoom 200 %, touch físico, Safari/Firefox: fuera de alcance.
- Inventario real del repo (0.3.2): columna "repo: pendiente" en cobertura.

### Nota de corrección — ficha de Card en blanco y categoría Widget (2026-11-20)

- **Causa raíz:** un fragmento HTML suelto y un tag truncado (`…<span class="mono">pre`) dejaron la ficha de Card anidada dentro de la tarjeta "Implementación" de la ficha Progreso. Al mostrar Card, su ancestro (`ficha-progreso`) seguía con `hidden`, por lo que la ficha aparecía en blanco.
- **Corrección:** se cerró correctamente la ficha Progreso, se desanidó Card, se eliminó el fragmento huérfano y se movió Prospecto dentro de `sheetHost`.
- **Cambio de alcance:** nueva categoría **Widget** con `KPI` y `Prospect Card` (ficha 15). Se actualizó `FICHA-TECNICA.md` (Card general con API real 0.3.2 + Prospect) y los conteos del validador de 29 a 30.
- **Nuevos gates:** `HTML balanceado: div y article` y `Ninguna ficha anidada dentro de otra ficha`.
- **Salida real:** `check-contrast` 61/61 · `test-contrast-gate` OK · `check-cvd` 28/28 · `check-tokens` 6/0/0 · `lint` OK · `lint:api` 0 hallazgos · `test:api-vocab` OK · `validate:ds` **116 PASS / 0 FAIL** · `build:docs` OK · `dist/` regenerado.
- Verificación visual final: **pendiente**.

### Nota de corrección — escala de espaciado y alcance documental (2026-11-20)

- **Espaciado:** el preview mostraba solo 8 de los 14 tokens definidos en `tokens.css`. Se completó con `btc-space-0`, `-5`, `-7`, `-10`, `-20` y `-24`, y se corrigió la regla que decía "nunca 10, 14, 20 ni 28 px", contradictoria con la escala real (todos son múltiplos de 4 px).
- **Nuevo gate:** `Espaciado: 14/14 tokens de tokens.css en el preview`, para que el listado no pueda divergir de la fuente.
- **Alcance documental:** se eliminaron todas las referencias a herramientas de build y testing de los documentos (`PLAN-v1.0.0.md`, `MIGRACION-REPO.md`, `recursos.md`, `README.md`, `CHANGELOG.md`, `AUDITORIA_VISUAL_UX_DS.md` y la plantilla de componentes). La entrega es documentación pura.
- **Salida real:** `check-contrast` 61/61 · `test-contrast-gate` OK · `check-cvd` 28/28 · `check-tokens` 6/0/0 · `lint` OK · `lint:api` 0 hallazgos · `test:api-vocab` OK · `validate:ds` **117 PASS / 0 FAIL** · `build:docs` OK · `dist/` regenerado.
- **Legibilidad del espaciado:** la lista vertical de 14 filas se convirtió en una cuadrícula de tarjetas (token, valor en px y barra sobre un rastro visible), con dos columnas en móvil. Misma salida real de instrumentos.

### Nota de corrección — padding y demos de Card (2026-11-20)

- **Padding verificado:** `none = 0`, `sm = --btc-space-3 (12 px)`, `md = --btc-space-4 (16 px)`, `lg = --btc-space-6 (24 px)`. El contenedor ahora usa `md` por defecto, igual que la API real, y Header/Footer aplican `sectionBleed` con márgenes negativos para que los divisores lleguen a los bordes.
- **Variantes y Tamaños:** se corrigió una tarjeta anidada dentro de otra y se reconstruyeron los 9 demos como hermanos, cada uno con título, descripción, cuerpo y acción. Las 5 variantes muestran fondo/borde/elevación y las 4 escalas de padding muestran su token y valor en px.
- **Salida real:** `check-contrast` 61/61 · `test-contrast-gate` OK · `check-cvd` 28/28 · `check-tokens` 6/0/0 · `lint` OK · `lint:api` 0 hallazgos · `test:api-vocab` OK · `validate:ds` **117 PASS / 0 FAIL** · `build:docs` OK · `dist/` regenerado.

### Auditoría de coherencia visual de las 30 fichas (2026-11-20)

- **Estructura:** las 30 fichas comparten el mismo inventario (`Anatomía · Variantes · Tamaños · Estados · API · Código · Hacer/Evitar/Implementación`), canvas de Anatomía real y tarjetas 4/4/4.
- **Hallo 1:** 11 fichas (Avatar, Image, Heading, Paragraph, Text, Accordion, List, Separator, Breadcrumbs, Sidebar, Tooltip) tenían `<div class="demo">Nombre</div>` en Anatomía en lugar del componente. Se sustituyeron por demos reales con tokens.
- **Hallo 2:** 10 clases usadas en demos no tenían CSS (`image`, `accordion`, `list`, `separator`, `breadcrumbs`, `tooltip`, `alert--info`, `avatar--md`, `avatar--xl`, `card--default`). Se definieron con tokens `btc-` y se eliminó `card--default` (la base `.card` ya es el default).
- **Nuevos gates:** `Coherencia: todas las clases de las fichas tienen CSS`, `30/30 fichas con canvas de Anatomía real` y `Sin demos genéricos en Anatomía`.
- **Salida real:** `check-contrast` 61/61 · `test-contrast-gate` OK · `check-cvd` 28/28 · `check-tokens` 6/0/0 · `lint` OK · `lint:api` 0 hallazgos · `test:api-vocab` OK · `validate:ds` **120 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0 · `dist/` regenerado.

### Nota de corrección — sección Código y captions API (2026-11-20)

- Los 30 ejemplos de Código pasaron de `<pre><code>` a `<code class="code-inline">`, con fondo propio oscuro y tipografía mono para que se distingan del entorno.
- Los 30 paneles que contienen Código llevan `panel--code` y fondo transparente.
- Se eliminaron los 2 `<caption>API</caption>` residuales (Card y Prospect); las 30 tablas conservan su `aria-label`.
- **Nuevo gate:** `Código: 30/30 ejemplos en <code> sobre panel sin fondo`; el gate de caption se generalizó a todas las tablas API.
- **Salida real:** contraste 61/61 · CVD 28/28 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **121 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0 · `dist/` regenerado.

### Nota de corrección — nombres, Text y Accordion (2026-11-20)

- **Nombres canónicos:** las 30 fichas usan ahora el nombre del componente tal como aparece en su API (`Button`, `TextField`, `Select`, `TextArea`, `Checkbox`, `Switch`, `Badge`, `Tabs`, `Progress`, `KPI`, `Table`, `Alert`, `Toast`, `Dialog`, `StatusNetwork`, `ButtonGroup`, `Prospect`). Slugs y deep-links `#/ficha/...` sin cambios. Se propagó a `FICHA-TECNICA.md`, `COBERTURA` y `PLAN`.
- **Índice:** eliminados los 13 `<p>Ficha del catálogo v1.0.0.</p>` de las tarjetas.
- **Text:** Variantes muestra los 6 tonos renderizados (`neutral · brand · success · warning · danger · info`) y Tamaños los 4 tamaños con su resultado tipográfico real (`control · caption · overline · mono`).
- **Accordion (polish):** summary con altura táctil 44 px y chevron geométrico que rota con `[open]`, hover sobre `--color-btc-raised`, divisor inferior en abierto, variante `--inset` declarativa, slot `__icon`, estado deshabilitado y transiciones con `--btc-duration-fast` / `--btc-ease-standard`. Sin sombras decorativas ni valores nuevos fuera de tokens.
- **Salida real:** contraste 61/61 · CVD 28/28 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **121 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0 · `dist/` regenerado.

### Revisión DS de las 30 fichas (2026-11-20)

- **Causa raíz corregida:** los bloques de alias de `index.html` eran circulares (`--btc-text-*-size: var(--text-btc-*)` y `--btc-elevation-N: var(--shadow-btc-N)`, además de layout), por lo que tipografía, elevaciones y medidas del DS quedaban invalidados. Se eliminaron; los valores literales de `:root` vuelven a regir y los roles semánticos de `globals.css` resuelven.
- **Tipografía tokenizada:** 81 `font-size: var(--btc-space-*)` → roles semánticos (`--text-btc-caption`, `--text-btc-body-l`, `--text-btc-h1`) y 57 `line-height` → sus `--text-btc-*-leading`. Cero fuentes con tokens de espaciado.
- **Mobile first:** las grids de ficha (Anatomía, Hacer/Evitar/Implementación, demos, variantes y escala de espaciado) ahora parten de una columna y añaden complejidad con `@media (min-width: …)`; se conservan 53/53 y 4/4/4 en pantallas grandes.
- **Copy de demos:** se sustituyeron textos genéricos ("Aviso/Texto", "Ayuda", "Elemento", "Opción") por lenguaje de producto real.
- **Nuevos gates:** `Tokens sin alias circulares` y `Mobile first: Anatomía, tarjetas y demos con base de una columna`.
- **Salida real:** contraste 61/61 · CVD 28/28 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **123 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0 · `dist/` regenerado.

### Familia Widgets — especificación 3e (2026-11-20)

- 12 fichas del grupo **Widget**: contenedor, KPI de etapa, Embudo, Research Queue, To Qualify, Top Prospects, Recent Activity, Discovery Sources, Data Quality, Qualification Distribution, No Follow-up y Active Organization. Prospect queda como ficha Widget independiente.
- Dominio: etapas Descubrir → Investigar → Calificar → Gestionar; vistas `/prospecting` y `/crm`; organización activa «BuilderTech»; worker con cola/curso/fallida/desactualizado. No se documenta widget de estado de servicios.
- Tokens nuevos: `--btc-chart-1..4` (4 tonos de neutros y forest, sin coral), verificados en `check-contrast` (3:1 para objetos) y `check-cvd` (ΔE ≥ 8).
- Gráficos con «Ver como tabla», `role="img"` con resumen, etiquetas directas y caption; rejilla 1/2/4 con altura igual y mobile-first.
- Glosario con `goodWhen` y `kind` (Hacer/Evitar); `MIGRACION-REPO.md` con el contrato de datos propuesto por widget.
- Compuerta: instrumentos en verde, linter 0 y 12/12 fichas indexadas por la búsqueda global.
- Medición responsive real a 375/768/1440: **pendiente: medición real en navegador**.

### Diferenciación de las 12 fichas Widget (2026-11-21)

- Antes: `Tamaños`, `Estados` y `Rejilla` eran bloques idénticos en las 12 fichas (1/12 distinto); solo cambiaban Anatomía y Variantes.
- Ahora: 12/12 bloques **Tamaños** y **Estados** distintos; 2 rejillas específicas (KPI y Container) y 10 composiciones propias (embudo, cola, listas, tabla, timeline, barras, resumen). Hacer/Evitar/Accesibilidad e Implementación son específicos de cada patrón.
- El periodo genérico «mes anterior» se sustituyó por el periodo real de cada widget; solo KPI conserva «mes anterior» porque es su comparación semántica.
- Salida real: contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **128 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0.

### Captions de gráficos y LinkButton (2026-11-21)

- Se eliminaron los 28 captions visibles de las tablas «Ver como tabla»; los gráficos conservan `role="img"` con resumen y `aria-label` en la tabla. Las 42 tablas API siguen sin caption.
- Nuevo componente **LinkButton** (`ficha-link-button`, categoría Acción, ficha 03): enlace con `href` real y props `tone`, `emphasis`, `size`, `iconStart`/`iconEnd`, `className`. El pie de los Widgets usa `tone=brand · emphasis=soft` en lugar del enlace genérico.
- Catálogo: 43 fichas. Glosario y `FICHA-TECNICA.md` actualizados.
- Salida real: contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **129 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0.

### Revisión 3e de Familia Widgets (2026-11-21)

- 12 fichas dirigidas por datos: `stages` (Embudo), `states` (Cola), `levels` (Distribución) y `days` (Sin seguimiento) en sus APIs; ningún nombre de estado o nivel provisional queda fuera de los datos de ejemplo (gate de grep).
- Cada ficha incluye sección «Supuestos pendientes»; todos los supuestos recopilados en `docs/SUPUESTOS-DOMINIO.md` (12 filas). Niveles de calificación y `days = 7` marcados como pendientes de definir.
- Captions restaurados en las tablas de la familia Widgets (12 API + tablas de gráficos); el resto de tablas API sigue sin caption.
- Glosario con `goodWhen`, `kind`, `stages`, `levels` y `days` (Hacer/Evitar); `MIGRACION-REPO.md` con contrato de datos por widget y clasificación genérico (paquete de UI) vs de dominio (apps/web).
- Sección 08 «Estructura de página» con ejemplo «Panel de inicio» y reglas de rejilla 1/2/4 con altura igual. Filtro y grupo renombrados a «Widgets» con contadores correctos.
- Salida real: contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · `lint:api` 0 hallazgos · `validate:ds` **139 PASS / 0 FAIL** · `build:docs` OK · balance HTML 0.
- Medición responsive real a 375/768/1440: pendiente de verificación en navegador.

### Fase 3f · Paso 1 — Versión (2026-11-21)

- Punto único de verdad: `package.json` → `version = 1.0.0-draft`, `versionLabel = v1.0.0-draft`. `scripts/sync-version.mjs` propagó el rótulo a 37 archivos y al sidecar `.impeccable/design.json`.
- `docs/SUPUESTOS-DOMINIO.md` dejó de llevar la versión escrita a mano: usa marcador vacío `<!-- VERSION -->v1.0.0-draft<!-- /VERSION -->` que rellena el script.
- Grep de versión manual/distinta: sin hallazgos.
- Instrumentos: contraste/CVD/tokens/lint/lint:api/test:api-vocab/validate:ds en verde.

### Fase 3f · Paso 2 — Captions (2026-11-21)

- Antes: `index.html` 83 tablas (34 con caption, 49 sin); docs/patrones.md 1 tabla real (ya tenía caption; el otro hallazgo era un comentario CSS con `<table>` sin cierre).
- Clasificación de las 49: 41 API (1 glosario + 40 fichas), 7 demo de componente (Botón/Table), 1 referencia de prospectos.
- Después: 83/83 tablas en `index.html` con `<caption>` útil; docs 1/1.
- `validate-ds` añade gate que falla si falta caption en cualquier tabla; `scripts/test-caption-gate.mjs` inyecta una tabla sin caption y exige exit 1 (verificado).
- Instrumentos en verde: contraste, CVD, tokens, lint, lint:api, test:api-vocab, test-contrast-gate, test-caption-gate, validate:ds 140/0/0.

### Fase 3f · Paso 3 — ThemeToggle y forma de opción (2026-11-21)

- **Decisión que sustituye a la anterior:** ThemeToggle deja de ser un botón que cicla y pasa a ser un _menu button_ APG con opciones `menuitemradio`. Se eliminan `variant` y `themes`; se añaden `options` y `placement`. Se retira `kind` de ThemeToggle en el glosario.
- Forma de opción compartida (`value`, `label` obligatorio, `iconStart`/`iconEnd`, `className`, `disabled`) en Select, DropdownMenu y ThemeToggle; Select documenta el patrón _select-only combobox_ con `<select>` oculto y el indicador de selección en espacio reservado.
- Vocabulario: nombre heredado de clase → `className` en 102 posiciones; el linter marca el vocabulario heredado de clases e iconos fuera de la tabla de equivalencias. <!-- VOCAB-LEGACY --> Test de regresión actualizado (verificado, exit 1).
- Nombre del control: **«Apariencia»** (sección 06 trata de paletas/roles; «Tema» queda para las paletas). Aplicado en ficha, barra superior, nombre accesible y sección 08; sinónimos de búsqueda añadidos.
- Instrumentos: contraste/CVD/tokens/lint/lint:api/validate:ds 140/0/0 en verde.

### Fase 3f · Cierre (2026-11-21)

- **Versión:** `1.0.0-draft` en `package.json`, 37 archivos propagados y sidecar. SUPUESTOS usa marcador sin valor escrito a mano. Etiquetas visibles «vocabulario/glosario v1.0.0» passaron a `v1.0.0-draft`.
- **Captions:** antes 83 tablas en index.html (34 con caption, 49 sin) y 1 en docs (real con caption). Después 83/83 y 1/1; clasificación de las 49: 41 API (1 glosario + 40 fichas), 7 demo de componente, 1 referencia de prospectos. Gate nuevo + test de regresión verificado.
- **Numeración:** el número era posición, no identificador (deep-links por slug). Renumeración contigua 01..52 según orden de presentación de grupos; mapa completo entregado en la respuesta. Fichas y tarjetas comparten número; docs renumerados.
- **Prospect:** era la tarjeta de una empresa prospecto; movida a Datos como `Prospect Card` (identificador `ProspectCard`, slug `prospecto`). Avatar con `radius="md"`, estado/puntaje como datos, caption, supuestos y contrato en MIGRACION. Widgets queda con 12 fichas.
- **ThemeToggle:** _menu button_ APG con `menuitemradio`; nombre «Apariencia» (sección 06 trata de paletas); sinónimos de búsqueda añadidos; forma de opción compartida en Select/DropdownMenu/ThemeToggle; `className` sustituye al nombre heredado de clase en 102 posiciones. <!-- VOCAB-LEGACY -->
- **Salida real:** check-contrast 69/69 · test-contrast-gate OK · check-cvd 34/0 · check-tokens 6/0/0 · lint OK · lint:api 0 hallazgos · test:api-vocab OK · test-caption-gate OK · validate:ds **147 PASS / 0 FAIL** · build:docs OK · dist sin props heredadas, sin captions faltantes y sin versión suelta.
- Pendiente: medición responsive real (Playwright), según restricción de la fase.

**Compuerta final Fase 3f (salida real):** `check-contrast` 69/69 · `test-contrast-gate` OK · `check-cvd` 34/0 · `check-tokens` 6/0/0 · `lint-tokens` OK · `lint` OK · `lint:api` 0 hallazgos · `test:api-vocab` OK · `test-caption-gate` OK · `validate:ds` **147 PASS / 0 FAIL** · `build:docs` OK · dist con 53 fichas, 83/83 captions, 0 props heredadas y versión `v1.0.0-draft`. Sin CHANGELOG (alcance excluido). Sin git. Medición responsive real pendiente (Playwright).

### Fase 3i — Cierre de migración al glosario (2026-11-21)

- Paso 1: el marcador legacy solo silencia en tablas de equivalencias; dentro de una tabla «API ·» ya no. Test `test-api-table-legacy` verificado. Hallazgo del plan corregido.
- Paso 2: 12 tablas API reescritas con el glosario; props antes/después en la entrega y equivalencias movidas a MIGRACION-REPO. Card usa `raised`, `bordered`, `orientation`, `padding` y Header con `dismissible`/`onDismiss`/`dismissLabel`/`iconStart`.
- Paso 3: Sidebar sin `persistence`; Pagination presentacional (17 props antiguas en MIGRACION); Breadcrumbs sin `placeholder` (`appearance` justificado por la anatomía); Tooltip con `content` y Escape como comportamiento.
- Paso 4: `docs/API-PENDIENTE.md` creado; duplicados de `stages`, `states`, `retryLabel`, `levels` y `days` eliminados.
- Paso 5: Card con demos Image, Horizontal, CTA, With Link, `raised` y `bordered`; Breadcrumbs con With Button; Subtitle documentado como variante de Heading y Overline como variante de Text.
- Paso 6: COBERTURA regenerada con 53 fichas; `validate-ds` deriva cifras del sitio y falla con documentos desactualizados (`test-figures-gate`).
- Paso 7: sección 6 duplicada eliminada en MIGRACION; tabla de compatibilidad ampliada a 53 fichas; `TextInput` → `TextField`.
- Paso 8: ADR-006 corregido (CHANGELOG y AUDITORIA existen; versión `1.0.0-draft`).
- Paso 9: Fases 6 y 7 reabiertas; «Sin verificar» y sección 15 de la auditoría actualizados con salida real.
- Compuerta: contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · `lint:api` 0 · 4 tests de regresión OK · `validate:ds` **148 PASS / 0 FAIL**.

### Fase 3j · Paso 0 — Línea base (2026-11-21)

- Versión visible: `1.0.0-draft`. 53 fichas.
- Salida real: contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · lint:api 0 hallazgos · test:api-vocab OK · test-caption-gate OK · test-api-table-legacy OK · test-figures-gate OK · test-contrast-gate OK · validate:ds 148 PASS / 0 FAIL.
- Todo en verde; se continúa con la matriz de variantes.

### Fase 3j — Contrato de componentes (2026-11-21)

- Paso 0: línea base en verde (contraste 69/69, CVD 34/0, tokens 6/0/0, lint/lint:api 0, 5 gates de regresión, validate:ds 148/0/0).
- Paso 1: `docs/COBERTURA-VARIANTES.md` con 77 variantes; se crearon 20 demos (Button outlined/raised/sizes/icon, Alert outline/closable, Badge outline/removable/disabled, Separator con icono, List folder, Pagination con iconos, Table variants, Tabs stacked/with icons/icons only, Tooltip icon, Typography Body/Caption/Overline). Resultado: 77/77 con demo visual.
- Paso 2: props de estado/control en 13 fichas; 9 fichas con demo «Controlado»; `onChange` recibe el valor, `onOpenChange` la apertura.
- Paso 3: Image `src`/`alt`, Avatar `src`/`alt`/`children`/`label`, Breadcrumbs `emphasis`, Heading `kind`, Text enum de `size`, ErrorPage `action.onClick`; glosario con regla de callbacks y excepción `showBack`.
- Paso 4: `pnpm test:static` ejecuta todos los instrumentos y 5 tests de regresión; CI usa el mismo comando; `validate-ds` exige props de estado y demo «Controlado» (`test:state-props`).
- Paso 5: `API-PENDIENTE.md` reducido a 2 filas; FICHA-TECNICA y MIGRACION con las props nuevas (equivalentes «por conciliar»); COBERTURA regenerada; dist regenerado.
- Salida real final: `pnpm test:static` exit 0 · contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint OK · lint:api 0 · 5 gates OK · validate:ds **149 PASS / 0 FAIL**.
- Pendiente: props de `API-PENDIENTE.md`, inventario real del repo 0.3.2 y verificación responsive/interactiva real.

### Fase 3k — Demos con vocabulario correcto (2026-11-21)

- Paso 1: etiquetas visibles heredadas corregidas en Card (las etiquetas heredadas de variante → `bordered`, `raised`, `raised + bordered`; «hover + bordered» pasa al estado Hover de un Card `bordered`) y en BackButton/CopyButton (la etiqueta con peso heredado → `quiet`). El linter revisa ahora el texto de las etiquetas de demo (`config-label`, `demo__label`, `variant-row__api`) con test de regresión.
- Paso 2: marcador de versión de `docs/COBERTURA-VARIANTES.md` reparado (estaba `<!-- /VERSION />`); grep de marcadores mal formados: 0. Los 77 demos llevan el atributo de variante con forma Componente:Variante y la matriz usa ese identificador como columna Demo.
- Paso 3: ErrorPage `action.onClick`; Button con fila de props nativas; Avatar sin fila combinada `src / children`; Dialog sin la nota «Renombrada…»; pregunta `placement` en `API-PENDIENTE.md`.
- Paso 4: `validate-ds` exige coincidencia exacta entre matriz y demos (sin faltantes, huérfanos ni duplicados); `test:variant-matrix` verificado; `pnpm test:static` ejecuta todo y CI usa el mismo comando.
- Salida real: `pnpm test:static` exit 0 · contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint/lint:api 0 · 7 tests de regresión OK · `validate:ds` **150 PASS / 0 FAIL** · `build:docs` OK · 53 fichas · 84 captions · balance HTML 0.
- Pendiente: interacción y responsive reales (Playwright), props de `API-PENDIENTE.md` e inventario del repo.

### Cierre Fase 3k y EmptyState (2026-11-21)

- Se corrigieron las etiquetas visibles heredadas de Card y de BackButton/CopyButton; el linter revisa ahora las etiquetas de demo y su test de regresión pasa.
- Marcador de versión de `docs/COBERTURA-VARIANTES.md` reparado; 77 demos marcados con `data-variant` y matriz verificable (sin faltantes, huérfanos ni duplicados).
- Se añadió la ficha **EmptyState** (53): patrón sobre superficie con borde radio lg, ilustración en círculo full, título, descripción y acciones opcionales; API con `emphasis`/`iconStart` y nombres de ilustración marcados como [Supuesto].
- Catálogo: 53 fichas; COBERTURA, FICHA-TECNICA, plan y cifras derivadas actualizados; `dist/` regenerado.
- Salida real: `pnpm test:static` exit 0 · contraste 69/69 · CVD 34/0 · tokens 6/0/0 · lint/lint:api 0 · 7 gates de regresión OK · `validate:ds` **150 PASS / 0 FAIL**.
- Pendiente: verificación real de interacción/responsive, props de `API-PENDIENTE.md`, inventario del repo y cierre de Fases 6/7.

- Modernización menor (2026-11-21): `validate-ds` usa `toSorted()` en lugar de copia superficial + `sort()` para la comprobación de numeración. Comportamiento idéntico; `pnpm test:static` en verde (150 PASS / 0 FAIL).

### Auditoría final de consistencia (2026-11-21)

- Correcciones: `selectors` sin fila duplicada de `disabled`; Prospect Card usa `onClick` (acción con forma de botón) en ficha y en código, con `status` como objeto de dato en `FICHA-TECNICA.md`; COBERTURA y AUDITORIA reflejan 53 fichas y 150 comprobaciones; MIGRACION incluye la fila de EmptyState; ADR-006 concuerda con `1.0.0-draft`.
- Los dos títulos con `data-name` distinto de `<h2>` (`Container` / «Widget (contenedor)» y `ProspectCard` / «Prospect Card») son intencionales: identificador en código y título legible en la interfaz, solicitados explícitamente.
- Sin contradicciones de API heredada en tablas, ejemplos ni etiquetas visibles: `lint:api` 0 hallazgos.
- Salida real: `pnpm test:static` exit 0; `validate:ds` 150 PASS / 0 FAIL; 53 fichas; 87 captions; balance HTML 0.

### Mejora de secciones «Implementación» (2026-11-21)

- Las 53 fichas tienen ahora notas de implementación específicas del componente: estado y foco, propiedades de control, datos de dominio, tokens y comportamiento real. Se eliminaron las notas genéricas repetidas.
- Las fichas que tenían «Implementación» como tarjeta del bloque Hacer/Evitar/Implementación conservan ese patrón; las que tenían panel propio conservan el panel.
- Salida real: `pnpm test:static` exit 0 · `lint:api` 0 hallazgos · `validate:ds` 150 PASS / 0 FAIL · balance HTML 0 · `build:docs` OK.

### Reparación de maquetado (2026-11-21)

- Causa raíz: notas de implementación con etiquetas HTML literales dentro de texto (`<select>`, `<details>`, `<button>`, `<a>`), un `<use>` dentro de `<span>` en lugar de `<svg>`, una ficha (Progreso) cerrada antes de su bloque de comportamiento y sin paginador.
- Corrección: etiquetas escapadas en prosa, `<use>` movido a `<svg>`, cierre de Progreso recolocado y paginador añadido; comportamiento Hacer/Evitar/Implementación de 24 fichas reescrito con contenido del componente y el de Tooltip corregido.
- Gates nuevos: sin etiquetas crudas en `<li>`, `<use>` solo en `<svg>` y ninguna ficha cerrada antes del bloque de comportamiento; `test:markup-gate` verificado.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` **153 PASS / 0 FAIL** · parser HTML 0 errores · `build:docs` OK.

- Corrección visual de Card (2026-11-21): los demos Image/Horizontal/CTA/With Link/raised/bordered estaban insertados dentro del panel Estados; se movieron a Variantes, se deduplicaron las tarjetas y se reconstruyó el panel Estados con tarjetas reales para Reposo, Hover, Seleccionada y Deshabilitada. Salida: verify exit 0, validate:ds 153/0/0, parser HTML 0 errores.

### Verificación integral de fichas técnicas (2026-11-21)

- Auditoría sobre 53 fichas: estructura, orden de secciones, captions, supuestos, texto genérico, API en código y demos visuales en Estados.
- Correcciones: patrón Hacer/Evitar/Implementación unificado en las 53 fichas (sin paneles duplicados ni tarjetas huérfanas); textos genéricos sustituidos por copy real del dominio; estados con demos visuales reales en todas las fichas; supuestos movidos a su sección; títulos de demo fuera de la jerarquía de secciones.
- Gates nuevos: sin texto genérico, supuestos en su sección y Estados con demo visual; `test:content-gate` verificado.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` **156 PASS / 0 FAIL** · parser HTML 0 errores · balance 0 · `build:docs` OK.

- Renombrado (2026-11-21): `Banner` → **StatusNetwork** (sin el sufijo «Banner») como categoría a definir más adelante. Slug `banner`, deep-links, `id` del DOM y clases `.offline-banner` sin cambios; matriz de variantes, COBERTURA, MIGRACION y FICHA-TECNICA actualizados. Salida: verify 0, validate:ds 156/0/0.

### Validación de variantes de todos los componentes (2026-11-21)

- Auditoría de las 53 fichas: panel Variantes, demos visuales y correspondencia marcador ↔ etiqueta de demo.
- Reparación: se eliminaron marcadores escritos como texto (que se veían en pantalla), se aplanaron tarjetas anidadas y se reasignaron los `data-variant` a la tarjeta con la etiqueta coincidente.
- Se añadió cobertura de variantes a las 12 fichas Widget (antes sin marcadores) y se sincronizó la matriz: **94/94 variantes con demo visual**, 0 faltantes, 0 huérfanos, 0 duplicados.
- El validador ahora solo acepta atributos reales dentro de etiquetas de apertura y detecta marcadores de texto y atributos duplicados; `test:variant-gate` verifica la regresión.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` **156 PASS / 0 FAIL** · parser HTML 0 errores · balance 0 · `build:docs` OK.

### Aprovechamiento del ancho en las fichas (2026-11-21)

- Cada sección (`.sheet .panel`) ocupa ahora todo el ancho del `main` de la ficha.
- Los paneles de demos (Estados, variantes, etc.) pasan de apilarse a disponerse en fila con `flex-wrap`, aprovechando el espacio disponible y ajustándose en pantallas estrechas.
- Button: la sección Tamaños muestra la escala visual `xs · sm · md · lg · xl` con un botón por tamaño, uno al lado del otro, además de la tabla de medidas.
- Se corrigió la regla que forzaba 3 columnas en `behavior-grid` incluso en móvil y se adaptó el gate mobile first al nuevo patrón flex.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` 157 PASS / 0 FAIL · `build:docs` OK.

### Sección Estados y escala de tamaños (2026-11-21)

- Estados usa ahora una rejilla explícita `auto-fit / minmax(150px, 1fr)` a todo el ancho en 52 fichas (la restante usa su panel de paginación propio), de modo que los estados se muestran en fila y no apilados.
- Button · Tamaños: la escala muestra alto y padding por tamaño (`xs 44/10`, `sm 44/12`, `md 44/16`, `lg 48/20`, `xl 56/20`). `xs`, `sm` y `md` comparten 44 px por accesibilidad; la diferencia se comunica con el padding y la etiqueta. Se corrigió `xl`, que no tenía altura definida.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` 158 PASS / 0 FAIL · `build:docs` OK.

### Revisión de Variantes y Tamaños de Button (2026-11-21)

- Variantes: 8 filas inline con demo y descripción, una por variante de la matriz.
- Tamaños: escala visual con alto y padding por tamaño. Se corrigió la tabla de medidas, que tenía dos filas con 3 celdas en una tabla de 2 columnas, y se hicieron coherentes los valores de alto y padding con la escala.
- Se sustituyó el icono `i-plus`, inexistente, por `i-check` en el demo de `iconStart`; también se sustituyó `i-package` por `i-layers` en los demos de EmptyState, donde ocurría lo mismo.
- Gates nuevos: iconos SVG definidos y tablas sin filas que excedan el número de columnas.
- Salida real: `pnpm test:static` exit 0 · `validate:ds` 160 PASS / 0 FAIL · `build:docs` OK.
