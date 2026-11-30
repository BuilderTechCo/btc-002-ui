---
title: '08 · Recursos y Referencias'
sidebar_label: '08 · Recursos y Referencias'
---

# 08 · Recursos y Referencias

> **Versión:** <!-- VERSION_PLAIN -->1.0.0-draft<!-- /VERSION_PLAIN -->  
> **Fuente:** Archivos del repo, herramientas configuradas, enlaces externos curados

---

## Archivos del Repositorio (Fuente de Verdad)

| Archivo                                          | Descripción                                                                               | Uso                              |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `tokens.css`                                     | **Single source of truth** — 400+ tokens CSS custom properties                            | Importar en apps consumidoras    |
| `globals.css`                                    | `@theme inline` Tailwind v4 + `@layer` components/utilities                               | Build CSS / referencia utilities |
| `tokens.css`                                     | Aliases legacy consolidados bajo `html { }`                                               | No usar en código nuevo          |
| [`DESIGN.md`](/docs/design)                      | Especificación canónica 8 secciones + reglas nombradas                                    | Diseño, auditoría, handoff       |
| [`DESIGN-HANDOFF.md`](/docs/design-handoff)      | Contrato de implementación para devs                                                      | Handoff a equipos de ingeniería  |
| [`Tokens - Referencia`](/docs/tokens/referencia) | Referencia completa auto-generada con tablas                                              | Consulta rápida, onboarding      |
| [`Contribuir`](/docs/guias/contribuir)           | Governance: token change process, naming, PR checklist                                    | Contribuir al DS                 |
| `package.json`                                   | Scripts, versión, dependencias                                                            | CI/CD, desarrollo                |
| `index.html` (repo de origen)                    | **No presente en este repo** — la documentación viva es el portal `website/` (Docusaurus) | —                                |

---

## Scripts de Validación

Los scripts vigentes están en `package.json`: `build` (JS + `.d.ts` + CSS → `dist/`), `build:storybook`, `build:docs` (portal Docusaurus), `dev:docs`, `serve:docs`, `test:storybook`, `test:visual`, `test:consumer` y los gates `check:design`, `check:contract`, `check:component-files`, `check:suppressions`, `test:docs-contract`.

Los 14 scripts del repositorio de origen (`check-contrast.mjs`, `check-cvd.mjs`, `validate-ds`, `lint-tokens`…) no existen aquí; sus artefactos (`index.html`, `sprite.svg`) tampoco. Ver [`Estado de Migración`](/docs/estado-migracion).
json
`

### Uso en CI (`.github/workflows/ci.yml`)

El workflow real está en `.github/workflows/ci.yml`: ejecuta `format:check`,
`quality:verify`, `test:static`, `test:coverage` (umbral 80%), `build` y
`test:consumer` en PRs y pushes; `test:storybook` y un smoke visual de
Storybook en Chromium en jobs paralelos, y `pnpm audit --audit-level=high`.
Las baselines visuales son locales, así que CI no compara snapshots: la
regresión completa se ejecuta antes de cada commit.

```bash
pnpm check:cvd          # ΔE ≥ 8 en pares categóricos (también en test:static)
pnpm test:coverage      # umbral 80% líneas/ramas/funciones/statements
```

---

## Herramientas de Desarrollo

### VS Code Extensions Recomendadas

```json
// .vscode/extensions.json (sugerido)
{
  "recommendations": [
    "bradlc.vscode-tailwindcss", // Tailwind v4 intellisense
    "stylelint.vscode-stylelint", // CSS linting
    "esbenp.prettier-vscode", // Formatting
    "streetsidesoftware.code-spell-checker", // Typos en tokens/docs
    "ms-vscode.vscode-json", // JSON validation
    "redhat.vscode-yaml" // YAML (workflows, config)
  ]
}
```

### Settings Sugeridos (`.vscode/settings.json`)

```json
{
  "css.customData": [".vscode/tailwind-v4-custom-data.json"],
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.stylelint": "explicit"
  },
  "stylelint.enable": true,
  "stylelint.validate": ["css", "postcss"],
  "tailwindCSS.experimental.configFile": "globals.css"
}
```

---

## Generación de Tokens para Consumidores

### Opción A: Importar CSS Directamente (Recomendado)

```css
/* En la app consumidora */
@import '@buildertechco/ui/styles/tokens.css';
@import '@buildertechco/ui/styles/globals.css';

/* O solo tokens si usan su propio CSS framework */
@import '@buildertechco/ui/styles/tokens.css';
```

### Opción B: Exportar a JSON (Para React Native, Figma, etc.)

```bash
# Script sugerido (añadir a package.json)
"tokens:json": "node scripts/tokens-to-json.mjs > tokens.json"
```

```javascript
// scripts/tokens-to-json.mjs
import fs from 'fs';
import postcss from 'postcss';

const css = fs.readFileSync('tokens.css', 'utf8');
const root = postcss.parse(css);

const tokens = {};
root.walkDecls((decl) => {
  if (decl.prop.startsWith('--btc-')) {
    const path = decl.prop
      .slice(2)
      .split('-')
      .reduce((obj, key, i, arr) => {
        if (i === arr.length - 1) obj[key] = decl.value;
        else obj[key] = obj[key] || {};
        return obj[key];
      }, {});
    // Merge deep
    function deepMerge(target, source) {
      for (const key of Object.keys(source)) {
        if (
          source[key] &&
          typeof source[key] === 'object' &&
          !Array.isArray(source[key])
        ) {
          target[key] = deepMerge(target[key] || {}, source[key]);
        } else {
          target[key] = source[key];
        }
      }
      return target;
    }
    deepMerge(tokens, path);
  }
});

console.log(JSON.stringify(tokens, null, 2));
```

### Opción C: Style Dictionary (Para Multi-Plataforma)

```bash
pnpm add -D style-dictionary
```

```javascript
// config/style-dictionary.js
export default {
  source: ['tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/module-flat',
        },
      ],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.json',
          format: 'json/flat',
        },
      ],
    },
  },
};
```

---

## Integración con Figma

### Tokens Studio (Figma Plugin)

1. **Importar** `tokens.json` → Tokens Studio
2. **Mapear** semantic roles → Figma variables (color, spacing, radius, typography)
3. **Sync** bidireccional: DS repo → Figma → DS repo (PR)

### Figma Variables Mapping Sugerido

| Token DS                 | Figma Variable         | Colección  |
| ------------------------ | ---------------------- | ---------- |
| `--btc-color-forest-500` | `color/brand/primary`  | Brand      |
| `--btc-color-coral-600`  | `color/action/primary` | Action     |
| `--btc-space-4`          | `spacing/4`            | Spacing    |
| `--btc-radius-md`        | `radius/md`            | Radius     |
| `--btc-text-body-size`   | `typography/body`      | Typography |
| `--btc-elevation-2`      | `shadow/elevation-2`   | Effects    |

---

## Enlaces Externos Curados

### Especificaciones y Estándares

| Recurso                      | URL                                                                                                                                                | Uso                          |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| **WCAG 2.1 Quick Reference** | [https://www.w3.org/WAI/WCAG21/quickref/](https://www.w3.org/WAI/WCAG21/quickref/)                                                                 | Validación accesibilidad     |
| **APG Patterns**             | [https://www.w3.org/WAI/ARIA/apg/patterns/](https://www.w3.org/WAI/ARIA/apg/patterns/)                                                             | ARIA patterns por componente |
| **CSS Custom Properties**    | [https://developer.mozilla.org/en-US/docs/Web/CSS/--%2A](https://developer.mozilla.org/en-US/docs/Web/CSS/--%2A)                                   | Referencia tokens CSS        |
| **Tailwind v4 @theme**       | [https://tailwindcss.com/docs/theme](https://tailwindcss.com/docs/theme)                                                                           | Mapping utilities            |
| **OKLab Color Space**        | [https://bottosson.github.io/posts/oklab/](https://bottosson.github.io/posts/oklab/)                                                               | CVD Delta E cálculos         |
| **ITCSS Methodology**        | [https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/](https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/) | Arquitectura CSS             |

### Herramientas de Validación

| Herramienta                 | URL                                                                                            | Qué Valida                  |
| --------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------- |
| **WebAIM Contrast Checker** | [https://webaim.org/resources/contrastchecker/](https://webaim.org/resources/contrastchecker/) | Contraste manual            |
| **Who Can Use**             | [https://whocanuse.com/](https://whocanuse.com/)                                               | CVD simulado                |
| **Colorblindly**            | [https://colorblindly.com/](https://colorblindly.com/)                                         | Extensión browser CVD       |
| **Stark**                   | [https://www.getstark.co/](https://www.getstark.co/)                                           | Plugin Figma/Sketch a11y    |
| **axe DevTools**            | [https://www.deque.com/axe/devtools/](https://www.deque.com/axe/devtools/)                     | Auditoría a11y automatizada |

### Inspiración y Referencias de Diseño

| Sistema               | Qué Aprender                                         |
| --------------------- | ---------------------------------------------------- |
| **GitHub Primer**     | Tokens multi-tema, semantic naming, docs excelentes  |
| **Shopify Polaris**   | Content guidelines, merchant-focused patterns        |
| **Vercel Geist**      | Typography system, font optimization, CLS prevention |
| **Radix UI**          | Unstyled components, ARIA patterns, composition      |
| **Tailwind UI**       | Utility-first patterns, responsive design            |
| **Material Design 3** | Color roles, elevation, motion tokens                |

---

## Assets Gráficos (No Incluidos en Repo)

> **Nota:** El repo no incluye assets binarios. Referenciar desde CDN o repositorio de assets.

| Asset                | Ubicación Sugerida               | Formato                              |
| -------------------- | -------------------------------- | ------------------------------------ |
| Logo BuilderTech     | `assets/logo/`                   | SVG (primary), PNG (fallback)        |
| Favicon set          | `assets/favicon/`                | ICO, PNG 16/32/48, SVG               |
| Icon Sprite          | `assets/icons/sprite.svg`        | SVG symbols                          |
| Illustrations        | `assets/illustrations/`          | SVG (preferido) / PNG                |
| Fonts (Google Fonts) | CDN / `assets/fonts/` (opcional) | Inter, JetBrains Mono, Space Grotesk |

---

## Comandos Útiles de Referencia

```bash
# Validación completa local
pnpm test:static

# Solo contraste (rápido)
pnpm test:storybook

# Solo CVD
pnpm test:storybook

# Lint + fix
pnpm format

# Build producción CSS
pnpm build

# Formatear todo
pnpm format

# Ver tokens en JSON (si script existe)
pnpm build

# Ver versión actual
cat package.json | grep version
```

---

## Referencias Internas

- [`Tokens - Referencia`](/docs/tokens/referencia) — Acceso rápido por categoría
- [`Componentes - Índice`](/docs/componentes) — Tokens por componente
- [`Patrones`](/docs/patrones) — Patrones compuestos con tokens
- [`Accesibilidad`](/docs/accesibilidad) — Validación y reglas a11y
- [`Contribución`](/docs/guias/contribuir) — Flujo de PR, testing y release
- [`Versionado`](/docs/gobernanza/versionado) — Estándares SemVer obligatorios por issue
- [`Design`](/docs/design) — Especificación canónica completa
