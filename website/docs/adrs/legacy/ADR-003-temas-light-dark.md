---
title: 'ADR-003: Semantic light/dark themes with forced-theme panels'
sidebar_label: 'ADR-003: Semantic light/dark themes with forced-theme panels'
---

# ADR-003: Semantic light/dark themes with forced-theme panels

## Status

Accepted

## Date

2026-11-20

## Context

The product is a B2B prospecting tool used in long sessions. A simple inversion of grays would erase brand identity in dark mode. The documentation also needs side-by-side previews: a "Light" elevation sample must stay light even when the page uses the dark theme, and vice versa. An earlier removal of the `[data-theme="light"]` block made nested light panels inherit the dark theme from `<html>`.

## Decision

Light is built on Neutral Warm + Canvas; dark is built on Forest, not inverted neutrals. Coral stays invariant for action and focus. Components consume semantic roles only. Both `[data-theme="light"]` and `[data-theme="dark"]` blocks are declared explicitly so nested panels can force a theme independently of the document root. A `[data-theme]` rule rebinds the Tailwind-named aliases (`--color-btc-*`) inside the panel, because those aliases are otherwise resolved at `:root` and would leak the outer theme.

## Alternatives Considered

### Invert CSS variables with `filter: invert()`

- Pros: trivial to implement.
- Cons: destroys hue identity, breaks images and shadows, unreadable coral.
- Rejected.

### Duplicate every component for each theme

- Pros: explicit control.
- Cons: doubles the component surface and guarantees drift.
- Rejected.

## Consequences

- `06 · Temas` and the two elevation panels render correctly regardless of the active document theme.
- Contrast is measured after transitions settle (400–450 ms); instant reads produced false positives during the 140 ms color transition.
- `text-muted` dark resolves to `#B7BEB6` (6,57:1) and light to `#3C4540` (8,89:1); both are critical checks, never "known limitations".
