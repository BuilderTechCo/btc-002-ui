# Tareas — <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

Convención: `- [ ]` pendiente · `- [x]` completado y verificado. Cada tarea es atómica y tiene su propio gate.

## Fase 0 · Drift

- [x] Corregir `docs/componentes/README.md`: `radius-lg` → `radius-md`, `h-10` → `h-11`, comentarios 12px → 8px.
  - Verify: `grep -E 'radius-lg|h-10|40px' docs/componentes/README.md` → 0.
- [x] Corregir fichas de `index.html`: casilla 16→24 px, interruptor 40×22→40×24, checkbox de tabla 16→24 px.
  - Verify: `grep -E 'Caja 16|40 × 22|Checkbox 16' index.html docs/` → 0.

## Fase 1 · Ficha técnica

- [x] Crear `docs/especificaciones/SPEC-v1.0.0.md` con las 6 áreas y los límites Always/Ask/never.
  - Verify: spec contiene Objective, Commands, Project Structure, Code Style, Testing Strategy, Boundaries.
- [x] Crear `docs/especificaciones/FICHA-TECNICA.md` con plantilla, 64 fichas y matriz de trazabilidad.
  - Verify: 16 encabezados `## NN · … — \`slug\``.
- [x] Mapear tokens reales por componente desde `tokens.css` y `index.html`.
  - Verify: ningún token citado fuera de `tokens.css`.

## Fase 2 · Decisiones

- [x] ADR-001 — Tokens como única fuente de verdad.
- [x] ADR-002 — Capas CSS sin `!important` ni autorreferencias.
- [x] ADR-003 — Temas light/dark con paneles forzados.
- [x] ADR-004 — Radio canónico `md` con excepciones documentadas.
- [x] ADR-005 — Gate de contraste en vivo con test de regresión.
- [x] ADR-006 — Versión `<!-- VERSION -->v1.0.0-draft<!-- /VERSION -->` como meta.
  - Verify: 6 archivos `ADR-00N-*.md`, numeración secuencial, secciones Status/Date/Context/Decision/Alternatives/Consequences.

## Fase 3 · Gate doc↔tokens

- [x] Extender `scripts/validate-ds.mjs` con sección "FICHA TÉCNICA — Trazabilidad de tokens".
  - Acceptance: falla si un token citado no existe o si el nº de componentes ≠ 16.
  - Verify: `node scripts/validate-ds.mjs` → 106 PASS / 0 FAIL.

## Fase 4 · Congelación

- [x] Enlazar los nuevos artefactos desde `docs/README.md`.
- [x] Verificar 0 enlaces locales rotos en `docs/`.
- [x] Ejecutar los 6 validadores.
- [x] Regenerar `dist/` con `pnpm build:docs`.
- [x] Confirmar `versionLabel = <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->`.

## Backlog (fuera de alcance de v1.0.0)

- [ ] Reconciliar `DESIGN-HANDOFF.md` y `DESIGN-MANIFEST.json` con la doc del paquete oficial.
- [ ] Decidir si `docs/DESIGN.md` se fusiona con la documentación oficial o permanece como spec visual.
- [ ] Resolver las open questions de `SPEC-v1.0.0.md` (consumo de `dist/globals.css` vs recompilación desde tokens).
