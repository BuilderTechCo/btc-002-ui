---
title: 'ADR-001: CSS custom properties as the single source of truth'
sidebar_label: 'ADR-001: CSS custom properties as the single source of truth'
---

# ADR-001: CSS custom properties as the single source of truth

## Status

Accepted

## Date

2026-11-20

## Context

The design system needed one authoritative definition of color, spacing, typography, and motion that could serve both Tailwind utilities and hand-written documentation. Earlier revisions duplicated token values inside validator scripts and Markdown reference tables, which produced false guarantees: the validator reported passing contrast for values that were no longer in the CSS.

## Decision

`tokens.css` is the only source of truth. `globals.css` maps those custom properties into Tailwind v4 `@theme static` / `@theme inline`. Validators and documentation must resolve values from `tokens.css` rather than keeping literal copies. Semantic roles (`--btc-bg-*`, `--btc-text-*`, `--btc-border-*`, `--btc-action-*`) are consumed by components; primitives (`--btc-color-*`) are not used directly in the semantic layer. Legacy aliases live in a single `html { }` block and are scheduled for removal in a future major version.

## Alternatives Considered

### Keep literal maps in validators

- Pros: zero parsing, fast, easy to read.
- Cons: drifts silently from CSS; caused the false contrast guarantee fixed in ADR-005.
- Rejected: correctness outranks convenience.

### Generate tokens from a JS/JSON design-token pipeline

- Pros: typed, can emit multiple formats.
- Cons: new dependency and build step for a static documentation site; the project has no JS runtime in production.
- Rejected: disproportionate for a CSS-first system.

## Consequences

- `check-contrast.mjs` parses `tokens.css` and resolves `var()` recursively; it fails with exit 2 if a role cannot be resolved.
- Documentation tables must be regenerated when tokens change; ADR-005 adds a gate for that divergence.
- Adding a token now requires a canonical name per `convencion-nombres.md` and an entry in `FICHA-TECNICA.md` if a component consumes it.
