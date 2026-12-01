---
title: 'Alturas por `size` — v1.0.0'
sidebar_label: 'Alturas por `size` — v1.0.0'
---

# Alturas por `size` — v1.0.0

> **Versión:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION -->

Tabla verificada contra los tokens reales de `tokens.css` (`--btc-btn-size-*` y `--btc-icon-btn-size-*`). `md` = 44 px. `xs` solo en contextos densos (Badge, Table) y nunca por debajo de 24 px de área táctil.

## Tabla

| `size` | Altura | Token               | Uso permitido                                                          |
| ------ | ------ | ------------------- | ---------------------------------------------------------------------- |
| `xs`   | 32 px  | `--btc-btn-size-xs` | Contextos densos (Badge, Table, Button size="xs"); área táctil ≥ 24 px |
| `sm`   | 36 px  | `--btc-btn-size-sm` | Acciones compactas; texto caption                                      |
| `md`   | 44 px  | `--btc-btn-size-md` | **Default** — AAA (WCAG 2.5.5)                                         |
| `lg`   | 48 px  | `--btc-btn-size-lg` | Cómodo — AAA                                                           |
| `xl`   | 56 px  | `--btc-btn-size-xl` | Nuevo en v1.0.0 (no existía)                                           |

> **Actualización 2026-11-27 (decisión del propietario):** `xs` y `sm` se diferencian de `md` para que el tamaño sea perceptible en el catálogo (antes xs=sm=md=44 px y no se apreciaba la escala). `md` se mantiene en 44 px AAA como default; `sm` usa texto caption.

## Verificación contra tokens

```
tokens.css  --btc-btn-size-xs: 2rem      → 32px
tokens.css  --btc-btn-size-sm: 2.25rem   → 36px
tokens.css  --btc-btn-size-md: 2.75rem   → 44px
tokens.css  --btc-btn-size-lg: 3rem      → 48px
tokens.css  --btc-btn-size-xl: 3.5rem    → 56px
```

Icon button: `sm` 36 px (compacto, no AAA), `md` 44 px, `lg` 48 px (`--btc-icon-btn-size-*`). El área táctil mínima normativa es 24×24 px (SC 2.5.8); el objetivo del sistema es 44 px.

## Decisiones de tokens nuevos

| Token                       | Motivo                                                                                                          | Alternativa descartada                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `--btc-btn-size-xl: 3.5rem` | El catálogo pide `size="xl"` y no había token: `lg`=48 px y el siguiente `space-16`=64 px son demasiado grandes | Reutilizar `--btc-space-16` (64 px, rompe la escala de botones) |

**No se añaden más tokens.** Los componentes nuevos (Accordion, Avatar, Image, List, Pagination, Sidebar, Typography, ButtonGroup, Breadcrumbs, Tooltip) se resuelven con roles existentes:

- Superficies: `--btc-bg-app`, `--btc-bg-surface`, `--btc-bg-raised`.
- Texto: `--btc-text-primary`, `--btc-text-secondary`, `--btc-text-muted`, `--btc-text-on-brand`.
- Bordes y foco: `--btc-border-subtle|default|strong|focus`, `--btc-focus-ring-*`.
- Estados: `--btc-success|warning|error|info` y sus `-bg`.
- Forma: `--btc-radius-none|xs|md|full` (los cuatro valores de `radius`).
- Elevación: `--btc-elevation-1..5`, `--btc-shadow-dark-rgb`.

## `radius` y excepciones

| Uso                                               | `radius` | Token                                           |
| ------------------------------------------------- | -------- | ----------------------------------------------- |
| Default de app (cards, botones, inputs, diálogos) | `md`     | `--btc-radius-md` (8 px)                        |
| Avatar de persona                                 | `full`   | `--btc-radius-full`                             |
| Avatar de organización                            | `md`     | `--btc-radius-md`                               |
| Image `rounded`                                   | `md`     | `--btc-radius-md`                               |
| Image `circle`                                    | `full`   | `--btc-radius-full`                             |
| Badge (píldora)                                   | `full`   | `--btc-radius-full`                             |
| Swatch de color                                   | `xs`     | `--btc-radius-xs` (2 px, excepción documentada) |
| Nav activo                                        | `none`   | `0` (excepción documentada: barra coral a ras)  |

## CVD y superficies de estado (decisión Fase 2)

Se evaluaron pares entre superficies de estado (`success-bg`, `warning-bg`, `error-bg`, `info-bg`) con `check-cvd`: dos pares quedan por debajo de ΔE ≥ 8 en protan (`success-bg vs error-bg` 7,33; `success-bg vs info-bg` 7,33). **No se añaden al gate ni se altera la paleta.**

Motivo (decisión D2): el estado nunca se comunica solo por color. Todo tono de estado lleva marcador automático obligatorio (punto o icono) **y texto**. La separabilidad cromática entre superficies de estado no es un requisito de accesibilidad cuando el estado es redundante con forma y texto. El gate CVD se mantiene estricto sobre la paleta categórica de data-viz (34/34), que sí depende del color para distinguir series.
