# Plan de entrega — @buildertechco/ui <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

## Objetivo

Llevar el preview actual a un estado de contrato técnico verificable para que el repositorio original pueda adoptar v1.0.0 sin reinterpretaciones. Alcance: documentación, specs, decisiones y gates. Sin cambios de diseño.

## Mapa de capacidades (aprobado)

| id              | Responsabilidad                               | Depende de                   |
| --------------- | --------------------------------------------- | ---------------------------- |
| `ficha-tecnica` | Ficha técnica de las 64 fichas                | —                            |
| `decisions`     | ADRs que capturan el porqué de las decisiones | —                            |
| `plan-entrega`  | Plan y tareas con gates de verificación       | `ficha-tecnica`, `decisions` |

Orden: `ficha-tecnica` + `decisions` en paralelo → `plan-entrega`.

## Fases y checkpoints

| Fase                | Entregable                                             | Verificación                                                            |
| ------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------- |
| 0 · Drift           | Documentación y fichas sin medidas/radios obsoletos    | `grep` de `40 px`, `rounded-lg`, `h-10`, `Caja 16`, `40 × 22` → 0       |
| 1 · Ficha técnica   | `docs/especificaciones/FICHA-TECNICA.md` con 64 fichas | `validate:ds` reporta 16/64 fichas y tokens citados existentes          |
| 2 · Decisiones      | 6 ADRs en `docs/decisions/`                            | Numeración secuencial, sin duplicados, enlazados desde `docs/README.md` |
| 3 · Gate doc↔tokens | `validate:ds` extendido                                | Falla si la ficha cita un token inexistente                             |
| 4 · Congelación     | `dist/` regenerado y versión etiquetada                | 6 validadores en verde + 0 enlaces rotos + `build:docs` correcto        |

## Dependencias y orden

```
Fase 0 ──┬──> Fase 1 (ficha) ──┐
         └──> Fase 2 (ADRs) ───┴──> Fase 3 (gate) ──> Fase 4 (congelación)
```

La Fase 3 depende de la Fase 1 porque necesita la ficha para validar; la Fase 4 depende de todas porque congela el estado resultante.

## Riesgos y mitigación

| Riesgo                                               | Impacto | Mitigación                                                                                   |
| ---------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------- |
| La doc del paquete oficial diverge de este preview   | Medio   | ADR-006 deja explícita la reconciliación pendiente; `SPEC-v1.0.0.md` es el contrato temporal |
| Un token se renombre y la ficha quede desactualizada | Alto    | Gate de la Fase 3 falla el build                                                             |
| El gate de contraste vuelva a enmascarar fallos      | Crítico | `test-contrast-gate.mjs` inyecta 1:1 y exige exit 1                                          |
| Se reintroduzcan autorreferencias o `!important`     | Alto    | `check-tokens` 0 WARN y grep de `!important` → 0                                             |

## Criterios de aceptación de la Fase 4

1. `pnpm build` y `pnpm build:docs` correctos.
2. `check:contrast`, `test-contrast-gate`, `check:cvd`, `check-tokens`, `lint` y `validate:ds` en verde.
3. `validate:ds` ≥ 106 PASS, 0 FAIL.
4. 0 enlaces locales rotos en `docs/`.
5. `versionLabel = <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->`.
6. 0 declaraciones `!important` en fuente y `dist/`.

## Estado

- [x] Fase 0 — Drift corregido
- [x] Fase 1 — Ficha técnica
- [x] Fase 2 — 6 ADRs
- [x] Fase 3 — Gate doc↔tokens
- [x] Fase 4 — Congelación y build

**Pendiente fuera de alcance:** reconciliar `DESIGN-HANDOFF.md` y `DESIGN-MANIFEST.json` con la documentación del paquete oficial, y decidir si `docs/DESIGN.md` se fusiona o se mantiene como spec visual.
