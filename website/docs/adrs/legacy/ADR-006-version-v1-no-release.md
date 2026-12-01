---
title: 'ADR-006: `v1.0.0` as the alignment target'
sidebar_label: 'ADR-006: `v1.0.0` as the alignment target'
---

# ADR-006: `v1.0.0` as the alignment target

## Status

Accepted

## Date

2026-11-20

## Context

Esta carpeta es un espacio de documentación y refinamiento visual, no un repositorio publicado. El alcance de la Fase 3i excluye el CHANGELOG: no se crea ni se edita. El equipo necesita una etiqueta única para el estado que debe alcanzar el repositorio original.

## Decision

La etiqueta visible vigente es `v1.0.0-draft` (fases 0–5); la Fase 6 la cambiará a `1.0.0`. El único punto de verdad es `package.json`, con `"version": "1.0.0-draft"` y `"versionLabel": "<!-- VERSION -->v1.0.0-draft<!-- /VERSION -->"`. `scripts/sync-version.mjs` propaga el rótulo a los marcadores de la documentación y al sidecar. No se modifica `CHANGELOG.md`. `docs/README.md` es el índice de documentación y `docs/especificaciones/SPEC-v1.0.0.md` el contrato de la versión objetivo. Las decisiones de componente se registran como ADR en `docs/decisions/`.

## Alternatives Considered

### Mantener un CHANGELOG convencional y subir a 1.4.0

- Pros: familiar to package consumers.
- Cons: implies a release that will not happen; the history was already stale and depended on files that were removed.
- Rejected.

### Use `0.x` with a "preview" prerelease tag

- Pros: signals instability.
- Cons: the team explicitly chose v1.0.0 as the target for the original repository.
- Rejected.

## Consequences

- No hay `README.md` en la raíz; toda la documentación larga vive en `docs/`. Existen `CHANGELOG.md` y `AUDITORIA_VISUAL_UX_DS.md`, pero quedan fuera del alcance de esta fase y no se editan.
- `AUDITORIA_VISUAL_UX_DS.md` sigue presente; su sección 15 se actualiza al cierre de cada fase. `AUDIT_FIX_PLAN.md` no está en esta carpeta.
- The remaining historical design artifacts (`DESIGN-HANDOFF.md`, `DESIGN-MANIFEST.json`) stay until reconciled with the official package documentation.
- Reconciliation with the official package docs is deferred by explicit decision, not forgotten.

**Nota de proceso:** las Fases 6 y 7 del plan están reabiertas; la versión visible sigue siendo `1.0.0-draft` hasta que Fase 6 se cierre deliberadamente.
