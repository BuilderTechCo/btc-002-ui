---
title: 'API pendiente de confirmación'
sidebar_label: 'API pendiente de confirmación'
---

# API pendiente de confirmación

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

Props esenciales aún no confirmadas. No se han escrito en las tablas API porque no hay evidencia suficiente en la anatomía o los demos de la ficha.

| Ficha  | Prop pendiente    | Motivo                                                                                                                                    |
| ------ | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Badge  | `count` o `value` | El glosario permite `children` (texto o número); un contador dedicado requeriría confirmar su forma                                       |
| Table  | orden y selección | Se mantiene la composición por `children`; `data`/`columns` no se añaden. El contrato de orden y selección está por conciliar con el repo |
| Dialog | `placement`       | `end` frente a `bottom` del repo, por conciliar                                                                                           |

## Resueltas en Fase 3j (ya no pendientes)

`checked`/`defaultChecked`/`onChange`/`indeterminate`, `value`/`defaultValue`/`onChange`, `label`/`hint`/`errorMessage`, `options`/`placeholder`, `open`/`defaultOpen`/`onOpenChange`, `duration`, `src`/`alt`, `kind` de Heading y `emphasis` de Breadcrumbs.

## Reglas

1. Una prop entra en una tabla API solo si aparece en la anatomía o en un demo de la propia ficha.
2. Si aparece en un demo, se añade a la ficha y se elimina de este archivo en el mismo cambio.
3. Las equivalencias heredadas se documentan en `docs/MIGRACION-REPO.md`, nunca aquí.
