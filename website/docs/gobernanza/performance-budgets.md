---
title: 'Budgets de performance — @buildertechco/ui'
sidebar_label: 'Performance budgets'
---

# Budgets de performance — `@buildertechco/ui`

Límites de tamaño del artefacto publicado (`dist/`), su enforcement en CI y
el proceso para cambiarlos. Implementa la issue #18. La medición se ejecuta
con `size-limit` sobre la salida de `tsc` (sin bundlear ni minificar: ese es
el artefacto que se publica y consume vía ESM + bundler del consumidor).

## Budgets vigentes (medidos en `dist/`, 2026-12-10)

| Categoría   | Ruta                      | Límite                 | Baseline medida |
| :---------- | :------------------------ | :--------------------- | :-------------- |
| Barrel raíz | `dist/index.js`           | 8 KB gzip              | 1.21 KB gzip    |
| Componentes | `dist/components/**/*.js` | 130 KB gzip            | 109.87 KB gzip  |
| Utilidades  | `dist/lib/**/*.js`        | 12 KB gzip             | 7.82 KB gzip    |
| JS total    | `dist/**/*.js`            | 150 KB gzip            | 118.9 KB gzip   |
| CSS         | `dist/styles/*.css`       | 100 KB (sin comprimir) | 71.47 KB        |

Notas de medición:

- `size-limit` **suma** el gzip de todos los archivos del glob (no limita
  cada archivo por separado). Los presupuestos por carpeta reflejan esa
  semántica: los límites son totales por categoría, no por componente.
- El gzip es por archivo (nivel 9); el total «concatenado» (~64 KB) no es la
  métrica del gate porque el consumidor resuelve por subruta.
- El barrel raíz es fino (1.21 KB) porque `tsc` emite reexports; el peso
  real viaja por subruta (`components/select/select.js` es el individual más
  grande: ~4.5 KB gzip).

## Comandos

```bash
pnpm build            # genera dist/
pnpm size-limit       # verifica los budgets (falla si se exceden)
pnpm build:analyze    # build + dist/stats.html (treemap interactivo)
```

`build:analyze` genera el reporte con `rollup-plugin-visualizer` sobre un
bundle efímero (namespace imports del barrel, `sourcemap: true`): no forma
parte del artefacto publicado y se limpia al terminar.

## Enforcement en CI

El job `build-and-size` de `.github/workflows/ci.yml` ejecuta
`pnpm build:analyze` → `pnpm size-limit` en cada PR/push y sube
`dist/stats.html` como artifact `bundle-report` con **retención de 30 días**
para análisis de tendencia. El merge de cualquier cambio que toque el
pipeline sigue requiriendo aprobación humana explícita (`CLAUDE.md`:
sin commit/push/merge/PR de agentes sin aprobación previa).

## Cuándo y cómo cambiar un budget

Los budgets son el contrato: subirlos requiere justificación, no conveniencia.

1. **Mantenimiento** (nueva superficie legítima: componente nuevo, dependencia
   runtime nueva aprobada): sube el límite al nuevo baseline medido +
   margen razonable (≤ 25%), y regístralo en el historial abajo.
2. **Regresión** (un cambio infla el tamaño sin justificación): no subas el
   límite; corrige el cambio o pide excepción (paso 3).
3. **Excepción** (estilo W1): justificación escrita + aprobación explícita
   del DS Owner, con alcance y fecha de revisión. Sin aprobación, el job
   queda en rojo a propósito.

## Historial

| Fecha      | Versión          | Cambio                                                                                                                                                                                                                                                                                       |
| :--------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-10 | 0.5.3 (borrador) | Budgets iniciales medidos sobre `dist/` 0.5.2: JS total 118.9 KB gzip (límite 150 KB), componentes 109.87 KB (130 KB), lib 7.82 KB (12 KB), CSS 71.47 KB (100 KB), barrel 1.21 KB (8 KB). Baseline para comparaciones futuras; el treemap de `stats.html` se conserva 30 días por run en CI. |
