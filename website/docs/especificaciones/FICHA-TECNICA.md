---
title: 'Ficha Técnica de Componentes — @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->'
sidebar_label: 'Ficha Técnica de Componentes — @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->'
---

# Ficha Técnica de Componentes — @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

> **Estructura de cada ficha:** Anatomía (resultado 50/50 con la descripción, con Variantes y Tamaños integrados) → Estados → API (Prop / Value / Use) → Código → Implementación. Los ejemplos usan API de componentes, no etiquetas HTML planas (ADR-007).
> Contrato técnico de las **64 fichas** del preview (20 entradas del catálogo; Typographic se divide en Heading, Paragraph y Text). Cada ficha se deriva de `tokens.css` y `globals.css`. Si un token o una medida cambia, actualizar esta ficha en el mismo cambio.

> **Fuente visual:** [`DESIGN.md`](/docs/design) · **Tokens:** [`TOKENS.md`](/docs/tokens/referencia) · **Portal:** [`website/`](/docs/introduccion) · **Spec:** [`SPEC-v1.0.0.md`](SPEC-v1.0.0.md)

## Plantilla de ficha

Cada componente documenta:

1. **Identidad**: nombre, slug, categoría y estado.
2. **Propósito**: cuándo usarlo y cuándo no.
3. **Anatomía**: partes y medidas reales.
4. **Tokens**: solo tokens canónicos que consume.
5. **Variantes y estados**: reposo, hover, foco, activo, error, deshabilitado.
6. **Accesibilidad**: semántica, teclado, ARIA y objetivo táctil.
7. **Verificación**: story de Storybook, aserción de test o captura visual con condición medible.

---

## 04 · Button — `boton`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.btn`, `btc-btn`
- **Propósito:** ejecutar una acción. La variante indica jerarquía; el tamaño indica el contexto.
- **API:** `tone` (`brand · neutral · success · warning · danger · info`), `emphasis` (`strong · soft · outline · quiet`), `size` (`xs · sm · md · lg · xl`), `radius` (`none · xs · md · full`), `raised` (`boolean`), `iconStart / iconEnd` (`nombre`), `disabled / loading` (`boolean`), `fullWidth` (`boolean`) y `className` (string).
- **Anatomía:** contenedor 44 px de alto, radio 8 px, fondo `btc-action-primary`; ícono opcional de 16 px; etiqueta con verbo de acción; anillo de foco de 2 px con 2 px de separación.
- **Tokens:** `--btc-btn-size-md`, `--btc-btn-padding-md`, `--btc-btn-icon-md`, `--btc-action-primary`, `--btc-action-hover`, `--btc-action-pressed`, `--btc-text-on-brand`, `--btc-radius-md`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Tono (`tone`):** brand · neutral · success · warning · danger · info.
- **Peso (`emphasis`):** strong · soft · outline · quiet; `raised` añade relieve.
- **Variantes mapeadas:** Primario `brand · strong` · Suave `brand · soft` · Secundario `neutral · outline` · Terciario `neutral · quiet` · Peligro `danger · strong` · Información `info · strong` · Enlace `neutral · quiet`.
- **Tamaños:** XS para contextos densos (Badge/Table) con área ≥ 24 px; MD es el default (44 px); LG 48 px; XL 56 px.
- **Estados:** hover, active, focus-visible, disabled, loading.
- **A11y:** elemento `<button>` nativo;foco visible; mínimo 44×44 px (AAA).
- **Verificación:** `getComputedStyle(document.querySelector('.btn--primary')).height === '44px'` y `borderRadius === '8px'`.

## 07 · TextField — `campo`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.field__control`
- **Propósito:** capturar una línea de texto. Etiqueta, ayuda y error permanecen visibles.
- **API:** `appearance` (`default · filled · outline`), `invalid` (`boolean`), `size` (`md · lg`), `placeholder` (`texto`), `disabled` (`boolean`) y `className` (string).
- **Anatomía:** etiqueta 12/16 peso 600; control 44 px, fondo `btc-bg-app`, borde `btc-border-default`; placeholder solo como ejemplo; ayuda 12/17 en `btc-text-muted`; error con borde `btc-error` y mensaje vía `aria-describedby`.
- **Tokens:** `--btc-bg-app`, `--btc-text-primary`, `--btc-text-muted`, `--btc-border-default`, `--btc-border-focus`, `--btc-error`, `--btc-radius-md`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** default, hover, focus, error, disabled.
- **A11y:** `<label for>` siempre visible; `aria-invalid` y `aria-describedby` en error; sin placeholder como etiqueta.
- **Verificación:** altura 44 px; al enfocar, `border-color` igual a `--btc-border-focus`.

## 08 · Select — `selector`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `select.field__control`
- **Propósito:** elegir una opción de una lista conocida.
- **API:** `appearance` (`default · filled · outline`), `invalid` (`boolean`), `size` (`md · lg`), `disabled` (`boolean`) y `className` (string).
- **Anatomía:** etiqueta 12/16; control 44 px; chevron de 16 px no interactivo; lista nativa; foco con borde y halo de 3 px.
- **Tokens:** `--btc-bg-app`, `--btc-border-default`, `--btc-border-focus`, `--btc-icon-size-md`, `--btc-radius-md`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **A11y:** comportamiento nativo del navegador; etiqueta asociada; foco visible.
- **Verificación:** el `<select>` mide 44 px y conserva el comportamiento nativo (sin librería custom).

## 09 · TextArea — `area`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `textarea.field__control`
- **Propósito:** capturar texto largo; crece en vertical conservando etiqueta y validación del campo.
- **API:** `appearance` (`default · filled · outline`), `invalid` (`boolean`), `resize` (`vertical`), `disabled` (`boolean`) y `className` (string).
- **Anatomía:** mínimo 88 px, padding 10/12, radio 8 px, resize vertical, ayuda/error debajo.
- **Tokens:** mismos que TextField.
- **A11y:** etiqueta visible; `aria-describedby`; no fija altura rígida.
- **Verificación:** `min-height >= 88px` y `resize === 'vertical'`.

## 10 · Checkbox — `casilla`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.checkbox`
- **Propósito:** activar una opción independiente; varias pueden coexistir.
- **API:** `invalid` (`boolean`), `disabled` (`boolean`), `children` (`nodo`) y `className` (string).
- **Anatomía:** caja 24 px con `accent-color: btc-action-primary`; marca nativa; etiqueta 13/20; descripción opcional 12/17; foco con anillo.
- **Tokens:** `--btc-action-primary`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`, `--btc-text-primary`, `--btc-text-secondary`.
- **A11y:** input nativo dentro de `<label>`; área táctil 24×24 (SC 2.5.8).
- **Verificación:** `getComputedStyle('.checkbox').width === '24px'`.

## 11 · Switch — `interruptor`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.switch`
- **Propósito:** activar un ajuste persistente con efecto inmediato.
- **API:** `disabled` (`boolean`), `children` (`nodo`) y `className` (string).
- **Anatomía:** track 40×24 px con radio completo; thumb 16 px; desplazamiento 18 px; etiqueta 13/20; foco de 2 px.
- **Tokens:** `--btc-border-strong` (track off), `--btc-color-canvas-50` (thumb), `--btc-action-primary` (on), `--btc-radius-full`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **A11y:** input checkbox nativo con `opacity:0` sobre el track; área táctil ≥24 px; estado no solo por color.
- **Verificación:** track computado `40px × 24px`.

## 12 · Badge — `insignia`

- **Categoría:** Datos · **Estado:** Estable · **Selector:** `.badge`
- **Propósito:** mostrar el estado de un prospecto sin interacción; el color acompaña al texto.
- **API:** `tone` (`neutral · success · warning · danger · info`), `emphasis` (`strong · soft · outline`), `size` (`xs · sm · md · lg · xl`), `icon` (`nombre`), `removable / onRemove / removeLabel` (`boolean · fn · texto`), `disabled` (`boolean`) y `className` (string).
- **Anatomía:** contenedor 24 px, radio completo, fondo tonal; punto de 6 px; texto 12/16; tonos info/success/warning/error/neutral.
- **Tokens:** `--btc-success`, `--btc-warning`, `--btc-error`, `--btc-info`, `--btc-success-bg`, `--btc-warning-bg`, `--btc-error-bg`, `--btc-info-bg`, `--btc-radius-full`.
- **A11y:** estado siempre con punto **y** texto; no recibe foco.
- **Verificación:** cada `.badge` renderiza `.badge__dot` y texto (cubierto por test y story del componente).

## 19 · Tabs — `pestanas`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.tabs`
- **Propósito:** alternar vistas del mismo contexto sin recargar.
- **API:** `orientation` (`horizontal · vertical`), `align` (`start · center · end`), `disabled` (`boolean`) y `className` (string).
- **Anatomía:** tablist con borde y fondo de app; pestaña 32 px, padding 12 px, radio 4 px; activa con fondo `btc-bg-raised`; panel con 16 px de padding.
- **Tokens:** `--btc-bg-app`, `--btc-bg-raised`, `--btc-border-subtle`, `--btc-radius-sm`, `--btc-text-secondary`.
- **A11y:** `role="tablist"/"tab"/"tabpanel"`; flechas, Home y End mueven el foco; solo un panel visible.
- **Verificación:** radio exterior del contenedor 8 px, interior de la pestaña 4 px (regla radio interior ≤ exterior).

## 27 · Progress — `progreso`

- **Categoría:** Datos · **Estado:** Estable · **Selector:** `.progress`
- **Propósito:** indicar avance de una tarea medible, siempre con etiqueta y valor.
- **API:** `kind` (`determinate · indeterminate`), `size` (`sm · md · lg`) y `className` (string).
- **Anatomía:** track de 8 px, radio completo, fondo `btc-bg-raised`; barra `btc-action-primary` con ancho proporcional.
- **Tokens:** `--btc-bg-raised`, `--btc-action-primary`, `--btc-radius-full`, `--btc-font-mono`, `--btc-bg-app`, `--btc-border-default`, `--btc-border-focus`, `--btc-error`, `--btc-radius-md`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **A11y:** `role="progressbar"` con `aria-valuenow|valuemin|valuemax`; etiqueta y valor visibles.
- **Verificación:** `.progress__bar` hereda `border-radius` del track.

## 13 · Card — `tarjeta`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.card`
- **Propósito:** contenedor semántico general; agrupa encabezado, cuerpo y acciones sobre una superficie con borde hairline. Las composiciones específicas viven en Widgets.
- **API real (0.3.2):** `variant` (`default | outlined` con `raised` y `bordered` como booleanos <!-- VOCAB-LEGACY -->), `padding` (`none | sm | md | lg`), `hover` (boolean, eleva al pasar el cursor), `bordered` (boolean, fuerza el borde hairline), `children`. Subcomponentes: `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`, `Card.Footer`, `Card.Actions`; Header/Footer usan `sectionBleed` para llevar los divisores a los bordes. · `className` (string, clase adicional del consumidor)
- **Anatomía:** superficie con borde de 1 px y radio 8 px; padding sm 12 / md 16 / lg 24 px; título y descripción apilados; acciones alineadas al final.
- **Tokens:** `--btc-bg-surface`, `--btc-border-default`, `--btc-border-subtle`, `--btc-radius-md`, `--btc-elevation-2`, `--btc-focus-ring-color`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-radius`.
- **Estados:** reposo plano; `hover` eleva a elevación 2; `bordered` fuerza el borde aunque la variante no lo lleve.
- **A11y:** título con rol de heading; una sola acción primaria; foco visible con teclado.
- **Verificación:** `borderRadius === '8px'`; sin sombra en reposo; `raised` añade elevación 2.

## 42 · KPI — `kpi`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card`, `.widget-value`
- **Propósito:** destacar un indicador de una etapa; un solo número protagonista y delta derivado de dirección y `goodWhen`.
- **API:** `kind` (`basic | goal | trend | compare | breakdown`), `size` (`sm | md | lg`), `value`, `unit`, `format` (`integer | compact | percent | currency`, es-CO), `change`, `changeLabel`, `target`, `goodWhen` (`up | down`, default `up`), `loading`, `retryLabel`, `href`/`onSelect`. · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera (etiqueta, ayuda, periodo), valor con unidad, delta con Badge emphasis soft, contexto opcional (meta **o** tendencia) y pie opcional con enlace filtrado.
- **Tokens:** `--btc-text-h1-size`, `--btc-space-4`, `--btc-radius-md`, `--btc-chart-1`, `--btc-success`, `--btc-error`.
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** el delta lleva texto («Aumentó 12 % frente al mes anterior»), flecha `aria-hidden`, sin dependencia del color, target 44 px y foco visible; sin `aria-live`.
- **Verificación:** radio 8 px; `goodWhen="down"` con cambio positivo produce tono `danger`; rejilla 1/2/4 con altura igual.

## 14 · Table — `tabla`

- **Categoría:** Datos · **Estado:** Estable · **Selector:** `.table-wrap`, `.table--comfortable`
- **Propósito:** comparar y operar sobre muchos prospectos; permite ordenar, seleccionar y paginar.
- **API:** `density` (`compact · regular · relaxed`), `striped` (`boolean`), `bordered` (`boolean`), `children` (`nodo`) y `className` (string).
- **Anatomía:** toolbar separado; encabezado 40 px ordenable; fila 44 px con hover; checkbox 24 px; estado con punto y texto; paginación de 32 px.
- **Tokens:** `--btc-bg-app|surface`, `--btc-border-subtle|default`, `--btc-space-0 · --btc-space-1 · --btc-space-2 · --btc-space-3 · --btc-space-4 · --btc-space-5 · --btc-space-6 · --btc-space-7 · --btc-space-8 · --btc-space-10 · --btc-space-12 · --btc-space-16 · --btc-space-20 · --btc-space-24`, `--btc-font-mono`.
- **A11y:** `<th scope="col">`, `<caption>`, `aria-sort`, `indeterminate` en selección total, paginación con aria-current.
- **Verificación:** `document.querySelectorAll('table caption').length` > 0 y `overflow-x: auto` en móvil sin scroll de documento.

## 28 · Alert — `alerta`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.alert`
- **Propósito:** comunicar un estado dentro del flujo; tono, ícono y texto trabajan juntos.
- **API:** `tone` (`neutral · success · warning · danger · info`), `kind` (`basic · filled · outline`), `dismissible / onDismiss / dismissLabel` (`boolean · fn · texto`), `icon` (`nombre`) y `className` (string).
- **Anatomía:** fondo tonal, borde del tono al 38 %, padding 12/16, radio 8 px; ícono 18 px; título 13/20; descripción 12/18.
- **Tokens:** `--btc-info|success|warning|error`, `--btc-*-bg`, `--btc-radius-md`.
- **A11y:** mensaje con ícono y texto; nunca solo color.
- **Verificación:** radio 8 px y presencia de ícono + texto.

## 29 · Toast — `notificacion`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.toast`, `#toastRegion`
- **Propósito:** confirmar una acción reciente sin bloquear; puede incluir Deshacer.
- **API:** `tone` (`brand · neutral · success · warning · danger · info`), `placement` (`top · bottom · start · end`), `dismissible / onDismiss / dismissLabel` (`boolean · fn · texto`), `onUndo` (`fn`) y `className` (string).
- **Anatomía:** ancho 380 px, padding 12/14, radio 8 px; ícono 18 px; título 13/18; mensaje 12/17; cerrar 24 px.
- **Tokens:** `--btc-bg-raised`, `--btc-border-default`, `--btc-radius-md`, `--btc-elevation-5`, `--z-btc-toast`.
- **A11y:** `role="status"`/`aria-live`; temporizador pausado por hover **y** foco; acción Deshacer alcanzable por teclado.
- **Verificación:** al enfocar el toast, el temporizador no lo descarta.

## 30 · Dialog — `dialogo`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `#discardDialog`, `.dialog`
- **Propósito:** pedir confirmación para una acción destructiva; salida segura y retorno de foco.
- **API:** `placement` (`center · top · end`), `size` (`md · lg · full`), `dismissible / onDismiss / dismissLabel` (`boolean · fn · texto`), `radius` (`none · xs · md · full`) y `className` (string).
- **Anatomía:** backdrop al 62 %; contenedor máximo 440 px, radio 8 px, sombra 3; ícono 40 px en cuadrado redondeado 8 px; título H2 18/26; descripción 13/21; Cancelar antes que Descartar.
- **Tokens:** `--btc-dialog-radius` (md), `--btc-bg-app|surface`, `--btc-border-default`, `--btc-elevation-4`, `--z-btc-modal`.
- **A11y:** `<dialog>` nativo con `showModal()`; `aria-labelledby`/`aria-describedby`; Escape cierra; foco inicial en **Cancelar**; retorno al trigger.
- **Verificación:** tras `showModal()`, `document.activeElement.textContent.trim() === 'Cancelar'`.

## 31 · StatusNetwork — `banner`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.offline-banner`
- **Propósito:** avisar de falta de red; permanece hasta que vuelva la conexión o se cierre.
- **API:** `label` (string, título visible), `description` (string, texto de apoyo), `tone` (`warning · info · danger`), `placement` (`top · bottom`), `dismissible / onDismiss / dismissLabel` (`boolean · fn · texto`) y `className` (string).
- **Anatomía:** ícono 20 px; título 12/16; mensaje 12/17; reintentar 32 px; cerrar 36 px; sticky bajo la topbar sin bloquear el scroll.
- **Tokens:** `--btc-warning`, `--btc-warning-bg`, `--btc-radius-md` (cuando está dentro de un canvas), `--z-btc-sticky`.
- **A11y:** `role="status"`; no interrumpe el scroll; contraseña de aviso con texto, no solo color.
- **Verificación:** radio 0 px cuando toca el viewport, 8 px cuando se muestra dentro de un panel de anatomía.

---

## 05 · ButtonGroup — `boton-group`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.boton-group`
- **Propósito:** Agrupa botones relacionados en una decisión; la jerarquía se marca con emphasis.
- **Anatomía:** Contenedor inline-flex con `border` y `radius` md (`overflow-hidden`). Botones unidos borde a borde (sea N), sin radio propio, mismo size y tone. · Divisores con el token de borde. · Foco: anillo exterior por grupo (`focus-within`) y por botón. · _Decisión 2026-11-27: unión permanente, sin gap ni modo `attached`._
- **Medidas:** Gap 8 px · Radio 8 px · Size xs–xl.
- **API (glosario v1.0.0-draft):** `orientation`, `size`, `tone`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="ButtonGroup"` cubiertos por la story y el test del componente en `src/`.

## 33 · Avatar — `avatar`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.avatar`
- **Propósito:** Representa persona (full) u organización (md) con iniciales, imagen o icono.
- **Anatomía:** Contenedor 40 px. · Radio full persona / md organización. · Alt con el nombre. · Foco solo si interactivo..
- **Medidas:** Size sm–xl · Persona full · Org md.
- **API (glosario v1.0.0-draft):** `size`, `radius`, `src / children`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Avatar"` cubiertos por la story y el test del componente en `src/`.

## 34 · Image — `image`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.image`
- **Propósito:** Imagen con proporción estable, radio md o full y caption opcional.
- **Anatomía:** Contenedor con radio. · object-fit cover. · figcaption asociado. · Sizes sm/md/lg/full..
- **Medidas:** Radio md/full · Sizes sm–full · Caption.
- **API (glosario v1.0.0-draft):** `radius`, `size`, `caption`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Image"` cubiertos por la story y el test del componente en `src/`.

## 38 · Heading — `heading`

- **Categoría:** Typographic · **Estado:** Estable · **Selector:** `Heading`
- **Propósito:** componente de rol para títulos; renderiza el elemento semántico H1–H6 correspondiente (ADR-007).
- **Anatomía:** nivel semántico · tipografía de tokens --btc-text-h1-size · --btc-text-h2-size · --btc-text-h3-size · --btc-text-h4-size · --btc-text-h5-size · --btc-text-h6-size · color de rol · children.
- **Medidas:** H1–H6 · clamp fluido · tracking -0.02em.
- **API:** `level` 1–6 · `tone` · `children`. · `className` (string, clase adicional del consumidor)
- **API adicional:** `fullWidth` boolean — ocupa todo el ancho del contenedor.
- **A11y:** jerarquía sin saltos; nunca un heading por tamaño visual.
- **Verificación:** ejemplo `<Heading level={2}>` en la ficha del portal (`website/docs/componentes/heading.md`).

## 35 · Accordion — `accordion`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.accordion`
- **Propósito:** Secciones colapsables con chevron; compuesto directo sin Collapse.
- **Anatomía:** Bordes hairline y radio md. · summary con chevrot que rota. · Inset opcional. · Teclado nativo de details..
- **Medidas:** Radio 8 px · Chevron rotate · Inset.
- **API (glosario v1.0.0-draft):** `kind`, `icon`, `defaultOpen`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Accordion"` cubiertos por la story y el test del componente en `src/`.

## 36 · List — `list`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.list`
- **Propósito:** Lista simple, anidada, con switch o scrollable.
- **Anatomía:** ul/li semánticos. · Indentación con space-*. · Disabled con aria-disabled. · Switch reutilizado..
- **Medidas:** Radio 8 px · Gap 8 px · Nested.
- **API (glosario v1.0.0-draft):** `kind`, `disabled`, `children`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="List"` cubiertos por la story y el test del componente en `src/`.

## 37 · Separator — `separator`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.separator`
- **Propósito:** Línea divisoria; el texto visible va en children.
- **Anatomía:** Trazo 1 px solid/dashed/dotted. · size thick. · Trimmed. · Línea + children + línea..
- **Medidas:** Stroke 1 px · Size default/thick · Trimmed.
- **API (glosario v1.0.0-draft):** `stroke`, `size`, `orientation`, `children`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Separator"` cubiertos por la story y el test del componente en `src/`.

## 20 · Breadcrumbs — `breadcrumbs`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.breadcrumbs`
- **Propósito:** Ruta de navegación con enlaces y Separator.
- **Anatomía:** nav con aria-label. · Enlaces secondary. · Actual con aria-current. · Solid opcional..
- **Medidas:** Gap 8 px · Alt 32 px · Separator.
- **API (glosario v1.0.0-draft):** `appearance`, `children`, `placeholder`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Breadcrumbs"` cubiertos por la story y el test del componente en `src/`.

## 21 · Pagination — `pagination`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.pagination`
- **Propósito:** Paginación presentacional: page, total, onChange.
- **Anatomía:** nav con aria-label. · Botones 32 px. · Actual aria-current. · Iconos/números..
- **Medidas:** Botón 32 px · Radio 8 px · Gap 4 px.
- **API (glosario v1.0.0-draft):** `page`, `total`, `onChange`, `icons`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Pagination"` cubiertos por la story y el test del componente en `src/`.

## 22 · Sidebar — `sidebar`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.sidebar`
- **Propósito:** Sidebar del sitio: selector de organización, multinivel y CTA.
- **Anatomía:** Header con marca y selector. · Nav con groups overline. · Multilevel indentado. · Footer CTA; sin persistencia..
- **Medidas:** Ancho 264 px · Nav 44 px · CTA footer.
- **API (glosario v1.0.0-draft):** `orientation`, `children`, `persistence`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Sidebar"` cubiertos por la story y el test del componente en `src/`.

## 32 · Tooltip — `tooltip`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.tooltip`
- **Propósito:** Información contextual no bloqueante con placement y WCAG 1.4.13.
- **Anatomía:** Fondo text-primary, radio sm. · Texto caption 12 px. · placement top/bottom/start/end. · Escape cierra, hover persistente, visible con foco..
- **Medidas:** Radio 4 px · Offset 8 px · Z 500 · Escape.
- **API (glosario v1.0.0-draft):** `placement`, `dismissible`, `children`.
- **A11y:** semántica nativa, foco visible, teclado WAI-ARIA APG, reduced-motion; estado nunca solo por color.
- **Verificación:** ficha y tarjeta con `data-name="Tooltip"` cubiertos por la story y el test del componente en `src/`.

## Matriz de trazabilidad

| #   | Slug         | Categoría  | Radio | Objetivo táctil |
| --- | ------------ | ---------- | ----- | --------------- |
| 01  | boton        | Acción     | 8px   | 44px            |
| 02  | campo        | Formulario | 8px   | 44px            |
| 03  | selector     | Formulario | 8px   | 44px            |
| 04  | area         | Formulario | 8px   | ≥88px           |
| 05  | casilla      | Formulario | —     | 24px            |
| 06  | interruptor  | Formulario | full  | 40×24           |
| 07  | insignia     | Datos      | full  | no interactivo  |
| 08  | pestanas     | Navegación | 4px   | 32px            |
| 09  | progreso     | Datos      | full  | no interactivo  |
| 10  | tarjeta      | Datos      | 8px   | enlace completo |
| 11  | kpi          | Datos      | 8px   | no interactivo  |
| 12  | tabla        | Datos      | 8px   | fila 44px       |
| 13  | alerta       | Feedback   | 8px   | no interactivo  |
| 14  | notificacion | Feedback   | 8px   | cerrar 24px     |
| 15  | dialogo      | Feedback   | 8px   | acciones 32px   |
| 16  | banner       | Feedback   | 0/8px | reintentar 32px |
| 17  | boton-group  | accion     | 8px   | 44px            |
| 18  | avatar       | contenido  | 8px   | 44px            |
| 19  | image        | contenido  | 8px   | 44px            |
| 20  | typography   | contenido  | 8px   | 44px            |
| 21  | accordion    | contenido  | 8px   | 44px            |
| 22  | list         | contenido  | 8px   | 44px            |
| 23  | separator    | contenido  | 8px   | 44px            |
| 24  | breadcrumbs  | navegacion | 8px   | 44px            |
| 25  | pagination   | navegacion | 8px   | 44px            |
| 26  | sidebar      | navegacion | 8px   | 44px            |
| 27  | tooltip      | feedback   | 8px   | 44px            |

## 39 · Paragraph — `paragraph`

- **Categoría:** Typographic · **Selector:** `Paragraph`
- **Propósito:** párrafo de texto corriente sobre tokens de cuerpo.
- **Medidas:** Body L 15 px · Body 14 px · Caption 12 px.
- **API:** `size` body-l/body/caption · `tone` · `children`. · `className` (string, clase adicional del consumidor)
- **Verificación:** ejemplo `<Paragraph size="body">` en la ficha del portal (`website/docs/componentes/paragraph.md`).

## 40 · Text — `text`

- **Categoría:** Typographic · **Selector:** `Text`
- **Propósito:** texto inline para controles, metadatos, etiquetas y datos técnicos.
- **Medidas:** Control 13 px · Caption 12 px · Overline 12 px · Mono 12 px.
- **API:** `size` control/caption/overline/mono · `tone` · `children`. · `className` (string, clase adicional del consumidor)
- **Verificación:** ejemplo `<Text size="caption">` en la ficha del portal (`website/docs/componentes/text.md`).

## 15 · Prospect Card — `prospecto`

- **Categoría:** Datos · **Estado:** Estable · **Selector:** `.pcard`
- **Propósito:** resumir un prospecto construido sobre Card; prioriza nombre, ciudad, puntaje y estado; una sola acción.
- **API:** `prospect` (`objeto`), `score` (`number`), `status` (`objeto`), `onClick` (`() =&gt; void`) y `className` (string).
- **Anatomía:** avatar 32 px con radio full, nombre 14/20, ciudad 12/16, puntaje 24/28 sobre 100, Badge con punto y texto, acción de bajo peso visual.
- **Tokens:** `--btc-bg-surface`, `--btc-border-subtle`, `--btc-radius-md`, `--btc-elevation-2`, `--btc-focus-ring-color`.
- **Estados:** reposo plano; hover eleva a elevación 2; seleccionada con borde de foco y check (nunca solo color).
- **A11y:** el estado se comunica con texto además del punto de color; foco visible; una sola acción.
- **Verificación:** radio 8 px; sin sombra en reposo; estado con texto accesible.

## 41 · Widget (contenedor) — `widget`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** contenedor común de la familia Widgets; nunca mezcla datos de dos organizaciones.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, organization` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-space-4`, `--btc-radius-md`, `--btc-border-subtle`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** radio 8 px; rejilla 1/2/4 con altura igual; sin overflow a 375/768/1440 (medición real pendiente).

## 43 · Prospecting Funnel — `embudo`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** cuatro etapas en orden Descubrir → Investigar → Calificar → Gestionar con conteo y % de paso.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, stages, showRate` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-chart-1`, `--btc-chart-2`, `--btc-chart-3`, `--btc-chart-4`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** tabla con caption equivalente al gráfico; máximo 4 tonos categóricos.

## 44 · Research Queue — `cola-investigacion`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** conteo del worker en cola, en curso y fallidas con reintento; patrón de /prospecting, no panel de operación.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, states, retryLabel` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-success`, `--btc-error`, `--btc-space-8`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** estado con marcador y texto; reintento de 44 px.

## 45 · To Qualify — `por-calificar`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** lista corta de empresas pendientes de calificación con puntaje y enlace a la vista filtrada.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, limit, href` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-space-3`, `--btc-border-subtle`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** enlace de 44 px; tabla con caption.

## 46 · Top Prospects — `top-prospectos`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** mini tabla empresa, calificación y última actividad ordenada por calificación.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, limit, sort` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-space-2`, `--btc-text-secondary`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** tabla con caption; fecha relativa y absoluta.

## 47 · Recent Activity — `actividad-reciente`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** línea de tiempo de actividad de prospección con fecha relativa y absoluta.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, limit` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-border-subtle`, `--btc-text-secondary`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** tabla con caption; sin `aria-live`.

## 48 · Discovery Sources — `fuentes-descubrimiento`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** barras horizontales ordenadas por aporte, con «Otros» agrupando el resto.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, groups, otherLabel` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-chart-1`, `--btc-chart-2`, `--btc-chart-3`, `--btc-chart-4`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** «Ver como tabla»; etiquetas directas; ΔE ≥ 8 entre series.

## 49 · Data Quality — `calidad-datos`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** completitud por campo de la ficha de empresa: nombre, sector, ciudad y contacto.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, fields, threshold` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-chart-1`, `--btc-chart-3`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** «Ver como tabla»; sin acento coral.

## 50 · Qualification Distribution — `distribucion-calificacion`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** barras por nivel de calificación con valor directo.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, levels` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-chart-2`, `--btc-chart-4`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** «Ver como tabla»; máximo 4 tonos.

## 51 · No Follow-up — `sin-seguimiento`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** empresas sin actividad en N días dentro de /crm, ordenadas por antigüedad.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, days, href` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-space-4`, `--btc-border-subtle`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** enlace de 44 px; tabla con caption.

## 52 · Active Organization — `organizacion-activa`

- **Categoría:** Widget · **Estado:** Estable · **Selector:** `.widget-card` (patrón sobre Card + Badge)
- **Propósito:** resumen de miembros y uso de la organización activa, sin mezclar organizaciones.
- **API:** `kind`, `span` (1–4), `size` (`sm | md | lg`), `period`, `loading`, `retryLabel`, `stale`. `, organization, members` · `className` (string, clase adicional del consumidor)
- **Anatomía:** cabecera con título, periodo, alcance de la organización activa, ayuda con Tooltip y menú de acciones; cuerpo; pie con enlace a la vista de la etapa; píldoras de medida.
- **Tokens:** `--btc-space-4`, `--btc-radius-md`
- **Estados:** loading (skeleton), vacío (guion + motivo), error con reintento y dato desactualizado («Actualizado hace N min»).
- **A11y:** anatomía numerada, Hacer/Evitar/Accesibilidad, gráficos con «Ver como tabla», tabla con `aria-label` y `role="img"` con resumen; API con `aria-label` sin caption; estado con marcador y texto; 44 px; `prefers-reduced-motion`; sin `aria-live`.
- **Verificación:** tabla con caption; organización mostrada en la cabecera.

## 03 · LinkButton — `link-button`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.link-button`
- **Propósito:** enlace con apariencia de botón; conserva navegación real con `href` y aplica estilos del DS. Se usa en el pie de los Widgets.
- **API:** `href`, `tone` (`brand · neutral`), `emphasis` (`soft · strong · outline · quiet`), `size` (`sm · md · lg`), `iconStart` / `iconEnd`, `label` (string, texto visible; alternativa a `children`), `className` (string, clase adicional del consumidor).
- **Anatomía:** raíz `<a>` con `href`, etiqueta de acción, iconos opcionales con `aria-hidden`, radio md de 8 px y altura táctil de 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-3`, `--text-btc-control`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** reposo, hover con fondo reforzado, foco visible y deshabilitado con `aria-disabled`.
- **A11y:** iconos `aria-hidden`, foco visible con `--btc-focus-ring-width · --btc-focus-ring-offset · --btc-focus-ring-color · --btc-focus-ring-radius`, nombre accesible con acción y destino.
- **Verificación:** `min-height` ≥ 44 px; pie de Widget con `tone=brand · emphasis=soft`.

## 18 · BackButton — `back-button`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.btn--ghost`, `.btn--outline`
- **Propósito:** acción "Volver" accesible con `history.back` o `href` real; conserva foco y nombre accesible.
- **API (glosario v1.0.0-draft):** `emphasis` (`quiet | outline`), `iconStart` (`arrow-left`), `href`, `useHistoryBack` (default `true`), `fallbackHref`, `onNavigate`, `href`, `useHistoryBack` (default `true`), `fallbackHref`, `onNavigate`, `children` (default "Volver"), `className` (string, clase adicional del consumidor).
- **Anatomía:** raíz `button` con `type="button"` o `a` con `href`; icono `aria-hidden`; etiqueta visible; radio md; altura táctil de 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-2`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** reposo, hover sobre `--btc-bg-raised`, foco visible y `fallbackHref` sin historial.
- **A11y:** icono `aria-hidden` y texto visible; foco visible; sin `aria-live`; retorno de foco a la vista de origen.
- **Verificación:** renderiza `a` cuando hay `href`; uso de `history.length > 1` antes de `history.back()`.

## 02 · CopyButton — `copy-button`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.btn--ghost`, `.btn--outline`, `.btn--primary`
- **Propósito:** copiar texto al portapapeles con feedback visual por icono, texto y color; nunca solo color.
- **API:** `text`, `label` (nombre accesible; antes `aria-label`) <!-- VOCAB-LEGACY -->, `defaultText`, `successText`, `icon` / `successIcon`, `feedbackDuration` (default 2000), `emphasis` (`quiet | outline | strong`; antes `variant`) <!-- VOCAB-LEGACY -->, `size` (`sm | md | lg`), `onCopy(success)`, `disabled`, `className` (string, clase adicional del consumidor).
- **Icono:** usa `iconStart`; el origen del icono se declara en su categoría.
- **Anatomía:** `button` con `type="button"`, icono `aria-hidden`, etiqueta visible, radio md y altura táctil de 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-2`, `--btc-success`, `--btc-success-bg`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** reposo, copiado (icono `check` + `successText` + fondo de éxito), deshabilitado y error sin `aria-live`.
- **Verificación:** el botón se deshabilita mientras `copied` es verdadero; temporizador limpio al desmontar.

## 17 · NavLink — `nav-link`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.nav-link`
- **Propósito:** enlace de navegación con estado activo, icono y badge; teclado nativo del `a` sin handlers extra.
- **API:** `href`, `children`, `iconStart`, `badge`, `badgeTone` (`neutral | brand | success | warning | danger | info`), `active`, `disabled`, `align` (`start | center`), `padding` (`sm | md | lg`), `className` (string, clase adicional del consumidor).
- **Anatomía:** `a` con `href`, icono `aria-hidden`, etiqueta truncada, badge con nombre accesible, radio md y altura táctil de 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-2`, `--btc-border-focus`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** reposo, activo con `aria-current="page"`, deshabilitado con `aria-disabled` y `tabindex="-1"`, foco visible.
- **Verificación:** `aria-current` solo en el enlace activo; `badge` numérico con texto «N notificaciones».

## 01 · ThemeToggle — `theme-toggle`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.btn--ghost`
- **Propósito:** alternar entre tema claro, oscuro y sistema con persistencia en `localStorage` (`btc-theme`).
- **API:** `themes` (`light | dark | system`), `value`, `defaultValue` (default `system`), `kind` (`button | dropdown`; antes `variant`) <!-- VOCAB-LEGACY -->, `size` (`sm | md | lg`), `showLabel` (antes `showLabels`) <!-- VOCAB-LEGACY -->, `onChange`, `className` (string, clase adicional del consumidor).
- **Anatomía:** botón o menú con icono `sun`/`moon`, etiqueta opcional, chevron en dropdown y opción activa con check; altura táctil de 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-2`, `--btc-border-focus`, `--btc-focus-ring-color`, `--btc-duration-base`.
- **Estados:** reposo, activo, foco visible y deshabilitado; sin `aria-live` al cambiar de tema.
- **Verificación:** aplica `data-theme` sobre `documentElement`; reacciona a `prefers-color-scheme`.

## 26 · Skeleton — `skeleton`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.widget-skeleton`
- **Propósito:** placeholder de carga con forma acorde al contenido final; decorativo y sin foco.
- **API:** `kind` (`text | rect | circle | card | table-row`; antes `variant`) <!-- VOCAB-LEGACY -->, `width`, `height`, `lines` (default 1), `animated` (default `true`), `className` (string, clase adicional del consumidor).
- **Anatomía:** superficie `--btc-bg-raised`, radios sm/md/full, apilamiento de líneas con gap 8 px y última línea al 75 %.
- **Tokens:** `--btc-bg-raised`, `--btc-radius-sm`, `--btc-radius-md`, `--btc-radius-full`, `--btc-space-2`.
- **Estados:** animado o estático; `prefers-reduced-motion` detiene el pulso.
- **Verificación:** `aria-hidden` cuando está dentro de contenido etiquetado; sin `aria-live` ni foco.

## 25 · LoadingState — `loading-state`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `[role="status"]`
- **Propósito:** estados de carga spinner, skeleton, inline y pantalla completa con texto accesible.
- **API:** `kind` (`spinner | skeleton | inline | full`; antes `variant`) <!-- VOCAB-LEGACY -->, `label` (texto para lectores de pantalla; default «Cargando…»), `text` (visible heredado) <!-- VOCAB-LEGACY -->, `size` (`sm | md | lg`), `skeletonLines` (default 3), `skeletonWidth`, `fullScreen`, `className` (string, clase adicional del consumidor).
- **Anatomía:** contenedor `role="status"`, indicador `aria-hidden`, etiqueta visible opcional; pantalla completa con superficie centrada y elevación 3.
- **Tokens:** `--btc-color-coral-600`, `--btc-elevation-3`, `--btc-radius-lg`, `--btc-duration-slow`.
- **Estados:** reposo, inline, skeleton, full; sin `aria-live` sobre `role="status"`.
- **Verificación:** el indicador es `aria-hidden`; `prefers-reduced-motion` detiene el giro; `text` queda como alias de compatibilidad.

## 16 · DropdownMenu — `dropdown-menu`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `[role="menu"]`
- **Propósito:** menú desplegable compuesto con trigger, contenido en portal, items, casillas, opciones radio, separador y etiqueta; navegación WAI-ARIA APG.
- **API:** `placement` (`start | end | center`; antes `align`) <!-- VOCAB-LEGACY -->, `side` (`top | bottom | start | end`; antes `left|right`) <!-- VOCAB-LEGACY -->, `sideOffset`, `avoidCollisions`, `modal`, `onOpenChange`, `className` (string, clase adicional del consumidor). `Trigger` exige `label`.
- **Anatomía:** trigger `aria-haspopup="menu"` + `aria-expanded`; contenido `role="menu"` en portal con elevación 2 y radio md; items con `menuitem`, `menuitemcheckbox` y `menuitemradio`.
- **Tokens:** `--btc-elevation-2`, `--btc-radius-md`, `--btc-border-default`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** cerrado, abierto, foco en items, deshabilitado; Escape cierra y devuelve el foco.
- **Verificación:** flechas/Home/End recorren items; sin `aria-live`; contenido fuera de contenedores con `overflow: hidden`.

## 24 · ErrorState — `error-state`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `[role="alert"]`
- **Propósito:** comunicar un error con título, mensaje, reintento, descarte y detalles técnicos colapsables.
- **API:** `kind` (`default | inline | toast`; antes `variant`) <!-- VOCAB-LEGACY -->, `title`, `message`, `onRetry`, `retryLabel`, `onDismiss`, `details`, `size` (`sm | md | lg`), `className` (string, clase adicional del consumidor).
- **Icono:** `iconStart` para el icono de reposo y `successIcon` para el de éxito.
- **Anatomía:** contenedor `role="alert"` con fondo `--btc-error-bg`, icono `aria-hidden`, texto de error y `<details>` para trazas.
- **Tokens:** `--btc-error`, `--btc-error-bg`, `--btc-radius-lg`, `--btc-elevation-3`, `--btc-duration-fast`.
- **Estados:** reposo, reintento, descarte y detalles expandidos; elevación 3 solo en `kind="toast"`.
- **Verificación:** icono y texto acompañan siempre al color; botones de 44 px; sin `aria-live` sobre `role="alert"`.

## 23 · ErrorPage — `error-page`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.error-page`
- **Propósito:** página de error completa para 401, 403, 404, 500, 503, mantenimiento y sin conexión; compone BackButton, Button e Icon.
- **API:** `code` (`401 | 403 | 404 | 500 | 503 | maintenance | offline`), `title`, `message`, `action`, `secondaryAction`, `showBack` (antes `showBackButton`) <!-- VOCAB-LEGACY -->, `onBack`, `centered` (default `true`), `className` (string, clase adicional del consumidor). `action.onClick` → `action.onSelect`. <!-- VOCAB-LEGACY -->
- **Anatomía:** contenedor centrado con `min-height: 60vh`, BackButton opcional, icono semántico en círculo full, código en display, título H2, mensaje y acciones de 44 px.
- **Tokens:** `--btc-text-display-size`, `--btc-radius-full`, `--btc-radius-lg`, `--btc-focus-ring-color`.
- **Estados:** una o dos acciones, con o sin botón Volver, centrado; sin `aria-live` por ser una página.
- **Verificación:** el foco vuelve a la vista de origen con BackButton; el color nunca es el único indicador del error.

## 06 · Label — `label`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.field__label`
- **Propósito:** etiqueta nativa accesible para controles; soporta requerido, ayuda y estado inválido.
- **API:** `children`, `htmlFor`, `required`, `hint` (antes `helpText`) <!-- VOCAB-LEGACY -->, `invalid` (antes `error`) <!-- VOCAB-LEGACY -->, `size` (`sm | md | lg`), `className` (string, clase adicional del consumidor).
- **Anatomía:** `label` con `htmlFor`, texto en tipografía control 600, marcador de requerido `aria-hidden`, ayuda y error asociados con `aria-describedby`.
- **Tokens:** `--text-btc-control`, `--btc-error`, `--btc-space-1`.
- **Estados:** reposo, requerido, con ayuda e inválido; el error nunca depende solo del color.
- **Verificación:** `htmlFor` apunta al ID del control; ayuda y error se asocian por `aria-describedby`.

## Huecos de catálogo cerrados en Fase 3i

- **Card:** se documentan y muestran las variantes Image, Horizontal (`orientation`), CTA, With Link, `raised` y `bordered`; la API usa `raised`, `bordered`, `orientation`, `padding` y el Header usa `dismissible`, `onDismiss`, `dismissLabel` e `iconStart`.
- **Breadcrumbs:** variante With Button documentada; se retira `placeholder`; `appearance` se conserva porque la anatomía describe «Solid: fondo superficial».
- **Typography:** `subtitle-1`/`subtitle-2` se documentan como variantes de **Heading**; `overline` se documenta como variante de **Text** (con `t-overline`). Decisión: Subtitle es jerarquía de encabezado y Overline es estilo de texto corto.

## Props de estado y control (Fase 3j)

| Ficha       | Props añadidas                                                                |
| ----------- | ----------------------------------------------------------------------------- |
| Checkbox    | `checked`, `defaultChecked`, `indeterminate`, `onChange(checked)`             |
| Switch      | `checked`, `defaultChecked`, `onChange(checked)`                              |
| TextField   | `value`, `defaultValue`, `onChange(value)`, `label`, `hint`, `errorMessage`   |
| TextArea    | `value`, `defaultValue`, `onChange(value)`                                    |
| Select      | `options`, `value`, `defaultValue`, `onChange(value)`, `placeholder`, `label` |
| Tabs        | `value`, `defaultValue`, `onChange(value)`                                    |
| Accordion   | `open`, `defaultOpen`, `onOpenChange(open)`                                   |
| Dialog      | `open`, `onOpenChange(open)`                                                  |
| Progress    | `value` (0–100; sin valor = indeterminado), `label`                           |
| Toast       | `duration` (ms)                                                               |
| Badge       | `children` (texto o número)                                                   |
| Button      | props nativas de `<button>` (`type`, `onClick`, `href` si aplica)             |
| Image       | `src`, `alt` (obligatorio; `alt=""` solo si es decorativa)                    |
| Avatar      | `src`, `alt`, `children`, `label`                                             |
| Breadcrumbs | `emphasis` (`default                                                          | solid`) en lugar de `appearance` |
| Heading     | `level` (h1–h6), `kind` (`heading                                             | subtitle-1                       | subtitle-2`) |
| Text        | `size` (`control                                                              | caption                          | overline     | mono`) |
| ErrorPage   | `action.onClick`, `showBack` (excepción documentada)                          |

Las fichas con estado tienen demo «Controlado». `onChange` recibe el valor, nunca el evento.

## Variantes con demo (Fase 3j)

La matriz completa está en `docs/COBERTURA-VARIANTES.md`: 77/77 variantes del catálogo con demo visual. Typography: Subtitle se documenta como variante de Heading y Overline como variante de Text.

## 53 · EmptyState — `empty-state`

- **Categoría:** Feedback · **Estado:** Estable · **Selector:** `.card` (patrón sobre superficie con borde)
- **Propósito:** estado vacío ilustrado que explica qué falta y ofrece una acción concreta; nunca depende solo del color.
- **API:** `title` (obligatorio), `description`, `illustration` (`default | folder | inbox | users | package | target | building | building2`; nombres por conciliar con el repo), `action` (`label`, `onClick`, `emphasis`, `iconStart`), `secondaryAction` (`label`, `onClick`), `size` (`sm | md | lg`), `centered` (default `true`), `className` (string, clase adicional del consumidor).
- **Equivalencias:** el peso heredado de la acción pasa a `emphasis` y el icono heredado a `iconStart`. <!-- VOCAB-LEGACY -->
- **Anatomía:** superficie con radio lg, icono en círculo full con fondo suave, título como encabezado, descripción y acciones de 44 px.
- **Tokens:** `--btc-radius-lg`, `--btc-radius-full`, `--btc-info-bg`, `--btc-focus-ring-color`.
- **Estados:** con una o dos acciones, sin descripción y sin centrar; sin `aria-live` por ser estado inicial.
- **Verificación:** icono `aria-hidden`, nombre accesible en las acciones y target de 44 px.

## 54 · Icon — `icon`

- **Categoría:** Primitiva · **Estado:** Estable · **Selector:** `.icon`, `[data-icon]`
- **Propósito:** primitiva visual única; tamaño, peso de trazo y color por tokens; nunca tiene lógica ni estado.
- **API:** `name` (string, id del símbolo en sprite), `size` (`xs · sm · md · lg · xl`), `stroke` (`thin · normal · bold`), `tone` (`primary · secondary · muted · brand · on-brand`), `role` (`img | presentation`), `className` (string).
- **Anatomía:** `<svg>` con `<use href="#i-{name}">`, dimensiones del contenedor iguales a `--btc-icon-size-xs · sm · md · lg · xl`, trazo `stroke-width` según `stroke`, `currentColor` heredado.
- **Tokens:** `--btc-icon-size-xs · sm · md · lg · xl`, `--btc-icon-stroke-thin · normal · bold`, `--btc-text-primary · secondary · muted · brand · on-brand`.
- **Estados:** solo visual; deshabilitado usa `tone="muted"`.
- **A11y:** `role="img"` con `aria-label` si semántico; `role="presentation"` si decorativo.
- **Verificación:** `getComputedStyle('.icon--md').width === '24px'`.

## 55 · Box — `box`

- **Categoría:** Contenido · **Estado:** Estable · **Selector:** `.box`
- **Propósito:** contenedor de layout neutro; radio, padding, borde y sombra declarativos; no impone semántica.
- **API:** `radius` (`none · xs · sm · md · lg · xl · full`), `padding` (`none · xs · sm · md · lg · xl`), `border` (`none · hairline · default · strong`), `elevation` (`0 · 1 · 2 · 3`), `background` (`app · surface · raised · transparent`), `className` (string).
- **Anatomía:** `<div>` con variables de radio, padding, borde y sombra aplicadas vía estilo inline o clase utilitaria; sin hijos obligatorios.
- **Tokens:** `--btc-radius-sm · md · lg · full`, `--btc-space-0 · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 12 · 16 · 20 · 24`, `--btc-border-subtle · default · strong · focus`, `--btc-elevation-1 · 2 · 3 · 4 · 5`, `--btc-elevation-1 · 2 · 3 · 4 · 5`, `--btc-bg-app · surface · raised`.
- **Estados:** solo visual; no interactivo.
- **A11y:** sin rol; el consumidor asigna semántica si procede.
- **Verificación:** radio y padding computados igualan los tokens declarados.

## 56 · Radio — `radio`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.radio`
- **Propósito:** elegir una opción mutuamente exclusiva; grupo semántico con nombre compartido.
- **API:** `name` (string, obligatorio), `value` (string, obligatorio), `checked` (`boolean`), `defaultChecked` (`boolean`), `disabled` (`boolean`), `invalid` (`boolean`), `children` (`nodo`, etiqueta), `onChange(value)` (`fn`), `className` (string).
- **Anatomía:** input nativo `type="radio"` (opacity 0) dentro de `<label>`; anillo visual 20 px con `accent-color: btc-action-primary`; etiqueta 13/20; descripción opcional 12/17; foco con anillo 2 px.
- **Tokens:** `--btc-action-primary`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`, `--btc-text-primary`, `--btc-text-secondary`, `--btc-border-focus`.
- **A11y:** `<legend>` para el grupo; input nativo con `aria-required` si procede; área táctil 24×24 (SC 2.5.8).
- **Verificación:** grupo con mismo `name` — solo uno marcado; foco visible en label.

## 57 · DownloadButton — `download-button`

- **Categoría:** Acción · **Estado:** Estable · **Selector:** `.btn--download`, `.link-button--download`
- **Propósito:** acción de descarga con nombre de archivo, icono y feedback; nunca navega.
- **API:** `href` (string, URL del archivo), `filename` (string, nombre sugerido), `label` (texto visible, default "Descargar"), `iconStart` (`download` por defecto), `tone` (`brand · neutral`), `emphasis` (`strong · soft · outline · quiet`), `size` (`sm · md · lg`), `onDownload` (`fn`), `disabled` (`boolean`), `className` (string).
- **Anatomía:** `<a>` con `href`, `download`, etiqueta + icono `aria-hidden`, radio md, altura 44 px.
- **Tokens:** `--btc-radius-md`, `--btc-space-3`, `--text-btc-control`, `--btc-action-primary`, `--btc-focus-ring-color`, `--btc-duration-fast`.
- **Estados:** reposo, hover, foco, deshabilitado, descargando (spinner + texto "Descargando…").
- **A11y:** nombre accesible incluye acción y nombre de archivo; `aria-live="polite"` en feedback.
- **Verificación:** `download` attribute presente; foco visible 2 px.

## 58 · FileUpload — `file-upload`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.file-upload`
- **Propósito:** subir uno o varios archivos con validación, progreso y lista gestionable.
- **API:** `accept` (string, MIME/extensiones), `multiple` (`boolean`), `maxSize` (bytes), `maxFiles` (number), `onChange(files)`, `onError(error, file)`, `onProgress(progress, file)`, `label` (texto), `hint` (texto), `disabled` (`boolean`), `invalid` (`boolean`), `errorMessage` (string), `className` (string).
- **Anatomía:** zona drop 120 px mínimo, borde punteado `btc-border-default`, fondo `btc-bg-raised`; input oculto; lista de archivos con nombre, tamaño, progreso, acción eliminar; botón trigger 44 px.
- **Tokens:** `--btc-border-default`, `--btc-border-focus`, `--btc-bg-raised`, `--btc-radius-md`, `--btc-space-3`, `--btc-success`, `--btc-error`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** reposo, hover (drop activo), drag-over, subiendo (barra por archivo), error por archivo, completado.
- **A11y:** `role="region"` con `aria-label`; input nativo asociado; progreso con `role="progressbar"`; error vía `aria-describedby`; teclado: Enter/Espacio en trigger, Escape cancela subida.
- **Verificación:** drop zone ≥ 120 px; archivo inválido muestra error y no se añade a la lista.

## 59 · NumberField — `number-field`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.number-field`
- **Propósito:** entrada numérica con stepper, precisión y límites; hereda API de TextField.
- **API:** `value` (number), `defaultValue` (number), `onChange(value)`, `min` (number), `max` (number), `step` (number, default 1), `precision` (decimales, default 0), `size` (`md · lg`), `appearance` (`default · filled · outline`), `invalid` (`boolean`), `disabled` (`boolean`), `placeholder` (string), `label` (string), `hint` (string), `errorMessage` (string), `className` (string).
- **Anatomía:** control 44 px con botones stepper ± de 32 px a la derecha; foco en control; etiqueta/ayuda/error como TextField.
- **Tokens:** `--btc-bg-app`, `--btc-border-default`, `--btc-border-focus`, `--btc-radius-md`, `--btc-space-2`, `--btc-text-primary`, `--btc-text-muted`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** default, hover (stepper visible), focus, error, disabled.
- **A11y:** `type="number"` nativo; `aria-valuemin/valuemax`; stepper con `aria-label` "Incrementar/Decrementar"; etiqueta visible.
- **Verificación:** stepper incrementa/decrementa en `step`; `min/max` clampa el valor.

## 60 · PasswordField — `password-field`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.password-field`
- **Propósito:** entrada de contraseña con toggle de visibilidad, medidor de fuerza y autocompletado seguro.
- **API:** `value` (string), `defaultValue` (string), `onChange(value)`, `onBlur()`, `showStrength` (`boolean`), `strengthMeter` (`fn`), `size` (`md · lg`), `appearance` (`default · filled · outline`), `invalid` (`boolean`), `disabled` (`boolean`), `placeholder` (string), `label` (string), `hint` (string), `errorMessage` (string), `autoComplete` (`current-password · new-password`), `className` (string).
- **Anatomía:** control 44 px con botón toggle (ojo) a la derecha; opcional barra de fuerza debajo (3 segmentos); etiqueta/ayuda/error como TextField.
- **Tokens:** `--btc-bg-app`, `--btc-border-default`, `--btc-border-focus`, `--btc-radius-md`, `--btc-space-2`, `--btc-success`, `--btc-warning`, `--btc-error`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** default, hover, focus, error, disabled; toggle alterna `type="password"|"text"`.
- **A11y:** botón toggle con `aria-label` "Mostrar/Ocultar contraseña"; `aria-describedby` en fuerza/error; `autocomplete` correcto.
- **Verificación:** toggle cambia `type`; fuerza refleja `strengthMeter(value)`.

## 61 · Slider — `slider`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.slider`
- **Propósito:** seleccionar un valor o rango en un intervalo continuo; teclado y toque.
- **API:** `min` (number, default 0), `max` (number, default 100), `step` (number, default 1), `value` (number), `defaultValue` (number), `values` ([number, number] para rango), `defaultValues` ([number, number]), `onChange(value|values)`, `onChangeEnd(value|values)`, `orientation` (`horizontal · vertical`), `disabled` (`boolean`), `marks` (object), `label` (string), `className` (string).
- **Anatomía:** track 8 px altura, radio full, fondo `btc-bg-raised`; thumb 20 px con sombra; rango rellena `btc-action-primary`; marcas opcionales con etiquetas.
- **Tokens:** `--btc-bg-raised`, `--btc-action-primary`, `--btc-radius-full`, `--btc-elevation-2`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** default, hover (thumb crece), focus (anillo), disabled (opacidad 0.5), dragging.
- **A11y:** `role="slider"` con `aria-valuemin/valuemax/valuenow`; teclado flechas/Home/End/PageUp/PageDown; foco visible; `aria-orientation`.
- **Verificación:** flechas mueven en `step`; `values` ordenadas (min < max).

## 62 · Steps — `steps`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.steps`
- **Propósito:** progreso secuencial de etapas con estado actual, completadas y pendientes; accesible por teclado.
- **API:** `items` (array: `{label, description?, status: 'completed'|'current'|'pending', icon?, href?}`), `orientation` (`horizontal · vertical`), `size` (`sm · md · lg`), `onNavigate(index)`, `className` (string).
- **Anatomía:** lista `ol`; item con círculo 32 px (completado=check, actual=anillo, pendiente=línea), label 13/20, description 12/17; conector 2 px entre items.
- **Tokens:** `--btc-space-4`, `--btc-success`, `--btc-action-primary`, `--btc-border-subtle`, `--btc-text-primary`, `--btc-text-muted`, `--btc-radius-full`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** completed (check verde), current (anillo coral), pending (línea subtle), disabled (opacidad 0.5).
- **A11y:** `ol` con `aria-label`; item actual `aria-current="step"`; navegación con flechas; foco visible en cada paso.
- **Verificación:** `aria-current` solo en paso actual; conector no rompe en móvil.

## 63 · PhoneField — `phone-field`

- **Categoría:** Formulario · **Estado:** Estable · **Selector:** `.phone-field`
- **Propósito:** entrada de teléfono con selector de país, máscara y validación E.164.
- **API:** `value` (string, E.164), `defaultValue` (string), `onChange(value)`, `onBlur()`, `defaultCountry` (ISO-2, default `CO`), `onlyCountries` (ISO-2[]), `preferredCountries` (ISO-2[]), `size` (`md · lg`), `appearance` (`default · filled · outline`), `invalid` (`boolean`), `disabled` (`boolean`), `placeholder` (string), `label` (string), `hint` (string), `errorMessage` (string), `className` (string).
- **Anatomía:** selector de país (bandera + código + nombre) 44 px; control con máscara dinámica; etiqueta/ayuda/error como TextField.
- **Tokens:** `--btc-bg-app`, `--btc-border-default`, `--btc-border-focus`, `--btc-radius-md`, `--btc-space-2`, `--btc-text-primary`, `--btc-text-muted`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`.
- **Estados:** default, hover, focus, error, disabled; selector abre panel con búsqueda.
- **A11y:** selector con `role="combobox"`; `aria-label` "Código de país"; control con `aria-describedby`; foco visible.
- **Verificación:** valor siempre E.164; país inválido muestra error.

## 64 · Drawer — `drawer`

- **Categoría:** Navegación · **Estado:** Estable · **Selector:** `.drawer`, `[role="dialog"]`
- **Propósito:** panel lateral deslizante para tareas contextuales; modal en móvil, no modal en desktop; retorno de foco.
- **API:** `open` (`boolean`), `defaultOpen` (`boolean`), `onOpenChange(open)`, `placement` (`start · end`), `size` (`sm · md · lg · full`), `dismissible` (`boolean`), `dismissLabel` (string), `children` (`nodo`), `className` (string).
- **Anatomía:** backdrop (modal en móvil) al 62 %; panel max-w 400 px (sm) / 560 px (md) / 720 px (lg), altura 100 %, radio 0 en bordes de viewport, sombra 3; header con título y cerrar; cuerpo con scroll; footer opcional.
- **Tokens:** `--btc-bg-app`, `--btc-border-default`, `--btc-radius-md`, `--btc-elevation-3`, `--z-btc-drawer`, `--btc-focus-ring-width`, `--btc-focus-ring-offset`, `--btc-focus-ring-color`, `--btc-focus-ring-radius`, `--btc-duration-base`, `--btc-ease-standard`.
- **Estados:** cerrado, abriendo (slide), abierto, cerrando (slide), backdrop click (si dismissible).
- **A11y:** `role="dialog"` con `aria-modal="true"` en móvil; `aria-labelledby` en título; Escape cierra; foco inicial en primer elemento enfocable; retorno al trigger.
- **Verificación:** en móvil `aria-modal="true"`; foco retorna al trigger al cerrar; slide 250 ms `ease-standard`.
