---
title: Estado de la migración
sidebar_label: Estado de la migración
sidebar_position: 3
---

# Estado de la migración

## Qué se migró

| Contenido de referencia                                 | Destino en este sitio                                                                               |
| :------------------------------------------------------ | :-------------------------------------------------------------------------------------------------- |
| `docs/introduccion.md`                                  | [Introducción](introduccion.md)                                                                     |
| `docs/fundamentos/color.md`                             | [Color](fundamentos/color.md)                                                                       |
| `docs/fundamentos/tipografia.md`                        | [Tipografía](fundamentos/tipografia.md)                                                             |
| `docs/fundamentos/espaciado-y-layout.md`                | [Espaciado](fundamentos/espaciado-y-layout.md)                                                      |
| `docs/fundamentos/elevacion-y-bordes.md`                | [Elevación y bordes](fundamentos/elevacion-y-bordes.md)                                             |
| `docs/fundamentos/iconografia.md`                       | [Iconografía](fundamentos/iconografia.md)                                                           |
| `docs/fundamentos/movimiento.md`                        | [Movimiento](fundamentos/movimiento.md)                                                             |
| `docs/TOKENS.md`, `docs/tokens.md`                      | [Referencia de tokens](tokens/referencia.md)                                                        |
| `docs/patrones.md`                                      | [Patrones](patrones.md)                                                                             |
| `docs/accesibilidad.md`                                 | [Accesibilidad](accesibilidad.md)                                                                   |
| `docs/contribucion-y-versionado.md`                     | [Contribución](guias/contribuir.md)                                                                 |
| `docs/MIGRACION-REPO.md`                                | [Guía de migración](guias/guia-migracion.md)                                                        |
| `docs/COBERTURA-v1.0.0.md`, `inventario-componentes.md` | [Matriz de correspondencia](matriz-correspondencia.md)                                              |
| `docs/tokens/especificacion-api.md`                     | Páginas individuales de los 66 componentes públicos                                                 |
| `docs/**` (76 archivos, `v1.0.0-draft`)                 | Contenido migrado a secciones: ADRs, Arquitectura, Gobernanza, Especificaciones, Glosario, Recursos |
| `docs/seguridad.md`                                     | [Seguridad](seguridad.md)                                                                           |

La carpeta `docs/` de la raíz se conserva como material de referencia; su contenido se publica en secciones del portal (ADRs, Arquitectura, Gobernanza, Especificaciones, Glosario y Recursos). Es material documental, no la fuente de verdad de la API.

## Fuente de verdad

- **Código**: `src/` (barrel `src/index.ts` y exports de `package.json`), validado con React 19.3.1.
- **Dependencias**: `package.json` y `pnpm-lock.yaml` (pnpm 12.23.0).
- **Estilos**: `src/styles/tokens.css` y `src/styles/globals.css`.
- **Demostraciones**: `.storybook/` y `src/components/**/*.stories.tsx`.

## Pendientes

1. **Widgets de dominio implementados como presentacionales**: `ProspectCard` y los 10 widgets de dashboard (`v1.0.0-draft`) reciben datos por props y no contienen lógica de negocio, catálogos ni acceso a datos. Las 64 fichas de referencia tienen equivalente React.
2. **Vocabulario canónico adoptado**: `tone`/`emphasis`, `appearance`/`invalid`, `iconStart`/`iconEnd`, `kind` (Skeleton, LoadingState, ErrorState), `placement` (Tooltip, Drawer, DropdownMenu, Select, Dialog, Toast), `density` (Table), `showBack` (ErrorPage) y `options`/`placement` (ThemeToggle). Los nombres legacy se conservan únicamente como aliases deprecados; `Button` no tiene aliases. Stories, tests y docs usan la API canónica.
3. **Gates de la documentación de referencia** (`check:contrast`, `validate-ds`, `index.html`, `sprite.svg`) no existen en este repositorio. Los documentos que los citan se conservan como referencia. La paleta categórica de `src/styles/tokens.css` incorpora los ajustes CVD documentados en `DOCS_COMPLIANCE_SUMMARY.md` (`coral-300`, `caution-500`, `hazard-500`, `blueprint-300`, más `cat-5` y `cat-7`), y ahora sí existe un gate propio: `pnpm check:cvd` simula protanopia, deuteranopia y tritanopia (Machado, severidad 0.6) y exige ΔE ≥ 8 (OKLab ×100) en los 28 pares de `--btc-viz-cat-*`. Está integrado en `test:static` y acompañado de `scripts/check-cvd.test.mjs`. `DOCS_COMPLIANCE_SUMMARY.md` sigue siendo un registro histórico de `v1.0.0-draft`, no una lista de pendientes vigente.
4. **Regresión visual**: los specs existentes usan `#storybook-root` y los story IDs reales; se añadieron specs para los 32 componentes nuevos y las baselines se regeneraron con aprobación explícita del propietario del DS. `e2e/visual/snapshots/` se ignora deliberadamente en `.gitignore` (decisión del DS Owner): no se versiona y debe regenerarse en cada checkout con `pnpm test:visual --update-snapshots`. El helper `e2e/support/utils.ts` se corrigió para eliminar los timeouts intermitentes.
5. **`docs/` raíz**: se mantiene deliberadamente como material de referencia y se versionará junto con el resto del cambio. Se publica en las secciones indicadas arriba para hacerlo navegable en el portal. No existe un script de sincronización automática: la fuente de verdad sigue siendo `src/` y las páginas publicadas; el riesgo de divergencia se documenta aquí.
6. **Archivos residuales retirados (decisión tomada)**: `src/fonts.ts` y `src/icons/sprite.svg` fueron eliminados del árbol por decisión del propietario (2026-11-27): eran copias sin seguimiento del repositorio de origen, sin imports ni referencias; la API de fuentes vigente es `@buildertechco/ui/lib/fonts` y los iconos usan el wrapper de `lucide-react`. `src/fonts.ts` además compilaba código muerto dentro de `dist/` sin sub-ruta exportada.
7. **Compatibilidad de consumidores React 18**: el peer sigue siendo `>=18.3` y los tipos de desarrollo son 19.3.3; no se ejecutó una app consumidora con React 18. `test:consumer` valida Vite/Tailwind con la dependencia instalada (React 19).

## Correcciones aplicadas en esta rama

- **`tailwind-merge`**: la configuración de `src/lib/classnames` no conocía la escala de texto vigente (`btc-body-l`, `btc-overline`) y eliminaba tamaños de texto al combinarlos con roles de color. Actualizada a la escala de `globals.css`.
- **Utilidades `transition-btc-*`**: `check:design` las exige y los componentes las usaban, pero no estaban definidas en `globals.css`. Definidas vía `@utility` (`colors`, `opacity`, `transform`, `shadow`).
- **Clases migradas a la escala vigente**: `text-btc-body-s` → `text-btc-control`, `text-btc-heading-l/m/s` → `text-btc-h2/h3/h4`, `bg-btc-muted` → roles existentes, `h-btc-control` → `h-btc-btn-md`.
- **Ejemplos corregidos**: `patrones.md` (API real de `useToast`, `Table` con ordenación/selección nativas, densidad existente), `dropdown-menu.md` (`aria-label` obligatorio del trigger), `dialog.md` (ejemplo autocontenido), `demos-storybook.mdx` (id real de story y embed con `StoryEmbed`).
