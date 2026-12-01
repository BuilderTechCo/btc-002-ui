---
name: '@buildertechco/ui Design System'
description: 'B2B SaaS design system for BuilderTech Prospect — tokens, globals, and documentation'
colors:
  # Primary — Coral (Action/Brand) — WCAG AA adjusted scale
  coral-50: '#fff7f4'
  coral-100: '#ffe5dc'
  coral-200: '#ffc6b5'
  coral-300: '#ffa68d'
  coral-400: '#ff8364'
  coral-500: '#e84b29'
  coral-600: '#c24229'
  coral-700: '#a83422'
  coral-800: '#86291c'
  coral-900: '#651f16'
  coral-950: '#3a0f0b'

  # Secondary — Forest (Brand/Deep)
  forest-50: '#f4f7f5'
  forest-100: '#e1e8e5'
  forest-200: '#bdcac4'
  forest-300: '#9aaca5'
  forest-400: '#789087'
  forest-500: '#57756a'
  forest-600: '#365a4e'
  forest-700: '#29493f'
  forest-800: '#1d3931'
  forest-900: '#152b25'
  forest-950: '#11241f'

  # Tertiary — Blue (Informational)
  blue-50: '#eff6ff'
  blue-100: '#dbeafe'
  blue-200: '#bfdbfe'
  blue-300: '#93c5fd'
  blue-400: '#60a5fa'
  blue-500: '#3b82f6'
  blue-600: '#2563eb'
  blue-700: '#1d4ed8'
  blue-800: '#1e40af'
  blue-900: '#1e3a8a'
  blue-950: '#172554'

  # Critical — Red (Error/Destructive)
  red-50: '#fef2f2'
  red-100: '#fee2e2'
  red-200: '#fecaca'
  red-300: '#fca5a5'
  red-400: '#f87171'
  red-500: '#ef4444'
  red-600: '#dc2626'
  red-700: '#b91c1c'
  red-800: '#991b1b'
  red-900: '#7f1d1d'
  red-950: '#450a0a'

  # Caution — Amber (Warning)
  caution-50: '#fffbeb'
  caution-100: '#fef3c7'
  caution-200: '#fde68a'
  caution-300: '#fcd34d'
  caution-400: '#fbbf24'
  caution-500: '#f59e0b'
  caution-600: '#d97706'
  caution-700: '#b45309'
  caution-800: '#92400e'
  caution-900: '#78350f'
  caution-950: '#451a03'

  # Neutral Warm (Bridge Light/Dark)
  neutral-50: '#fbfcfa'
  neutral-100: '#f2f3ed'
  neutral-200: '#e3e6de'
  neutral-300: '#b7beb6'
  neutral-400: '#8e9890'
  neutral-500: '#66736c'
  neutral-600: '#515b55'
  neutral-700: '#3c4540'
  neutral-800: '#292f2c'
  neutral-900: '#171b18'
  neutral-950: '#0e1210'

  # Semantic Roles (Light)
  bg-app: '#fbfcfa'
  bg-surface: '#f2f3ed'
  bg-raised: '#e3e6de'
  bg-brand: '#c24229'
  text-primary: '#0e1210'
  text-secondary: '#515b55'
  text-muted: '#3c4540'
  text-brand: '#c24229'
  text-on-brand: '#ffffff'
  border-subtle: '#e3e6de'
  border-default: '#d1d6ce'
  border-strong: '#a8aeaa'
  border-focus: '#c24229'
  action-primary: '#c24229'
  action-hover: '#a83422'
  action-pressed: '#86291c'
  success: '#166534'
  success-bg: '#dcead6'
  warning: '#b45309'
  warning-bg: '#fdf3f0'
  error: '#b91c1c'
  error-bg: '#fee2e2'
  info: '#1d4ed8'
  info-bg: '#dbeafe'

  # Semantic Roles (Dark)
  bg-app-dark: '#11241f'
  bg-surface-dark: '#1d3931'
  bg-raised-dark: '#29493f'
  bg-brand-dark: '#c24229'
  text-primary-dark: '#fbfcfa'
  text-secondary-dark: '#b7beb6'
  text-muted-dark: '#b7beb6'
  text-brand-dark: '#ff8364'
  text-on-brand-dark: '#ffffff'
  border-subtle-dark: '#29493f'
  border-default-dark: '#8e9890'
  border-strong-dark: '#b7beb6'
  border-focus-dark: '#ff8364'
  action-primary-dark: '#c24229'
  action-hover-dark: '#a83422'
  action-pressed-dark: '#86291c'
  success-dark: '#4ade80'
  success-bg-dark: '#152b25'
  warning-dark: '#fbbf24'
  warning-bg-dark: '#78350f'
  error-dark: '#f87171'
  error-bg-dark: '#450a0a'
  info-dark: '#60a5fa'
  info-bg-dark: '#172554'
typography:
  display:
    fontFamily: 'Space Grotesk, Inter, system-ui, sans-serif'
    fontSize: 'clamp(2rem, 2.1rem + 0.2vw, 2.25rem)'
    fontWeight: 800
    lineHeight: 1.11
    letterSpacing: '-0.035em'
  headline:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(1rem, 1.05rem + 0.1vw, 1.125rem)'
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: '-0.01em'
  body:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)'
    fontWeight: 400
    lineHeight: 1.55
  body-lg:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)'
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)'
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)'
    fontWeight: 500
    lineHeight: 1.35
  overline:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    fontSize: 'clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)'
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: '0.08em'
    textTransform: 'uppercase'
  mono:
    fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
    fontSize: 'clamp(0.75rem, 0.75rem, 0.8125rem)'
    fontWeight: 500
    lineHeight: 1.5

rounded:
  xs: '2px'
  sm: '4px'
  md: '8px'
  lg: '12px'
  xl: '16px'
  '2xl': '24px'
  full: '999px'

spacing:
  '0': '0px'
  '1': '4px'
  '2': '8px'
  '3': '12px'
  '4': '16px'
  '5': '20px'
  '6': '24px'
  '7': '28px'
  '8': '32px'
  '10': '40px'
  '12': '48px'
  '16': '64px'
  '20': '80px'
  '24': '96px'

components:
  button-primary:
    backgroundColor: '{colors.action-primary}'
    textColor: '{colors.text-on-brand}'
    rounded: '{rounded.md}'
    padding: '12px 16px'
    height: '44px'
    typography: '{typography.label}'
  button-primary-hover:
    backgroundColor: '{colors.action-hover}'
    textColor: '{colors.text-on-brand}'
    rounded: '{rounded.md}'
    padding: '12px 16px'
    height: '44px'
  button-primary-pressed:
    backgroundColor: '{colors.action-pressed}'
    textColor: '{colors.text-on-brand}'
    rounded: '{rounded.md}'
    padding: '12px 16px'
    height: '44px'
  button-primary-outline:
    backgroundColor: 'transparent'
    textColor: '{colors.action-primary}'
    rounded: '{rounded.md}'
    padding: '12px 16px'
    height: '44px'
    borderColor: '{colors.action-primary}'
    borderWidth: '1px'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '12px 16px'
    height: '44px'
  button-ghost-hover:
    backgroundColor: '{colors.bg-raised}'
    textColor: '{colors.text-primary}'
  input-default:
    backgroundColor: '{colors.bg-app}'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '10px 12px'
    height: '44px'
    borderColor: '{colors.border-default}'
    borderWidth: '1px'
  input-focus:
    backgroundColor: '{colors.bg-app}'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '10px 12px'
    height: '44px'
    borderColor: '{colors.border-focus}'
    borderWidth: '2px'
    outlineOffset: '2px'
    outlineColor: '{colors.border-focus}'
  card-default:
    backgroundColor: '{colors.bg-surface}'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '{spacing.6}'
    borderColor: '{colors.border-subtle}'
    borderWidth: '1px'
  card-raised:
    backgroundColor: '{colors.bg-raised}'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '{spacing.6}'
    boxShadow: '0 4px 12px 2px rgba(14,18,16,0.14)'
  dialog-default:
    backgroundColor: '{colors.bg-app}'
    textColor: '{colors.text-primary}'
    rounded: '{rounded.md}'
    padding: '24px'
    maxHeight: '85vh'
    borderColor: '{colors.border-default}'
    borderWidth: '1px'
  tooltip-default:
    backgroundColor: '{colors.text-primary}'
    textColor: '{colors.bg-app}'
    rounded: '{rounded.sm}'
    padding: '8px 12px'
    fontSize: '{typography.caption.fontSize}'
---

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->

# Design System: @buildertechco/ui

## Overview

**Creative North Star: "The Precision Field Guide"**

El sistema de diseño de BuilderTech Prospect es una **guía de campo para equipos B2B densos** — SDRs, RevOps, founders que viven en tablas, filtros, pipelines. No es un marketing kit; es un toolkit operativo. La estética nace de la restricción: calor controlado (Neutral Warm + Coral) sobre una base técnica (Forest dark, tipografía fluida, spacing 4px). Cada token existe para resolver un problema real de densidad, contraste o mantenimiento cross-theme.

**Key Characteristics:**

- **Density-first**: Tokens de densidad (compact/comfortable/spacious) para tablas B2B, no global
- **Coral as signal, not decoration**: Una sola responsabilidad semántica — acción primaria
- **Fluid by default**: Tipografía clamp() mobile-first, sin breakpoints mágicos
- **Dark = Forest, Light = Neutral Warm**: Temas verdaderamente distintos, no inversiones
- **Tokens como única verdad**: Primitivas → Semánticos → `@theme inline` → Tailwind v4 utilities
- **WCAG AA no negociable**: Contrast checks automatizados en CI, known limitations documentados

## Colors

La paleta se organiza en **cuatro familias funcionales** + neutrales cálidos puente. Cada familia tiene rampas 50–950; los roles semánticos (light/dark) consumen primitivas, nunca valores directos.

### Primary — Coral Terracotta

- **Coral Ember** (`#c24229` / `coral-600`): Acción primaria universal — botones, focus rings, links. Invariante cross-theme (mismo hex en light/dark). Rareza = señal.
- **Coral Glow** (`#ff8364` / `coral-400`): Hover/brand text en dark mode. Más suave para legibilidad sobre forest-950.
- **Coral Ash** (`#fdf3f0` / `coral-50`): Backgrounds de warning, ghost hover light. Tint sutil, nunca saturado.

### Secondary — Forest Deep

- **Forest Canopy** (`#11241f` / `forest-950`): `bg-app` dark. Profundo, no negro — reduce fatiga visual en sesiones largas.
- **Forest Understory** (`#1d3931` / `forest-800`): `bg-surface` dark — cards, paneles.
- **Forest Moss** (`#29493f` / `forest-700`): `bg-raised` dark — modales, dropdowns.
- **Forest Fern** (`#57756a` / `forest-500`): Success states, data-viz sequential start. Verde funcional, no decorativo.

### Tertiary — Blue Informational

- **Blue Signal** (`#3b82f6` / `blue-500`): Info states, links secundarios, data-viz categórico #3. Distinto de Coral (acción) y Forest (brand).

### Critical — Red Destructive

- **Red Alert** (`#b91c1c` / `red-700`): Error states, destructive actions. WCAG AA verificado sobre red-100/red-950.

### Neutral Warm — The Bridge

- **Warm Paper** (`#fbfcfa` / `neutral-50`): `bg-app` light. Blanco roto con amarillo — armoniza con Forest dark.
- **Warm Stone** (`#f2f3ed` / `neutral-100`): `bg-surface` light — cards, paneles.
- **Warm Slate** (`#e3e6de` / `neutral-200`): `bg-raised` light — modales, dropdowns.
- **Warm Ink** (`#0d1511` / `neutral-950`): `text-primary` light. Negro suave, no puro.
- **Warm Muted** (`#66736c` / `neutral-500`): primitiva intermedia; `text-muted` usa `warm-700` en light y `warm-300` en dark para cumplir 4,5:1.

**Named Rules:**

**The One Voice Rule.** Coral (`coral-600`) aparece en ≤10% de cualquier pantalla. Su rareza es la señal. No usar en badges, borders decorativos, tags, ni data-viz series.

**The Canvas vs Surface Rule.** `Canvas` es el **lienzo base**: fondos puros/blanco real sobre los que se asienta la app (página, backdrop, app shell). `Surface` es una **capa UI** apilada sobre ese lienzo: cards, paneles, dropdowns, modales — siempre con elevación. Ambas coexisten y no son intercambiables: no uses `surface-*` para el fondo raíz ni `canvas-*` para una capa elevada. En light, `bg-app = canvas-100` y `bg-surface = surface-*`; en dark, Forest asume ambos papeles (`bg-app = forest-950`, `bg-surface = forest-800`) para dar identidad al tema.

**The Forest Dark Rule.** En dark mode, Forest reemplaza a Neutral para todas las superficies (app, surface, raised). Neutral solo vive en bordes strong y texto muted. Esto evita "gris oscuro genérico" y da identidad de marca al tema oscuro.

**The Status Color Reservation Rule.** Success/Warning/Error/Info son colores de _estado_, nunca de _serie_. Una gráfica nunca usa success como "serie 4". Cada estado viaja con icono + label, nunca solo color.

**The Neutral Warm Bridge Rule.** Neutral Warm es la única familia que sirve a ambos temas sin cambio de hue. Light lo usa para superficies; dark lo usa para texto muted y bordes strong. Esta continuidad reduce cognitive load cross-theme.

## Typography

**Display Font:** Space Grotesk (hero marketing, números grandes) — _solo marketing/landing_
**Body Font:** Inter (todo UI: headings, body, labels, controls) — _workhorse_
**Label/Mono Font:** JetBrains Mono (código, IDs, tokens, data, timestamps) — _technical_

**Character:** Inter es la voz funcional — legible en densidades altas, pesos 400–800. Space Grotesk entra solo cuando el número _es_ el mensaje (hero stats, pricing). JetBrains Mono separa lo técnico de lo narrativo.

### Hierarchy

- **Display** (800, `clamp(2rem, 2.1rem + 0.2vw, 2.25rem)`, 1.11, -0.035em): Hero marketing, landing pages. _No en app._
- **Headline / H1** (700, `clamp(1.375rem, 1.35rem + 0.15vw, 1.5rem)`, 1.2, -0.02em): 1 por vista — página, dashboard, modal principal.
- **Title / H2** (600, `clamp(1rem, 1.05rem + 0.1vw, 1.125rem)`, 1.25, -0.01em): Secciones mayores, sidebar groups, card headers.
- **Title / H3** (600, `clamp(0.875rem, 0.88rem + 0.08vw, 0.9375rem)`, 1.35): Subsecciones, widget titles, table headers.
- **Title / H4** (600, `clamp(0.75rem, 0.78rem + 0.06vw, 0.8125rem)`, 1.4): Cards, list items, form legends.
- **Body L** (400, `clamp(0.875rem, 0.9rem + 0.08vw, 0.9375rem)`, 1.6): Texto largo — descripciones, help text, empty states.
- **Body** (400, `clamp(0.8125rem, 0.84rem + 0.06vw, 0.875rem)`, 1.55): Base — párrafos, labels, table cells.
- **Label / Control** (600, `clamp(0.75rem, 0.78rem + 0.05vw, 0.8125rem)`, 1.4): Botones, inputs, selects, action labels.
- **Caption** (500, `clamp(0.75rem, 0.75rem, 0.8125rem)`, 1.35): Metadata, timestamps, row counts, badges.
- **Overline** (600, `clamp(0.6875rem, 0.68rem + 0.05vw, 0.75rem)`, 1.45, 0.08em, uppercase): Section tags, category labels, navigation pills.
- **Mono** (500, `clamp(0.75rem, 0.75rem, 0.8125rem)`, 1.5): Código inline, IDs, tokens, hash values, CLI output.

**Named Rules:**

**The Fluid-First Rule.** Todas las escalas usan `clamp()` mobile-first. No hay breakpoints tipográficos — el viewport hace el trabajo. Esto elimina "text-lg md:text-xl" en favor de tokens semánticos.

**The Mono-for-Technical Rule.** JetBrains Mono _solo_ para contenido técnico (código, IDs, tokens, CLI). Nunca para labels, buttons, o body text. Inter 600 cubre "control/label" con mejor legibilidad.

**The Single Display Rule.** Space Grotesk = Display only. Si no es hero marketing/landing, usa Inter H1. Evita "dos display faces compitiendo".

## Layout

**Spatial Model:** 4px base unit (`--btc-space-1`). Todos los spacing, padding, gaps, radii son múltiplos de 4px. Sin excepciones.

**Container:** Max-width 1120px (`--btc-layout-content-max-width`), padding 32px (`--btc-layout-content-padding = space-8`). Centrado automático.

**App Shell:**

- Topbar: 64px fijo (`--btc-layout-topbar-height`)
- Sidebar: 264px expandido / 76px colapsado (`--btc-layout-sidebar-width` / `--btc-layout-sidebar-collapsed-width`)
- Content: `calc(100% - sidebar)` con `overflow-y: auto`

**Density Tokens (para tablas B2B, no global):**

- Compact: 0.75× padding/height
- Comfortable: 1× (baseline)
- Spacious: 1.25× padding/height

**Responsive:** Fluid clamp() typography + container queries para componentes. Breakpoints solo en layout shell (sidebar collapse, topbar stack). Viewport matrix validada: 360→1920px.

**Named Rules:**

**The Density-Is-Local Rule.** Density tokens se aplican a tablas, data grids, list views — _nunca_ a botones, inputs, cards, spacing global. Un botón compacto rompe touch targets.

**The Container-Query Rule.** Componentes que cambian layout (card→stack, table→cards) usan `@container` queries, no `@media`. El componente conoce su ancho, no el viewport.

## Elevation & Depth

**Philosophy:** Tonal layering + sombras semánticas. Light usa `rgba(warm-950, 0.1–0.26)`; Dark usa `rgba(0,0,0, 0.4–0.8)` con spread progresivo para que la elevación sea perceptible sobre Forest. No hay "shadows decorativos" — cada elevación tiene propósito semántico.

### Shadow Vocabulary

- **Elevation 1** (`0 1px 2px 1px rgba(..., 0.1/0.4)`): Separación sutil — cards en hover, dropdowns abiertos
- **Elevation 2** (`0 4px 12px 2px rgba(..., 0.14/0.5)`): **Default card shadow** — surface sobre app
- **Elevation 3** (`0 12px 32px 3px rgba(..., 0.18/0.6)`): Dropdowns, popovers, tooltips complejos
- **Elevation 4** (`0 20px 48px 4px rgba(..., 0.22/0.7)`): Modales, drawers, sidebars persistentes
- **Elevation 5** (`0 28px 64px 6px rgba(..., 0.26/0.8)`): Toasts, notifications, overlay crítico

**Named Rules:**

**The Flat-By-Default Rule.** Superficies son planas en reposo. Sombras aparecen solo como respuesta a estado (hover, elevation, focus, modal). No hay "card con sombra siempre".

**The Semantic-RGBA Rule.** Sombras usan `rgba(token-rgb, alpha)` — `warm-950-rgb` en light y `shadow-dark-rgb` (negro) en dark. Esto garantiza coherencia cross-theme sin duplicar valores.

## Shapes

**Form Language:** Esquinas redondeadas consistentes, bordes hairline (1px), sin sombras decorativas, sin border-radius extremos.

### Radius Scale

- **xs (2px):** Tags, contadores, chips de color, toast corners
- **sm (4px):** Inputs, selects, buttons xs/sm, tooltip
- **md (8px):** **Default** — buttons md/lg, cards, dialogs, popovers
- **lg (12px):** Modales grandes, sheet, drawer
- **xl (16px):** Hero sections, marketing containers
- **2xl (24px):** Marketing hero, empty state illustrations
- **full (999px):** Avatars, pills, progress rings, floating action

### Borders

- **Hairline (1px):** Default para cards, inputs, tables, dividers
- **Strong (2px):** Focus rings, error states, selected states
- **Color:** Semantic tokens (`border-subtle`, `border-default`, `border-strong`, `border-focus`) — nunca hardcoded

**Named Rules:**

**The 8px Default Rule.** `md` (8px) es el radius por defecto para todo componente interactivo. Excepciones documentadas: xs/sm para dense, lg+ para marketing, `xs` (2px) para chips de color (swatches) y `0` para el item activo del sidebar (la barra coral de 4px queda a ras del borde).

**The No-Pill-Default Rule.** `full` (999px) solo para avatars, pills, FABs. Botones, inputs, cards usan `md`. Pills son un _variant_, no el default.

## Components

### Buttons

**Character:** Tactil y confiable — 3 tamaños (xs/sm deprecados), 4 variantes, estados completos, focus-visible obligatorio. **Mínimo 44px touch target (WCAG 2.5.5 AAA).**

- **Shape:** `rounded-md` (8px) default; `rounded-md` (8px) para lg/marketing
- **Primary:** `bg-coral-600 text-white` — `height-md` 44px, `px-md` 16px, `label` typography. Hover→`coral-700`, Pressed→`coral-800`, Focus→`ring-2 coral-600 offset-2`
- **Primary Outline:** `border-coral-600 text-coral-600 bg-transparent` — Hover→`bg-coral-600/10`
- **Info Outline:** `border-blue-500 text-blue-500 bg-transparent` — Para acciones secundarias informativas
- **Danger Outline:** `border-red-700 text-red-700 bg-transparent` — Destructivas no primarias
- **Ghost:** `text-primary bg-transparent` — Hover→`bg-raised` — Para acciones terciarias, navigation
- **Icon Button:** Square (height = width), `--btc-icon-btn-size-md` 44px default (AAA), `--btc-icon-btn-size-lg` 48px, `--btc-icon-btn-size-sm` 36px (compact only, not AAA)
- **Deprecated:** `btn-xs` (28px) y `btn-sm` (32px) — mantenidos solo en tokens para compatibilidad, no usar en código nuevo. Usar `btn-md` (44px) como mínimo.

### Inputs / Fields

**Character:** Precisos y predecibles — estados claros, density-aware. **Mínimo 44px touch target (WCAG 2.5.5 AAA).**

- **Shape:** `rounded-md` (8px), `height-md` 44px, `px-md` 12px
- **Default:** `bg-app border-default text-primary placeholder-muted`
- **Hover:** `border-strong`
- **Focus:** `border-focus ring-2 ring-focus ring-offset-2` — _token-driven, nunca hardcoded_
- **Error:** `border-error bg-error-bg text-error` + icon + message
- **Disabled:** `bg-surface text-muted cursor-not-allowed`
- **With Label:** Label usa `label` typography (600), gap-2 sobre input

### Cards / Containers

**Character:** Contenedores semánticos — surface/raised, bordes hairline, padding tokenizado.

- **Default (Surface):** `bg-surface border-subtle rounded-md p-6` — Content panels, widgets
- **Raised:** `bg-raised border-subtle rounded-md p-6 shadow-elevation-2` — Modals, dropdowns, popovers
- **Interactive:** Default + `hover:shadow-elevation-2 hover:border-default transition-shadow` — Clickable cards
- **Density-Aware:** Padding responde a `compact/comfortable/spacious` tokens

### Dialogs / Sheets / Popovers

**Character:** Modales con foco trap, elevación 4, max-height 85vh, scroll interno.

- **Shape:** `rounded-md` (8px), `bg-app`, `border-default`, `p-6` (24px)
- **Header:** `p-4` (16px/20px), `border-b border-subtle`, title `H3`, close button ghost top-right
- **Body:** Scrollable, max-h-[calc(85vh-120px)]
- **Footer:** `p-4`, `border-t border-subtle`, `flex justify-end gap-3`, primary action rightmost
- **Focus Trap:** Primer elemento enfocable al abrir, último al cerrar (return focus)

### Tooltips / Toasts

**Character:** Información contextual no bloqueante — tooltip hover/focus, toast auto-dismiss.

- **Tooltip:** `bg-text-primary text-bg-app rounded-sm px-3 py-2 text-caption` — `z-tooltip` (500), delay 200ms, offset 8px
- **Toast:** `bg-raised border-default rounded-md p-4 shadow-elevation-5` — `z-toast` (600), auto-dismiss 5s, action button ghost
- **Toast Variants:** Success (border-success), Warning (border-warning), Error (border-error), Info (border-info)

### Navigation (Sidebar)

**Character:** Densa, jerárquica, colapsable — 264px/76px, groups con labels overline.

- **Brand:** 64px height, mark 32px coral bg, text Inter 700/500
- **Nav Items:** `h-11` (44px), `px-3`, `text-body`, `rounded-md`, hover→`bg-raised`, active→`nav-active-bg` + barra coral de 4 px a todo el alto, `border-radius: 0` (excepción documentada)
- **Collapsed:** Solo icons (24px), tooltip on hover, width 76px
- **Groups:** Overline label (uppercase, 0.08em tracking), margin-top space-4

### Tables (Density-First)

**Character:** Escaneables, densos, accesorios — sticky headers, row hover, column resize.

- **Density Tokens:** `compact` (0.75×), `comfortable` (1×), `spacious` (1.25×) — aplican a cell padding + row height
- **Header:** `bg-surface text-muted overline`, `sticky top-0`, `border-b border-default`
- **Row:** `border-b border-subtle`, hover→`bg-raised`, selected→`bg-brand/5`
- **Cell:** `px-4 py-3` (comfortable), `text-body`, mono para IDs/numbers
- **Empty State:** Centered, `text-muted`, icon + copy + CTA

### Signature Component: **KPI de etapa**

**Character:** No 3 iguales — cada tile comunica distinto: hero number, sparkline, status badge, action.

- **Hero Number:** Display typography + label overline + trend indicator (coral/forest)
- **Sparkline:** Mini line chart (data-viz sequential) + current value label
- **Status Badge:** Large status pill (success/warning/error) + count + label
- **Action Tile:** Primary CTA button full-width + secondary ghost link

---

## Content

Esta sección define la voz, tono y convenciones de contenido para **BuilderTech Prospect**. Aplicable a toda la UI: componentes, patrones, documentación y comunicaciones.

### Principios de Voz (Voice Principles)

| Principio       | Descripción                           | Ejemplo ✅                                      | Ejemplo ❌                                                       |
| --------------- | ------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------- |
| **Claro**       | Lenguaje llano, sin jerga innecesaria | "Guarda los cambios"                            | "Persiste la configuración"                                      |
| **Conciso**     | Una idea por oración, palabras justas | "Error al conectar"                             | "Ha ocurrido un error inesperado durante el proceso de conexión" |
| **Útil**        | Dice qué pasó y qué hacer             | "Sin internet. Revisa tu conexión."             | "Error de red"                                                   |
| **Humano**      | Contracciones, voz activa, empatía    | "No encontramos tu proyecto"                    | "Proyecto no encontrado"                                         |
| **Consistente** | Mismos términos en toda la UI         | Siempre "Proyecto", nunca "Project" / "Trabajo" | Mezcla de términos                                               |

### Tono por Contexto (Tone Map)

| Contexto                       | Tono                               | Ejemplo                                                                                       |
| ------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| **Onboarding**                 | Acogedor, guía, motivador          | "¡Bienvenida! Vamos a configurar tu espacio en 3 pasos."                                      |
| **Dashboard / Operación**      | Profesional, eficiente, escaneable | "4 proyectos activos · 12 tareas pendientes"                                                  |
| **Error Crítico**              | Directo, calmado, accionable       | "No se pudo guardar. Intenta de nuevo en unos minutos."                                       |
| **Error Usuario (Validación)** | Específico, sin culpa              | "El email debe tener formato válido (ej: nombre@empresa.com)"                                 |
| **Éxito**                      | Confirmatorio, breve               | "Proyecto creado. Ya puedes invitar a tu equipo."                                             |
| **Estado Vacío**               | Invitación a la acción             | "No hay proyectos aún. Crea el primero para empezar."                                         |
| **Confirmación Destructiva**   | Serio, claro, dos pasos            | "Esto eliminará el proyecto 'Rediseño' y todos sus datos. Escribe 'ELIMINAR' para confirmar." |
| **Ayuda / Tooltip**            | Contextual, una frase              | "Tu clave API se usa para autenticar requests al backend."                                    |

### Vocabulario Controlado (Glossario)

| Término Canónico | Alias Prohibidos                      | Contexto                         |
| ---------------- | ------------------------------------- | -------------------------------- |
| Proyecto         | Project, Workspace, Space             | Navegación, breadcrumbs, títulos |
| Miembro          | Usuario, User, Colaborador            | Equipo, permisos, invitaciones   |
| Ajustes          | Settings, Configuración, Preferencias | Topbar, sidebar, onboarding      |
| Actividad        | Activity, Feed, Timeline              | Dashboard, notificaciones        |
| Plantilla        | Template, Blueprint                   | Crear proyecto, starter kits     |

### Reglas de Formato

#### Fechas y Horas

```markdown
# Formato por defecto (locale ES)

- Fecha corta: 19/11/2026
- Fecha larga: 19 de noviembre de 2026
- Fecha relativa: hace 2 horas, ayer, la semana pasada
- Hora: 14:30 (24h) / 2:30 PM (12h si locale US)
- ISO en APIs: 2026-11-19T14:30:00Z
```

#### Números

```markdown
- Separador miles: 1.234 (ES) / 1,234 (US)
- Decimal: 1.234,56 (ES) / 1,234.56 (US)
- Compacto: 1.2K, 1.5M (en tarjetas, tooltips)
- Porcentajes: 12.5% (siempre con % y decimal si < 100)
```

#### Moneda

```markdown
- EUR: 1.234,56 € (ES) / €1,234.56 (US)
- USD: $1,234.56
- En tablas compactas: €1.2K
```

#### Nombres Propios

```markdown
- Producto: BuilderTech Prospect (siempre completo en primera mención)
- Feature names: PascalCase (ej: "Smart Filters", "Team Workspaces")
- Variables técnicas: camelCase en docs para devs (ej: `projectId`)
- Keys de API: UPPER_SNAKE_CASE (ej: `API_KEY`)
```

### Microcopy Patterns

#### Botones (CTA)

| Acción                | Texto           | Longitud Máx |
| --------------------- | --------------- | ------------ |
| Primaria única        | Guardar cambios | 20 chars     |
| Crear nuevo           | Crear proyecto  | 18 chars     |
| Confirmar destructiva | Eliminar        | 10 chars     |
| Secundaria            | Cancelar        | 10 chars     |
| Navegación            | Volver          | 8 chars      |

#### Estados Vacíos

```
Estructura: [Icono] + [Título accionable] + [1 frase contexto] + [CTA principal]
Ejemplo:
  [Inbox] "No hay mensajes aún"
  "Cuando recibas uno, aparecerá aquí."
  [Btn: "Nuevo mensaje"]
```

#### Errores

```
Estructura: [Qué pasó] + [Por qué si útil] + [Qué hacer]
Ejemplo:
  "No se pudo conectar al servidor."
  "Verifica tu conexión e inténtalo de nuevo."
  [Btn: "Reintentar"]
```

#### Tooltips / Ayuda

```
Máx 2 líneas, 160 chars total.
Enfoque: "Qué hace esto" o "Formato esperado"
Ej: "Tu clave API autentica requests. Nunca la compartas."
```

#### Placeholders

```
Formato: "Ej: valor" o "Buscar..."
Ejemplos:
  "Ej: maria@empresa.com"
  "Buscar proyectos, personas..."
  "Ej: Rediseño Dashboard"
```

### Accesibilidad en Contenido

- **Alt text**: Descriptivo, no "imagen de..." — contexto funcional
- **Link text**: Significativo fuera de contexto ("Ver proyecto Rediseño" no "Ver más")
- **Button text**: Verbo + objeto ("Guardar cambios" no "Guardar")
- **Error messages**: Específicos, accionables, sin jerga técnica
- **Loading states**: "Cargando proyectos..." no "Loading..."
- **Empty states**: Siempre con CTA o próxima acción clara

### Internacionalización (i18n) — Preparación

```markdown
# Claves de traducción (estructura sugerida)

common:
save: "Guardar"
cancel: "Cancelar"
delete: "Eliminar"
confirm: "Confirmar"
close: "Cerrar"
loading: "Cargando..."
error: "Error"
success: "Éxito"

errors:
network: "Sin conexión. Revisa tu internet."
unauthorized: "Tu sesión expiró. Inicia sesión de nuevo."
forbidden: "No tienes permiso para esta acción."
not_found: "No encontrado."
validation: "Revisa los campos marcados."

empty:
projects: "No hay proyectos aún. Crea el primero."
messages: "No hay mensajes."
search: "Sin resultados para '{query}'."
```

---

## Do's and Don'ts

### Do:

- **Do** usar tokens semánticos (`bg-app`, `text-primary`, `border-default`) en lugar de primitivas (`neutral-50`, `neutral-950`, `neutral-300`) — los semánticos responden a theme.
- **Do** aplicar `clamp()` fluid typography a todo texto — elimina breakpoints tipográficos y media queries de font-size.
- **Do** reservar Coral (`coral-600`) exclusivamente para: botón primario, focus ring, link primario, brand text. Un uso por pantalla como máximo.
- **Do** usar density tokens (`compact/comfortable/spacious`) _solo_ en tablas, data grids, list views densas.
- **Do** escribir transiciones con tokens: `transition: var(--transition-duration-btc-base) var(--ease-standard)` — nunca valores hardcoded.
- **Do** usar `focus-visible` global (globals.css:284) + `focus-ring` utility para componentes custom — consistencia garantizada.
- **Do** validar contraste con `pnpm test:storybook` antes de commit — CI gate obligatorio.
- **Do** documentar data-viz paletas con ejemplos de uso y checks CVD Delta E ≥ 8 entre series adyacentes.
- **Do** migrar los tokens legacy del repo de origen → v1.0.0 usando aliases ya definidos en tokens.css — zero breaking changes.

### Don't:

- **Don't** usar primitivas de color directamente en componentes (`coral-500`, `forest-600`) — rompe dark mode y theming.
- **Don't** aplicar density tokens globalmente — botones, inputs, cards, spacing base siempre `comfortable` (1×).
- **Don't** crear nuevos valores de spacing/radius/typography fuera de la escala 4px / tokens definidos — polluta el sistema.
- **Don't** usar Space Grotesk fuera de Display (hero marketing) — Inter cubre todo UI con mejor legibilidad en densidad.
- **Don't** usar JetBrains Mono para labels, buttons, body text — solo código, IDs, tokens, CLI, data técnico.
- **Don't** hardcodear `z-index`, `focus-ring-offset`, `transition-duration` — tokens existen en tokens.css y globals.css @theme.
- **Don't** añadir sombras decorativas a cards en reposo — Flat-By-Default. Elevation = respuesta a estado.
- **Don't** usar status colors (success/warning/error/info) para data-viz series — son estado, no identidad.
- **Don't** commitear DESIGN.md sin regenerar `.impeccable/design.json` sidecar — el live panel queda stale.
- **Don't** ignorar "known limitations" en check-contrast.mjs sin documentación — cada ⚠️ debe tener justificación en código o docs.
