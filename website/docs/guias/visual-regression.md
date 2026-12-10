---
title: 'Guía de regresión visual — @buildertechco/ui'
sidebar_label: 'Guía de regresión visual'
---

# Guía de regresión visual — `@buildertechco/ui`

Cómo funciona la regresión visual Playwright, dónde viven las baselines y qué
se ejecuta en cada entorno. La decisión de fondo está en
[ADR-010](../adrs/visual-regression-baselines.md); el detalle de la suite
en [ADR-006](../adrs/006-playwright-regresion-visual.md).

## Resumen operativo

| Entorno   | Qué corre                                                           | Baselines           |
| :-------- | :------------------------------------------------------------------ | :------------------ |
| Local     | `pnpm test:visual` completo (8 proyectos, contraste por píxel)      | Locales, ignoradas  |
| CI (PR)   | Job `Visual Smoke`: build de Storybook + spec `iframe` sin comparar | Ninguna (no viajan) |
| CI (push) | Mismo smoke en pushes a `main`/`develop`                            | Ninguna             |

## Setup (una vez, por checkout)

```bash
git clone <repo> && cd btc-002-ui
pnpm install --frozen-lockfile
pnpm exec playwright install chromium   # Chromium 1255 (Playwright 1.65.1)
```

Un checkout limpio **no trae baselines** (`e2e/visual/snapshots/` está en
`.gitignore` por decisión del DS Owner). La primera corrida las genera:

```bash
pnpm test:visual --update-snapshots   # solo con aprobación del DS Owner
```

> **No actualices snapshots sin aprobación del DS Owner.** Sin baselines
> previas, la suite crea capturas nuevas en vez de comparar: una corrida en
> verde sobre checkout limpio no valida nada hasta regenerarlas.

## Ejecutar la suite completa (local)

```bash
pnpm test:visual
```

- 8 proyectos: 4 viewports (mobile 360×800, tablet 768×1024, laptop 1024×1024,
  desktop 1440×1024) × 2 temas (`light`/`dark` vía `<html data-theme>`).
- `webServer` levanta Storybook en `http://localhost:6006` (puerto libre
  requerido; detén instancias previas si está ocupado).
- `test:visual` **no** forma parte de `quality:verify` (requiere
  Storybook/Chromium), pero es gate obligatorio antes de cada commit.
- Salidas: `test-results/` (resultados) y `playwright-report/` (HTML).

Restringir a componentes afectados durante una verificación:

```bash
pnpm exec playwright test e2e/visual/button.visual.spec.ts \
  e2e/visual/nav-link.visual.spec.ts e2e/visual/sidebar.visual.spec.ts
```

## Qué hace el smoke de CI

El job `Visual Smoke` de `.github/workflows/ci.yml` construye Storybook
(`pnpm build:storybook`) y ejecuta solo `e2e/visual/iframe.visual.spec.ts` en
`light-laptop` y `dark-desktop`. Ese spec **no afirma píxeles**: verifica que
el iframe de la story del `Badge` carga (sonda de arranque sin aserciones:
registra diagnósticos por consola; no prueba render sin errores). Si falla,
sube `playwright-report/` como artifact. La comparación por píxel queda en
local (ADR-010).

## Actualizar baselines (cambio visual intencional)

1. Pide aprobación al DS Owner (motivo y alcance).
2. Genera en el entorno acordado:

   ```bash
   pnpm test:visual --update-snapshots
   ```

3. Revisa el reporte HTML (`playwright-report/`) y confirma que el diff es
   el esperado antes de dar el gate por verde.
4. Las baselines **no se commitean** (ignora `e2e/visual/snapshots/` en
   `.gitignore`): el cambio que las justifica viaja en código/tokens e
   historias; cada colaborador regenera las suyas.

## Tolerancias y fuentes de ruido

Definidas en `playwright.config.ts`:

- `threshold: 0.2`, `maxDiffPixels: 2000`, `maxDiffPixelRatio: 0.02`:
  calibradas con diffs reales de antialiasing de texto (~1% de píxeles, sin
  cambios de layout). El umbral de color sigue detectando cambios de color.
- `animations: 'disabled'`, `caret: 'hide'`, `scale: 'css'`.
- Timeout de spec **120 s**: varios specs capturan hasta 8 combinaciones
  tema/viewport × N estados; 60 s caducaba bajo carga sin diffs reales.
- Navegación determinista: `e2e/support/utils.ts` pide `viewMode=story` y
  `globals=theme:<light|dark>` explícitos en la URL.

## Problemas frecuentes

| Síntoma                                    | Causa probable                   | Acción                                                                      |
| :----------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------- |
| Storybook no arranca / sirve versión vieja | Puerto 6006 ocupado              | Detén la instancia previa y reintenta                                       |
| Todo difiere en un checkout nuevo          | Sin baselines locales            | Regenerar con aprobación (paso anterior)                                    |
| Diffs solo en bordes de letras             | Antialiasing/fuentes del sistema | Dentro de tolerancia; si supera `maxDiffPixels`, revisa fuentes del entorno |
| Timeout en specs multi-estado              | Carga de CPU                     | La suite usa `workers: 2`; evita correrla en paralelo con otros builds      |
