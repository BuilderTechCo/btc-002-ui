# 01 · Introducción

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** `DESIGN.md`, `CONTRIBUTING.md`

---

## Qué es

**@buildertechco/ui** es el sistema de diseño para **BuilderTech Prospect** — un B2B SaaS de descubrimiento, investigación, calificación y gestión de empresas prospecto — y sus **landing pages**.

No es un marketing kit; es un **toolkit operativo** para equipos densos: SDRs, RevOps, founders que viven en tablas, filtros, pipelines. La estética nace de la restricción: calor controlado (Neutral Warm + Coral) sobre una base técnica (Forest dark, tipografía fluida, spacing 4px). Cada token existe para resolver un problema real de densidad, contraste o mantenimiento cross-theme.

---

## Para Quién

| Audiencia                                   | Uso                                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------------- |
| **Equipo de producto (apps/web, apps/api)** | Consumir tokens vía `@import "@buildertechco/ui/styles/globals.css"` en Tailwind v4 |
| **Diseñadores**                             | Referencia visual en el portal (`website/`) y Figma (si existe)                     |
| **Ingeniería**                              | Tokens como única verdad — nunca hardcodear valores en componentes                  |
| **QA / Accesibilidad**                      | `pnpm test:storybook` y `pnpm test:storybook` en CI                                 |

---

## Principios de Diseño

| Principio                               | Descripción                                                                            |
| --------------------------------------- | -------------------------------------------------------------------------------------- |
| **Density-first**                       | Tokens de densidad (compact/comfortable/spacious) para tablas B2B, no global           |
| **Coral as signal, not decoration**     | Una sola responsabilidad semántica — acción primaria (botón, focus, link, brand text)  |
| **Fluid by default**                    | Tipografía `clamp()` mobile-first, sin breakpoints mágicos                             |
| **Dark = Forest, Light = Neutral Warm** | Temas verdaderamente distintos, no inversiones                                         |
| **Tokens como única verdad**            | Primitivas → Semánticos → `@theme inline` → Tailwind v4 utilities                      |
| **WCAG AA no negociable**               | Contrast checks automatizados en CI, known limitations documentados                    |
| **Flat-by-default**                     | Superficies planas en reposo; sombras solo como respuesta a estado                     |
| **Semantic RGBA**                       | Sombras usan `rgba(token-rgb, alpha)` — `neutral-950-rgb` light, `forest-950-rgb` dark |

---

## Cómo Empezar

### Instalación (pnpm)

```bash
# Desde el monorepo
pnpm install

# Como dependencia externa
pnpm add @buildertechco/ui
```

### CSS Global (Tailwind v4)

```css
@import '@buildertechco/ui/styles/globals.css';
```

### Solo Tokens (sin Tailwind)

```css
@import '@buildertechco/ui/styles/tokens.css';
```

### Documentación Local

```bash
# Documentación viva: portal Docusaurus
pnpm dev:docs    # http://localhost:3000
```

### Build CSS

```bash
pnpm run build   # genera dist/globals.css minificado
pnpm run check:design    # valida sin errores
```

---

## Gobernanza

| Rol                | Responsabilidad                                                             |
| ------------------ | --------------------------------------------------------------------------- |
| **DS Maintainers** | Aprobación final en cambios de tokens, breaking changes, version bumps      |
| **Contributors**   | Proponer cambios vía PR, seguir convenciones de tokens/nombrado             |
| **Consumers**      | Reportar issues, solicitar tokens vía issues (no PRs directos a tokens.css) |

**Regla de decisión:** Cambios de tokens requieren **2 aprobaciones de maintainers**. Cambios solo de documentación: 1 aprobación.

Ver detalle completo en [`contribucion-y-versionado.md`](contribucion-y-versionado.md) y [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Arquitectura de Tokens

```
tokens.css (fuente única)
├── @layer base
│   ├── Primitivas (5 familias × 11 pasos = 55 tokens)
│   │   ├── Forest (marca principal / dark theme)
│   │   ├── Coral (acción principal / CTA)
│   │   ├── Warm / Canvas / Surface (neutros cálidos puente light/dark)
│   │   ├── Blueprint (informativo / técnico)
│   │   ├── Caution (warning / ámbar)
│   │   └── Hazard (error / destructivo / rojo)
│   ├── Roles Semánticos — Light (:root)
│   ├── Roles Semánticos — Dark ([data-theme="dark"])
│   └── Aliases Legacy (169 líneas, @layer base, deprecados v2.0.0)
│
globals.css
├── @import "./tokens.css"
├── @import "tailwindcss"
├── @theme inline → mapea --btc-* a utilidades btc-*
│   ├── --color-btc-* (fondos, textos, bordes, acciones, estados)
│   ├── --radius-btc-* (xs..full)
│   ├── --shadow-btc-* (1..5 = elevation)
│   ├── --spacing-btc-* (0..24)
│   ├── --font-btc-*, --font-weight-btc-*, --leading-btc-*, --tracking-btc-*
│   ├── --text-btc-* (escalas semánticas completas: size + leading + weight + tracking)
│   └── --font-feature-btc-*, --font-variant-numeric-btc-*
├── @layer base (reset, base tipográfica, focus-visible global)
├── @layer utilities (utilidades tipográficas completas, density)
└── @layer components (patrones: btn, card, input, dialog, tooltip, table, sidebar)
```

---

## Versionado Actual

**<!-- VERSION -->v1.0.0-draft<!-- /VERSION -->** — Aliases legacy consolidados, migración a roles semánticos en progreso.

Ver [`contribucion-y-versionado.md`](contribucion-y-versionado.md#versionado).

---

## Enlaces Relacionados

- [Tokens Reference](TOKENS.md) — Referencia completa auto-generada
- [Design Spec](DESIGN.md) — Especificación canónica 8 secciones
- [Sidecar Machine-Readable](../.impeccable/design.json) — v1.2.0, score 19/20
- [Documentación Viva](../website/docs/introduccion.md) — Guía interactiva consumiendo globals.css
