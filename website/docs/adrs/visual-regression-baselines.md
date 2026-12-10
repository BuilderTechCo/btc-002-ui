---
title: 'ADR-010: Estrategia de baselines de regresión visual'
sidebar_label: 'ADR-010: Estrategia de baselines'
---

# ADR-010: Estrategia de baselines de regresión visual

**Estado**: Aceptado | **Fecha**: 2026-12-10

---

## Contexto

La suite Playwright (8 proyectos: 4 viewports × 2 temas, 54 specs,
**10208 PNGs** en el checkout auditado) compara capturas contra baselines en
`e2e/visual/snapshots/`. Esas baselines existen **solo en el entorno local**:
`.gitignore` las excluye por decisión registrada del DS Owner, así que un
checkout limpio no las contiene y `pnpm test:visual` no es reproducible fuera
del entorno donde se generaron. La auditoría de arquitectura (issue #17)
propuso cerrar el gap versionándolas con Git LFS.

## Decisión

**No versionar las baselines por ahora. Se mantienen locales e ignoradas.**

- Las baselines se regeneran en cada checkout con aprobación del DS Owner:

  ```bash
  pnpm test:visual --update-snapshots
  ```

- En CI no se comparan píxeles. El job `Visual Smoke` construye Storybook y
  ejecuta el spec `e2e/visual/iframe.visual.spec.ts` en `light-laptop` y
  `dark-desktop` como **sonda de arranque**: carga el iframe y registra
  diagnósticos por consola, **sin aserciones** (`expect` ausente) — no prueba
  que una story renderice sin errores. La cobertura real de render/comportamiento
  en CI la aportan `test:storybook` (axe + play functions) y la propia suite
  local completa.
- La regresión visual completa sigue siendo un gate **local obligatorio**
  antes de cada commit (ver `guias/visual-regression.md`).
- **Reabrir esta decisión exige aprobación explícita del DS Owner.** El
  criterio de revisión queda registrado abajo (ver «Alternativas»).

## Alternativas consideradas

### Git LFS (propuesta de la auditoría, issue #17)

- **Pros**: baselines versionadas; `test:visual` reproducible en checkout
  limpio y en CI; historial visual biseccionable.
- **Cons**: ~10208 binarios en Git LFS (cuota y coste del repositorio);
  fricción de onboarding (`git lfs install` previo a cualquier clon);
  ruido de diffs binarios en cada regeneración; sigue sin portar la suite
  completa a CI si el entorno del runner difiere en fuentes/antialiasing.
- **Por qué no ahora**: contradice la decisión vigente del DS Owner de
  mantener las baselines locales regenerables. Reabrirla requiere decisión
  explícita nueva, no una migración silenciosa.

### Servicio externo (Chromatic, Percy)

- **Pros**: baselines gestionadas fuera del repo, dashboard y revisión visual.
- **Cons**: dependencia de un proveedor y coste por snapshots; las capturas
  salen del repositorio y del flujo local actual.
- **Por qué no ahora**: fuera del alcance aprobado y sin decisión de
  proveedor; el gap actual se cubre con smoke en CI + suite local completa.

### Artefactos de CI como fuente de baselines

- **Pros**: sin binarios en Git; los baselines viajan con cada run.
- **Cons**: no sirven como referencia estable entre runs (cada corrida
  compararía contra sí misma o contra artefactos efímeros).
- **Por qué no**: no resuelve la reproducibilidad que busca la auditoría.

## Consecuencias

### Positivas

- El repositorio no carga ~10000 PNGs; el historial y los clones se mantienen ligeros.
- Cero fricción de onboarding: clonar e instalar no exige LFS.
- CI valida igual el riesgo mayor (que Storybook renderice) sin flakes de píxeles.

### Negativas

- `test:visual` **no es reproducible en un checkout limpio**: sin baselines
  locales la suite genera capturas nuevas en vez de comparar (deuda abierta,
  registrada en ADR-006). El gate visual completo es local por diseño.
- No hay historial visual en Git contra el que bisectar regresiones.

### Riesgos y mitigaciones

- **Regresión visual que CI no detecta**: mitigada porque `test:visual`
  completo es obligatorio en local antes de cada commit y el smoke de CI
  cubre fallos de render.
- **Baselines divergentes entre máquinas**: mitigadas regenerando en el
  entorno acordado y solo con aprobación del DS Owner.

## Criterio de revisión

Reabrir con LFS (o un servicio externo) cuando se cumpla al menos una:

1. El equipo supere un solo desarrollador y la divergencia de baselines genere falsos positivos recurrentes.
2. Se necesite bisectar regresiones visuales en el historial de Git.
3. El DS Owner apruebe explícitamente versionar las baselines.

## Referencias

- `adrs/playwright-regresion-visual.md` (ADR-006)
- `guias/visual-regression.md`
- `.github/workflows/ci.yml` (job `visual-smoke`)
- `.gitignore` — `e2e/visual/snapshots/`
