# @buildertechco/ui — Documentación del Sistema de Diseño

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente de verdad:** `src/styles/tokens.css` (primitivas + roles semánticos) + `src/styles/globals.css` (`@theme static` + `@theme inline` de Tailwind v4)  
> **Portal publicado:** `website/` (Docusaurus + MDX). Esta carpeta es material de referencia de la migración `v1.0.0-draft`.

---

## Tabla de Estado por Sección

| Sección                          | Archivo                                | Estado        | DS-0X Origen | Notas                                                                  |
| -------------------------------- | -------------------------------------- | ------------- | ------------ | ---------------------------------------------------------------------- |
| Introducción                     | `introduccion.md`                      | ✅ Completa   | DS-00        | Qué es, principios, gobernanza                                         |
| Fundamentos — Color              | `fundamentos/color.md`                 | ✅ Completa   | DS-01        | 5 familias + roles semánticos light/dark                               |
| Fundamentos — Tipografía         | `fundamentos/tipografia.md`            | ✅ Completa   | DS-02        | Fluida clamp(), 3 familias, 10 escalas                                 |
| Fundamentos — Espaciado y Layout | `fundamentos/espaciado-y-layout.md`    | ✅ Completa   | DS-03        | Base 4px, density tokens, app shell                                    |
| Fundamentos — Elevación y Bordes | `fundamentos/elevacion-y-bordes.md`    | ✅ Completa   | DS-03        | 5 niveles, bordes hairline, radios                                     |
| Fundamentos — Iconografía        | `fundamentos/iconografia.md`           | ✅ Disponible | —            | No hay tokens de iconos en el repo                                     |
| Fundamentos — Movimiento         | `fundamentos/movimiento.md`            | ✅ Completa   | DS-03        | Duraciones, easings, reduced-motion                                    |
| Tokens                           | `tokens.md`                            | ✅ Completa   | DS-01/02/03  | Referencia completa auto-generada (ver `TOKENS.md`)                    |
| Componentes — Índice             | `componentes/README.md`                | ✅ Completa   | DS-04/05     | Botones, inputs, cards, dialogs, tooltips, sidebar, tablas, stat tiles |
| Componentes — Plantilla          | `componentes/_plantilla-componente.md` | ✅ Completa   | DS-04        | Estructura estándar para documentar componentes                        |
| Patrones                         | `patrones.md`                          | ✅ Completa   | DS-05        | Formularios, tablas, estados, navegación, notificaciones               |
| Accesibilidad                    | `accesibilidad.md`                     | ✅ Completa   | DS-00/01     | WCAG 2.2 AA, contraste, teclado, foco, checklist                       |
| Contenido y Voz                  | `contenido-y-voz.md`                   | ✅ Disponible | —            | No hay guía de voz/tono en el repo                                     |
| Recursos                         | `recursos.md`                          | ✅ Completa   | DS-00        | Enlaces a Figma, repo y paquete UI                                     |
| Contribución y Versionado        | `contribucion-y-versionado.md`         | ✅ Completa   | DS-00        | Proceso tokens/componentes, DoD, versionado, changelog                 |

---

## Mapeo DS-0X → Nueva Estructura

| DS Original                  | Secciones Nuevas                                                                                           | Archivos Principales                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **DS-00 Resumen**            | Introducción, Accesibilidad, Recursos, Contribución                                                        | `introduccion.md`, `accesibilidad.md`, `recursos.md`, `contribucion-y-versionado.md` |
| **DS-01 Color**              | fundamentos/color.md, tokens.md                                                                            | `fundamentos/color.md`, `tokens.md`                                                  |
| **DS-02 Tipografía**         | fundamentos/tipografia.md, tokens.md                                                                       | `fundamentos/tipografia.md`, `tokens.md`                                             |
| **DS-03 Fundamentos**        | fundamentos/espaciado-y-layout.md, fundamentos/elevacion-y-bordes.md, fundamentos/movimiento.md, tokens.md | `fundamentos/*.md`, `tokens.md`                                                      |
| **DS-04 Uso de componentes** | componentes/README.md, componentes/_plantilla-componente.md                                                | `componentes/README.md`, `componentes/_plantilla-componente.md`                      |
| **DS-05 Componentes**        | componentes/README.md, patrones.md                                                                         | `componentes/README.md`, `patrones.md`                                               |

---

## Secciones Disponibles

1. **`fundamentos/iconografia.md`** — No existen tokens de iconografía en `tokens.css`. El DS usa SVGs inline (`.od-icon`) sin sistema de tokens.
2. **`contenido-y-voz.md`** — No hay guía de tono, microcopy, mensajes de error ni formatos de fecha/número/moneda en el repo actual.

> **Nota:** Donde el contenido original existía en `DESIGN.md`, `TOKENS.md`, `CONTRIBUTING.md`, se ha migrado aquí y en el contenido se consolidó en esta documentación.

---

## Validación

Comandos disponibles en este repositorio:

```bash
pnpm format:check
pnpm quality:verify
pnpm test:static
pnpm test:storybook
pnpm test:consumer
pnpm build
pnpm build:storybook
pnpm build:docs
```

Los comandos `lint:css`, `build:css`, `check:contrast`, `check:cvd`, `check:tokens`, `check:all`, `lint:api`, `lint:css:fix`, `test:api-vocab`, `tokens:json`, `validate:ds` y `verify` pertenecían al repositorio de origen y **no existen aquí**. Las referencias del resto de esta documentación se han normalizado a los comandos equivalentes de este repositorio. `check:cvd` y `tokens:json` no tienen equivalente real: el análisis CVD y la exportación JSON de tokens siguen pendientes, como se registra en [`estado-migracion.md`](../website/docs/estado-migracion.md). El contraste se verifica con axe en Storybook y los cálculos documentados en `DOCS_COMPLIANCE_SUMMARY.md`.

---

## Estructura de Archivos

```
docs/                                  # Material de referencia (no destino publicado)
├── README.md                          # Este archivo — índice + estado + mapeo
├── introduccion.md                    # Qué es, para quién, principios, gobernanza
├── fundamentos/
│   ├── color.md                       # 5 familias primitivas + roles semánticos light/dark
│   ├── tipografia.md                  # 3 familias, 10 escalas fluidas clamp(), reglas
│   ├── espaciado-y-layout.md          # Base 4px, density tokens, app shell, container queries
│   ├── elevacion-y-bordes.md          # 5 niveles elevación, bordes hairline, radios 2px–999px
│   ├── iconografia.md                 # ✅ Disponible — sin tokens de iconos
│   └── movimiento.md                  # Duraciones, easings, prefers-reduced-motion
├── tokens.md                          # Referencia completa (ver también TOKENS.md en raíz)
├── componentes/
│   ├── README.md                      # Índice: botones, inputs, cards, dialogs, tooltips, sidebar, tablas, stat tiles
│   └── _plantilla-componente.md       # Estructura estándar para documentar cada componente
├── patrones.md                        # Formularios, tablas con filtros, estados vacío/carga/error, navegación, notificaciones
├── accesibilidad.md                   # Objetivo WCAG 2.2 AA, contraste, teclado, foco, checklist
├── contenido-y-voz.md                 # ✅ Disponible — sin guía de voz/tono
├── recursos.md                        # Figma, repo, paquete UI @buildertechco/ui
└── contribucion-y-versionado.md       # Proceso tokens/componentes, DoD, versionado semver, changelog
```

---

## Enlaces Rápidos a Archivos Raíz (Fuente de Verdad)

- **Tokens CSS:** [`../src/styles/tokens.css`](../src/styles/tokens.css) — única fuente de verdad (primitivas + roles + aliases legacy)
- **Globals CSS:** [`../src/styles/globals.css`](../src/styles/globals.css) — `@theme static` + `@theme inline` + reset/base/utils
- **Portal Docusaurus:** [`../website/docs/introduccion.md`](../website/docs/introduccion.md) — documentación publicada
- **Demos interactivas:** [`../website/docs/demos-storybook.mdx`](../website/docs/demos-storybook.mdx) — integración con Storybook
- **Tokens Reference:** [`TOKENS.md`](TOKENS.md) — referencia auto-generada
- **Design Spec:** [`DESIGN.md`](DESIGN.md) — especificación visual canónica
- **Contributing:** [`CONTRIBUTING.md`](CONTRIBUTING.md) — gobernanza y proceso
- **Pendientes de la migración:** [`../website/docs/estado-migracion.md`](../website/docs/estado-migracion.md)

> Los artefactos del repositorio de origen (`index.html`, `sprite.svg`, `.impeccable/design.json`, `scripts/check-*.mjs` del ES anterior) no existen aquí. `.github/workflows/ci.yml`, `.github/dependabot.yml` y `.github/workflows/release.yml` sí existen y usan los scripts reales de `package.json`.

---

## Contrato <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

- **Spec maestro:** [`especificaciones/SPEC-v1.0.0.md`](especificaciones/SPEC-v1.0.0.md) — objetivo, comandos, estructura, estilo, testing y límites.
- **Ficha técnica:** [`especificaciones/FICHA-TECNICA.md`](especificaciones/FICHA-TECNICA.md) — 41 componentes con anatomía, tokens, estados, a11y y verificación.
- **Decisiones (ADRs):** [`decisions/`](decisions/) — ADR-001 a ADR-006.
- **Plan de trabajo:** [`tasks/plan.md`](tasks/plan.md) y [`tasks/todo.md`](tasks/todo.md).

## Documentación de la migración v1.0.0

- [Plan v1.0.0](PLAN-v1.0.0.md) — fases, casillas y salida real de instrumentos.
- [Cobertura v1.0.0](COBERTURA-v1.0.0.md) — repo / fichas / catálogo.
- [Glosario de API](glosario-api.md) — vocabulario propio y equivalencias.
- [Alturas por size](especificaciones/ALTURAS-v1.0.0.md) — tabla verificada contra tokens.
- [Ficha técnica](especificaciones/FICHA-TECNICA.md) — 27 componentes.
- [Migración al repo](MIGRACION-REPO.md) — insumo de traslado, sin ramas ni PRs.
- [Auditoría de cierre](../AUDITORIA_VISUAL_UX_DS.md) — sección 15.
