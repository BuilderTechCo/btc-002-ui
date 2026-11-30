---
title: 'ADR-004: Canonical `md` (8px) radius with documented exceptions'
sidebar_label: 'ADR-004: Canonical `md` (8px) radius with documented exceptions'
---

# ADR-004: Canonical `md` (8px) radius with documented exceptions

## Status

Accepted

## Date

2026-11-20

## Context

Components accumulated radii from 2 px to 16 px and the documentation disagreed with the render: the dialog token said 12 px, its ficha said 16 px, and the CSS produced 8 px; cards and alerts declared 12 px but rendered 8 px. The radius scale also listed "badges, pills, chips" under `xs` while the implementation used `full` for badges and pills.

## Decision

`md` (8 px) is the canonical radius for app components: cards, panels, buttons, inputs, selects, dialogs, alerts, toasts, tables and code containers. The scale keeps `xs` (2 px) for color chips and counters, `sm` (4 px) for dense variants (small buttons, tabs), `lg`/`xl`/`2xl` reserved for marketing surfaces, and `full` for avatars, status pills, progress tracks and switches. Two compositional exceptions are documented explicitly: color swatches use `xs`, and the active sidebar item uses `0` so the 4 px coral bar sits flush with the edge. Inner radii never exceed the container's radius.

## Alternatives Considered

### Keep 12–16 px for dialogs and cards

- Pros: stronger visual hierarchy; common in consumer dashboards.
- Cons: would require changing ~30 components and re-testing every preview; inconsistent with the dense, flat-by-default "Precision Field Guide" direction.
- Rejected for v1.0.0.

### One radius for everything

- Pros: maximum consistency.
- Cons: destroys the pill/avatar language and dense-control differentiation.
- Rejected.

## Consequences

- `--btc-dialog-radius`, `--btc-toast-radius`, `--btc-card-radius` and the component fichas resolve to `var(--btc-radius-md)`.
- `docs/componentes/README.md` no longer cites `rounded-lg` or `h-10`.
- `FICHA-TECNICA.md` includes a traceability matrix of radius and touch target per component.
- Radius samples in `Fundamentos` intentionally keep 2/12/16/24 px because they demonstrate the scale itself.
