# @buildertechco/ui

> **Design System de BuilderTech**: componentes React, tokens `--btc-*` y tema claro/oscuro sobre Tailwind CSS v4, como base común de la interfaz de los productos de la empresa.
>
> - **Configuración mínima**: con Tailwind CSS v4, importas `globals.css` y los tokens `--btc-*` quedan disponibles como utilidades (`bg-btc-app`, `text-btc-text-primary`, `rounded-btc-md`…). No hace falta `tailwind.config.ts`.
> - **Sin librerías de componentes de terceros**: Dialog, Select, DropdownMenu, Toast y el resto están escritos sobre HTML nativo, con el tema claro/oscuro resuelto por roles semánticos y no por colores sueltos.
> - **Coherencia verificada por máquina**: `pnpm check:design` valida reglas visuales y prohíbe lógica de negocio (red, acceso a datos) en la librería; `pnpm test:static` encadena tipos, lint, contrato de exports y documentación.
>
> Se versiona y publica de forma independiente en GitHub Packages. Consulta el [CHANGELOG](CHANGELOG.md) para la versión publicada y el estado de cada versión.

[![Version](https://img.shields.io/badge/version-0.5.9-blue)](CHANGELOG.md) [![Node](https://img.shields.io/badge/node-%3E%3D26-green)](https://nodejs.org/) [![pnpm](https://img.shields.io/badge/pnpm-12.23.0-orange)](https://pnpm.io/) [![React](https://img.shields.io/badge/react-19.3.1-61dafb)](https://react.dev/) [![Tailwind](https://img.shields.io/badge/tailwind-4.3.5-38bdf8)](https://tailwindcss.com/) [![Storybook](https://img.shields.io/badge/storybook-11.0.7-ff4785)](https://storybook.js.org/)
[![CI](https://github.com/BuilderTechCo/btc-002-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/BuilderTechCo/btc-002-ui/actions/workflows/ci.yml)
[![Release](https://github.com/BuilderTechCo/btc-002-ui/actions/workflows/release.yml/badge.svg)](https://github.com/BuilderTechCo/btc-002-ui/actions/workflows/release.yml)
[![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-restricted-blue)](https://github.com/BuilderTechCo/btc-002-ui/packages)

## En cifras

| Métrica         | Estado verificado (2026-12-22 · v0.5.9 borrador)                                                                      |
| :-------------- | :-------------------------------------------------------------------------------------------------------------------- |
| **Componentes** | 66 públicos (16 base + 7 primitivas + 32 de la ampliación 0.4.x)                                                      |
| **Tests**       | 976 unit/integration (71 archivos) + 735 tests de stories en 65 archivos; 712 snapshots visuales; 55 specs Playwright |
| **Diseño**      | `check:design`: 0 violaciones (12 reglas + guardarraíl)                                                               |
| **Temas**       | Light y dark con roles semánticos y ratios WCAG documentados                                                          |
| **UI externa**  | 0 dependencias: Dialog, Select, DropdownMenu, Toast… son nativos                                                      |
| **Storybook**   | Catálogo de 65 archivos de stories con controles, viewports, tema, a11y y component tests                             |
| **Docs**        | Portal Docusaurus + MDX y demos integradas de Storybook                                                               |

---

## 🚀 Inicio Rápido

### Instalación desde GitHub Packages

El paquete se publica en el scope que corresponde al owner del repositorio (`BuilderTechCo`):

```bash
# Configurar credenciales del usuario (no guardar el token en el repositorio).
# NODE_AUTH_TOKEN debe contener un PAT con read:packages.
npm config set --location=user //npm.pkg.github.com/:_authToken "$NODE_AUTH_TOKEN"

# Instalar desde la raíz del monorepo.
pnpm --filter @buildertech/web add @buildertechco/ui@0.1.0
```

El ejemplo usa `0.1.0` como referencia mínima estable. Consulta el [CHANGELOG](CHANGELOG.md) para la versión publicada vigente antes de instalar (en preparación: `0.5.9`).
La raíz del monorepo configura `@buildertechco:registry=https://npm.pkg.github.com` en `.npmrc`; las credenciales se configuran a nivel de usuario porque pnpm 12 no expande variables de entorno para tokens en un `.npmrc` versionado. En GitHub Actions, configura `GITHUB_TOKEN` con permiso `packages: read` y proporciona el token al registry mediante un `.npmrc` temporal de usuario. El repositorio del paquete y el monorepo son repositorios Git separados; no se instala con `workspace:*`. Antes de instalar, confirma que la versión solicitada está publicada en GitHub Packages.

### Configuración CSS (Tailwind v4, CSS-first)

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@buildertechco/ui/styles/globals.css';

/* Necesario para que Tailwind detecte las clases usadas por el paquete
   publicado en node_modules. Ajusta la ruta respecto a este archivo. */
@source "../node_modules/@buildertechco/ui/dist";
```

No se necesita `tailwind.config.ts` para consumir el DS: los tokens se publican como variables CSS y se mapean a utilidades `btc-*` mediante `@theme inline`.

### Uso de componentes

```tsx
import { Button, Card, Icon } from '@buildertechco/ui';

export function MiComponente() {
  return (
    <Card padding='md'>
      <Card.Header>
        <Card.Title>Usuarios</Card.Title>
        <Card.Description>Lista de usuarios activos</Card.Description>
      </Card.Header>
      <Card.Content>
        <Button
          tone='brand'
          emphasis='strong'
          size='md'
          iconStart='plus'
          leftIconCategory='action'
        >
          Nuevo usuario
        </Button>
      </Card.Content>
    </Card>
  );
}
```

`Card`, `Dialog` y `DropdownMenu` exponen sub-componentes estáticos (`Card.Header`, `Dialog.Footer`, `DropdownMenu.Item`). Los mismos sub-componentes también están disponibles como exports nombrados.

### Tipografías (Next.js `layout.tsx`)

```tsx
import { getFontSans, getFontMono } from '@buildertechco/ui/lib/fonts';

const sans = getFontSans();
const mono = getFontMono();

export default function RootLayout({ children }) {
  return (
    <html className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

`getFontSans()`, `getFontMono()` y `getFontDisplay()` devuelven `{ variable, className, style }`. Este subpath solo se usa en apps Next.js (`next >=14`); `next` es un peer opcional. Los helpers de fuente no se exportan desde el barrel raíz.

> **Consumo del paquete:** el build agrega extensiones `.js` a los imports relativos de JavaScript y declaraciones, incluidos los barrels de componentes. El JavaScript del paquete puede resolverse como ESM nativo; los estilos CSS se consumen mediante un bundler. `pnpm test:consumer` valida con Vite/Tailwind v4 el barrel raíz, [69 exports JS](CHANGELOG.md) y ambas subrutas CSS, más una app Next.js 16.5.1 (App Router + `transpilePackages`) compilada con Turbopack. El subpath `@buildertechco/ui/lib/fonts` queda fuera de ese smoke.

---

## 📦 Qué Incluye

| Categoría                   | Detalle                                                                                                                                                                                                                                                                                                                                                                    |
| :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tokens de diseño**        | Variables CSS `--btc-*` (color, espaciado, radios, fuentes, sombras, movimiento, z-index) y roles semánticos light/dark                                                                                                                                                                                                                                                    |
| **66 componentes públicos** | 16 base + 7 primitivas + 32 de la ampliación 0.4.x: Heading, Paragraph, Text, Box, Container, List, Image, Avatar, Kpi, TextArea, Checkbox, Switch, Radio, NumberField, PasswordField, PhoneField, Slider, FileUpload, LinkButton, ButtonGroup, Tabs, Breadcrumbs, Pagination, Sidebar, Steps, Progress, Alert, StatusNetwork, Tooltip, Accordion, Drawer y DownloadButton |
| **Utilidades**              | `clsx` (clsx + tailwind-merge), `Icon` (wrapper semántico de Lucide), helpers de fuentes Next.js en subpath separado                                                                                                                                                                                                                                                       |
| **Validación**              | `check:design` — 12 reglas visuales + guardarraíl anti-lógica-de-negocio                                                                                                                                                                                                                                                                                                   |
| **Storybook**               | Catálogo de 65 archivos de stories, controles, acciones, viewports, backgrounds, tema, accesibilidad y component tests                                                                                                                                                                                                                                                     |
| **Tests**                   | 976 tests unit/integration (71 archivos) + 735 tests de stories (65 archivos) + 55 specs Playwright (verificados el 2026-12-22)                                                                                                                                                                                                                                            |
| **Documentación**           | Arquitectura, APIs, tokens, gobernanza, ADRs, navegadores y changelog                                                                                                                                                                                                                                                                                                      |

### Componentes

| Grupo               | Componentes                                                                                                                                                                                                                                                                                                           |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Base (16)**       | Button, Card, Dialog, Select, Table, NavLink, Badge, TextField, EmptyState, LoadingState, ErrorState, ErrorPage, CopyButton, BackButton, ThemeToggle, Skeleton                                                                                                                                                        |
| **Primitivas (7)**  | Toast, ToastProvider, ToastViewport, Label, Separator, Slot, DropdownMenu                                                                                                                                                                                                                                             |
| **Ampliación (32)** | Heading, Paragraph, Text, Box, Container, List, Image, Avatar, Kpi, TextArea, Checkbox, Switch, Radio, NumberField, PasswordField, PhoneField, Slider, FileUpload, LinkButton, ButtonGroup, Tabs, Breadcrumbs, Pagination, Sidebar, Steps, Progress, Alert, StatusNetwork, Tooltip, Accordion, Drawer, DownloadButton |

---

## 🏗 Arquitectura

> El paquete vive en la raíz del repositorio (single-package root). Ver [ADR-008](docs/adrs/008-reorganizacion-estructura-base.md) y [ADR-009](docs/adrs/009-storybook-validacion-visual.md).

### Distribución por CSS

```mermaid
flowchart LR
    subgraph PKG["@buildertechco/ui"]
        TCSS["tokens.css<br/>(--btc-* primitivas + roles semánticos)"]
        GCSS["globals.css<br/>(@theme static + inline → utilidades btc-*)"]
    end

    TCSS --> GCSS
    GCSS --> APP["App consumidora<br/>@import '@buildertechco/ui/styles/globals.css'"]
    APP --> UTILS["Utilidades Tailwind<br/>bg-btc-app, text-btc-text-primary,<br/>rounded-btc-md, shadow-btc-1, ..."]
```

### Principios arquitectónicos

| Principio                            | Descripción                                                                                           |
| :----------------------------------- | :---------------------------------------------------------------------------------------------------- |
| **Fuente única de verdad**           | Tokens, componentes, validación y docs viven en este repositorio                                      |
| **Distribución por CSS**             | El consumidor importa una sola línea de `globals.css`                                                 |
| **Cero dependencias de UI externas** | Dialog, Select, DropdownMenu, Toast, Label, Separator y Slot son nativos                              |
| **Cero lógica de negocio**           | Componentes presentacionales: reciben props, renderizan UI y emiten eventos                           |
| **Versionado independiente**         | Publicación en GitHub Packages; borrador `0.5.9` en preparación; `1.0.0` como objetivo de congelación |
| **Paquete publicado `dist`-only**    | `files: ["dist"]`; el repositorio sí incluye tests, e2e, Storybook y scripts                          |
| **Testing en capas**                 | Unit (Node), integration (jsdom), stories (Chromium) y regresión visual (Playwright)                  |

### Estructura del repositorio

```text
btc-002-ui/
├── src/
│   ├── index.ts                  # Barrel público
│   ├── styles/
│   │   ├── tokens.css            # Variables CSS --btc-* y roles light/dark
│   │   └── globals.css           # @theme inline → utilidades btc-*
│   ├── components/               # 64 directorios, 66 componentes públicos
│   │   ├── button/
│   │   ├── card/
│   │   ├── dialog/
│   │   ├── select/
│   │   ├── table/
│   │   ├── textfield/
│   │   ├── toast/
│   │   └── ... (58 directorios más)
│   ├── lib/
│   │   ├── classnames/           # clsx + tailwind-merge
│   │   ├── icon/                 # Wrapper semántico de Lucide
│   │   ├── spinner/              # Spinner único (Button/Select/LoadingState)
│   │   └── fonts/                # Helpers next/font
│   └── test/
│       ├── setup.ts              # Integration (jsdom)
│       └── setup-unit.ts         # Unit (Node)
├── e2e/
│   ├── visual/                   # 55 specs; los 10208 snapshots locales no están versionados
│   └── support/                  # global setup/teardown y utilidades
├── scripts/
│   ├── check-design.ts           # 12 reglas + guardarraíl
│   ├── check-component-contract.ts
│   ├── check-component-files.mjs
│   ├── check-suppressions.mjs
│   ├── bundle-report.mjs           # stats.html con ANALYZE=true
│   └── register.mjs
├── .storybook/
│   ├── main.ts                   # Addons y framework
│   ├── preview.tsx               # Tema, viewports, backgrounds, decorador
│   ├── preview-head.html         # Layout full-width
│   └── vitest.setup.ts           # Setup de storybook test
├── docs/                         # ADRs, arquitectura, componentes, tokens, guías
├── vitest.config.ts              # Proyectos unit + integration + storybook (test.projects)
├── playwright.config.ts          # 8 proyectos visuales
├── tsconfig*.json
├── eslint.config.js
└── package.json
```

---

## 🛠 Comandos

Todos los comandos se ejecutan desde la raíz del repositorio.

| Comando                        | Descripción                                                          |
| :----------------------------- | :------------------------------------------------------------------- |
| `pnpm build`                   | Build a `dist/` (JS + `.d.ts` + CSS)                                 |
| `pnpm build:analyze`           | Build + `dist/stats.html` (treemap de bundle, `ANALYZE=true`)        |
| `pnpm build:storybook`         | Build estático de Storybook                                          |
| `pnpm build:docs`              | Build del portal Docusaurus (`website/build`)                        |
| `pnpm check:component-files`   | Verifica la estructura de archivos de componentes                    |
| `pnpm check:contract`          | Exports de `package.json` ↔ `src/` y todos los targets de `dist/`    |
| `pnpm check:design`            | Reglas visuales + guardarraíl de lógica de negocio                   |
| `pnpm check:suppressions`      | Comprueba supresiones de lint y TypeScript                           |
| `pnpm dev:docs`                | Servidor de desarrollo de Docusaurus                                 |
| `pnpm format`                  | Aplica Prettier a los archivos del repositorio                       |
| `pnpm format:check`            | Comprueba el formato del repositorio sin modificar archivos          |
| `pnpm lint`                    | ESLint 9 flat config                                                 |
| `pnpm quality:verify`          | `typecheck` + `lint` + `check:design` + `test`                       |
| `pnpm serve:docs`              | Sirve el build de Docusaurus                                         |
| `pnpm size-limit`              | Budgets de tamaño sobre `dist/` (exige `build` previo)               |
| `pnpm storybook`               | Storybook en `http://127.0.0.1:6006` (sin auto-open en SB 11)        |
| `pnpm test`                    | Tests unit (Node) + integration (jsdom)                              |
| `pnpm test:consumer`           | Vite/Tailwind (69 exports JS + CSS) + app Next.js 16.5.1 Turbopack   |
| `pnpm test:coverage`           | Cobertura de unit + integration                                      |
| `pnpm test:docs-contract`      | Verifica identidad, instalación y comandos del PR                    |
| `pnpm test:security-hardening` | Contrato de hardening: CodeQL, OSV, SBOM, atestación, CSP y licencia |
| `pnpm test:static`             | Typecheck + lint + contratos de exports/docs + component files       |
| `pnpm test:storybook`          | Tests de stories en Chromium con Vitest + Playwright                 |
| `pnpm test:visual`             | Regresión visual Playwright (8 proyectos)                            |
| `pnpm typecheck`               | TypeScript estricto (`tsc --noEmit`)                                 |

> `quality:verify` no incluye `test:storybook` ni `test:visual` porque requieren Chromium/Storybook. Son gates obligatorios por separado antes de cualquier commit; consulta [la guía de contribución](docs/guias/contribuir.md).
>
> `prepublishOnly` incluye los checks de calidad, contratos de exports/docs, `build`, `size-limit` y `test:consumer`; Storybook y Playwright permanecen fuera de ese gate.

Para aplicar Prettier solo a archivos concretos, usa `pnpm exec prettier --write <archivos>`.

---

## 🧪 Testing

### Unit + Integration (Vitest)

```bash
pnpm test
```

| Proyecto      | Entorno | Alcance                        | Setup                    |
| :------------ | :------ | :----------------------------- | :----------------------- |
| `unit`        | Node    | `src/lib/**/*.test.ts*`        | `src/test/setup-unit.ts` |
| `integration` | jsdom   | `src/components/**/*.test.tsx` | `src/test/setup.ts`      |

- **71 archivos de test**, **976 tests** (verificados el 2026-12-22).
- Integration valida comportamiento con Testing Library: eventos, foco, teclado, ARIA y estado.
- Unit valida utilidades puras (classnames, iconos, tipos).

### Storybook

```bash
pnpm storybook
```

Storybook 11 no abre el navegador por defecto: abre manualmente `http://127.0.0.1:6006`. Si el puerto está ocupado, detén la instancia previa.

| Herramienta            | Ubicación      | Uso                                                                             |
| :--------------------- | :------------- | :------------------------------------------------------------------------------ |
| **Controls / Actions** | Panel inferior | Props editables y callbacks registrados                                         |
| **Viewport**           | Toolbar        | Mobile 360px, Tablet 768px, Laptop 1024px, Desktop 1440px (**default: Laptop**) |
| **Backgrounds**        | Toolbar        | `light`, `surface`, `raised`                                                    |
| **Theme**              | Toolbar        | Light / Dark (aplica `data-theme` en `<html>`)                                  |
| **Measure / Outline**  | Toolbar        | Medición de espaciado y contornos                                               |
| **Accessibility**      | Panel inferior | Auditoría axe por story                                                         |
| **Component tests**    | Panel inferior | Resultados de Vitest por story                                                  |
| **Run tests**          | Sidebar        | Ejecuta la suite de stories en el navegador                                     |

### Deploy con Docker y Dokploy

El [Dockerfile](Dockerfile) compila Storybook como sitio estático y lo sirve con Nginx. Para construir la imagen localmente:

```bash
docker compose up --build -d
```

En Dokploy, despliega el repositorio como aplicación Docker Compose usando `compose.yaml` y configura el dominio en el servicio `storybook`, puerto interno `80`. El compose no publica un puerto en el host: el tráfico público debe entrar por el proxy de Dokploy.

### Storybook component tests (Chromium)

```bash
pnpm exec playwright install chromium   # primera vez
pnpm test:storybook
```

Ejecuta las stories en un navegador real con `@storybook/addon-vitest` y Vitest browser mode. En la validación del **2026-12-10** pasaron **735 tests en 65 archivos**.

### Regresión visual (Playwright)

```bash
pnpm test:visual
```

| Configuración      | Detalle                                                                             |
| :----------------- | :---------------------------------------------------------------------------------- |
| **Viewports**      | 360×800, 768×1024, 1024×1024, 1440×1024                                             |
| **Temas**          | Light, Dark                                                                         |
| **Proyectos**      | 8 (`light-*` / `dark-*`)                                                            |
| **Specs**          | 54                                                                                  |
| **Snapshots base** | 10208 PNGs locales; excluidos de Git y ausentes en un checkout limpio (ver ADR-010) |
| **Umbral**         | `maxDiffPixels: 2000`, `maxDiffPixelRatio: 0.02`, `threshold: 0.2`                  |

El `webServer` de Playwright arranca Storybook automáticamente en local si no está corriendo. En CI requiere Storybook disponible o un servidor equivalente; por eso no forma parte de `quality:verify`.

**Deuda técnica:** las baselines visuales se regeneraron el 2026-11-27 con aprobación explícita del propietario del DS (incluyen los 32 componentes nuevos y los ajustes de tokens). Siguen sin versionarse y solo existen en este entorno; para reproducibilidad en checkouts limpios falta versionarlas.

---

## ✅ Validación `check:design`

```bash
pnpm check:design
```

Escanea `src/` por defecto. Para otros directorios, configura `checkDesign.scanDirs` en `package.json`; la CLI no acepta `--scan-dirs`.

### 12 reglas visuales + 1 guardarraíl

| ID                      | Regla                                                           |
| :---------------------- | :-------------------------------------------------------------- |
| `only-btc-color-tokens` | Solo tokens de color `btc-*`                                    |
| `only-btc-utilities`    | Solo utilidades `btc-*` para spacing, radius y shadow           |
| `spacing-scale`         | Escala de espaciado `0,1,2,3,4,5,6,7,8,10,12,16,20,24`          |
| `sizing-scale`          | Sizing con escala definida o Tailwind estándar                  |
| `radius-defined`        | Solo radios definidos                                           |
| `font-system`           | Solo fuentes del sistema (`font-btc-*`)                         |
| `duration-standard`     | Solo duraciones `btc-*`                                         |
| `ease-standard`         | Solo `ease-btc-standard`                                        |
| `shadow-defined`        | Solo `shadow-btc-1..5`                                          |
| `z-index-controlled`    | Solo `z-btc-*`                                                  |
| `transition-allowed`    | Solo `transition-btc-*`                                         |
| `no-important`          | Sin `!important` (salvo utilities globales)                     |
| `no-business-logic`     | **Guardarraíl**: prohíbe `fetch`, `supabase`, `prisma`, `axios` |

### Accesibilidad

El addon de a11y ejecuta axe en cada story (735 tests el 2026-12-10, incluidos los 32 componentes nuevos y `Spinner`). El botón primario usa `coral-600` con texto blanco: **5.12:1** ✅ WCAG AA. Los ratios calculados están en [Paleta visual §5–6](docs/tokens/paleta-visual.md#5-contraste-textofondo).

---

## 📚 Documentación

| Documento                                                             | Descripción                                                  |
| :-------------------------------------------------------------------- | :----------------------------------------------------------- |
| [Portal Docusaurus](website/docs/introduccion.md)                     | Documentación publicada: fundamentos, componentes y guías    |
| [Arquitectura](docs/arquitectura/indice.md)                           | Principios, estructura y convenciones                        |
| [Especificación de API](docs/tokens/especificacion-api.md)            | Props, variantes y accesibilidad de los 66 componentes       |
| [Guía de componentes](docs/componentes/guia.md)                       | Instalación y ejemplos de uso reales                         |
| [Paleta visual](docs/tokens/paleta-visual.md)                         | Colores, ratios de contraste reales y deuda de accesibilidad |
| [Layout & Sizing](docs/tokens/dimensiones-disposicion.md)             | Espaciado, elevación, z-index y delegación a Tailwind        |
| [Enforcement](docs/gobernanza/cumplimiento.md)                        | Reglas obligatorias, excepciones y sanciones                 |
| [Versionado](docs/gobernanza/versionado.md)                           | Incremento SemVer obligatorio por issue                      |
| [ADRs](docs/adrs/indice.md)                                           | ADR-001 a ADR-012 (incl. 010 baselines, 011 pipeline CI/CD)  |
| [Navegadores soportados](docs/componentes/navegadores-compatibles.md) | Matriz de compatibilidad y alcance de la validación          |
| [Contribuir](docs/guias/contribuir.md)                                | Flujo de PR, testing y release                               |
| [Añadir un componente](docs/componentes/agregar-componente.md)        | Proceso paso a paso                                          |
| [Migración](docs/guias/guia-migracion.md)                             | Guía para apps consumidoras                                  |
| [Changelog](CHANGELOG.md)                                             | Historial por versión                                        |
| [Clasificación de tests](CLASIFICACION.md)                            | Estado y decisiones sobre los tests                          |

---

## 📦 Publicación

El paquete se publica en GitHub Packages con `publishConfig.access: restricted`. El versionado es **manual** (sin Changesets): incrementa `package.json` en cada issue antes de presentar la PR y mantén `CHANGELOG.md` actualizado; consulta [los estándares SemVer](docs/gobernanza/versionado.md) y la [guía CI/CD](docs/guias/ci-cd.md). La publicación y creación del tag son tareas humanas autorizadas (el workflow `release.yml` solo se dispara a mano).

```bash
# 1. Gates locales obligatorios
pnpm format:check
pnpm quality:verify
pnpm test:static
pnpm test:storybook
pnpm test:visual
pnpm test:consumer
pnpm build
pnpm size-limit

# 2. Publicar (prepublishOnly repite los gates configurados en package.json)
pnpm publish --registry=https://npm.pkg.github.com
```

---

## 🤝 Contribuyendo

Ver [docs/guias/contribuir.md](docs/guias/contribuir.md) para el flujo completo:

- Issue → rama → implementación → docs → validación → PR.
- Usa siempre las plantillas de issue y PR; incrementa la versión por issue y agrega evidencia de las pruebas en la descripción de la PR.
- Los agentes no crean ramas sin autorización; no hacen commit, push, merge ni PR según `CLAUDE.md`.
- Commits con Conventional Commits.
- Aprobación del DS Owner.
- Checklist de tests y accesibilidad.

### Flujo rápido

```bash
pnpm format:check
pnpm quality:verify
pnpm test:static
pnpm test:storybook
pnpm test:visual
pnpm test:consumer
pnpm build
```

---

## 📋 Gobernanza

| Aspecto              | Decisión                                                         |
| :------------------- | :--------------------------------------------------------------- |
| **Owner**            | BuilderTech - Tecnología operacional                             |
| **Proceso**          | Issue → documentación → implementación → validación → PR → merge |
| **Guardarraíles**    | `check:design`, `check:contract`, `check:suppressions`           |
| **Fuente de verdad** | `docs/`                                                          |
| **Changelog**        | `CHANGELOG.md` en la raíz                                        |

---

## 📄 Licencia

Privado — uso exclusivo dentro de BuilderTech. Publicación restringida en GitHub Packages.
