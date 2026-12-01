---
title: 'Supuestos de dominio pendientes — Widgets'
sidebar_label: 'Supuestos de dominio pendientes — Widgets'
---

# Supuestos de dominio pendientes — Widgets

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

Lista viva de supuestos que aún no son decididos por producto. Los estados internos del CRM, los niveles de calificación, el umbral de días y la visibilidad por rol **no están definidos**: los widgets son dirigidos por datos (`stages`, `states`, `levels`, `days`) y no codifican nombres en su anatomía, API ni código.

## Widgets — identificador y título

| Identificador (inglés)     | Título (español)             |
| -------------------------- | ---------------------------- |
| Container                  | Widget (contenedor)          |
| KPI                        | KPI de etapa                 |
| Prospecting Funnel         | Embudo de prospección        |
| Discovery Sources          | Fuentes de descubrimiento    |
| Data Quality               | Calidad de datos             |
| Research Queue             | Cola de investigación        |
| To Qualify                 | Por calificar                |
| Qualification Distribution | Distribución de calificación |
| Top Prospects              | Top prospectos               |
| No Follow-up               | Sin seguimiento              |
| Recent Activity            | Actividad reciente           |
| Active Organization        | Organización activa          |

## Supuestos pendientes

| #   | Widget                     | Supuesto                                                                               | Se resolverá con           |
| --- | -------------------------- | -------------------------------------------------------------------------------------- | -------------------------- |
| 1   | Todos                      | La visibilidad de widgets por rol no está definida.                                    | Matriz de roles y permisos |
| 2   | Research Queue             | Los estados del worker del ejemplo son provisionales.                                  | `states`                   |
| 3   | Qualification Distribution | Los niveles de calificación del ejemplo son provisionales.                             | `levels`                   |
| 4   | No Follow-up               | El umbral `days = 7` es provisional.                                                   | `days`                     |
| 5   | Top Prospects              | «Última actividad» es una etiqueta de ejemplo; no define un campo del dominio.         | Contrato de datos          |
| 6   | Data Quality               | Los campos del ejemplo son ilustrativos; no definen el esquema de la ficha de empresa. | Contrato de datos          |
| 7   | Discovery Sources          | Las fuentes del ejemplo son ilustrativas; no definen un catálogo de fuentes.           | Contrato de datos          |
| 8   | Recent Activity            | Los eventos del ejemplo son ilustrativos; no definen un catálogo de eventos.           | Contrato de datos          |
| 9   | Active Organization        | Los valores de miembros y uso son ilustrativos, no métricas definidas.                 | Contrato de datos          |
| 10  | Prospect Card              | Los niveles y el estado del ejemplo son provisionales; llegan como datos.              | `levels`, `status`         |

## Datos de ejemplo definitivos

- **Organización activa «BuilderTech»:** se usa en todos los ejemplos; cada widget recibe la organización como contexto y nunca mezcla datos de dos organizaciones.
- **Las cuatro fases del producto** — Descubrir → Investigar → Calificar → Gestionar — están definidas; `stages` las recibe como datos.

## Reglas para reemplazarlos

1. Confirmar el valor con producto y actualizar el dato de ejemplo en la ficha.
2. Si cambia la forma del widget, actualizar también su API y el contrato en `docs/MIGRACION-REPO.md`.
3. Eliminar la fila de este archivo y el marcador `[Supuesto: …]` de la sección «Supuestos pendientes» de la ficha.
4. Volver a ejecutar la compuerta: instrumentos en verde, linter 0 y grep sin nombres fuera de datos de ejemplo.
