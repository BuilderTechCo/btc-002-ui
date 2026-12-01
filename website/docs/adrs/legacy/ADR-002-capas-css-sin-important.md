---
title: 'ADR-002: Layered CSS with no `!important` and no self-referencing custom properties'
sidebar_label: 'ADR-002: Layered CSS with no `!important` and no self-referencing custom properties'
---

# ADR-002: Layered CSS with no `!important` and no self-referencing custom properties

## Status

Accepted

## Date

2026-11-20

## Context

An earlier version of the system defined canonical tokens inside `@theme static` as `--btc-radius-md: var(--btc-radius-md)` and, separately, inside an unlayered `html { }` block. Because unlayered CSS outranks layered CSS, those self-references overrode the real values from `:root` and made radii and spacing resolve to an empty computed value — buttons rendered with `border-radius: 0`. The same review found scattered `!important` declarations used to win cascade fights.

## Decision

No `!important` anywhere in the system. Tokens are declared once in `:root` and never redefined as `var()` of themselves. `@theme` blocks only map canonical tokens into Tailwind utility names. Cascade order is expressed with `@layer base` / `@layer utilities` and selector specificity, not force flags. Reduced-motion overrides use sufficiently specific selectors (`html *[class]`) rather than `!important`.

## Alternatives Considered

### Keep `!important` for reduced motion and utilities

- Pros: guaranteed to win over component styles.
- Cons: makes later overrides impossible without more force; hides cascade mistakes; the design spec explicitly bans it.
- Rejected.

### Move all CSS into later layers

- Pros: cleaner cascade.
- Cons: would require rewriting the entire `index.html` inline `<style>` block and changing the preview's behavior before v1.0.0.
- Deferred: it is a redesign, not a refinement.

## Consequences

- A `no-legacy-tokens` linter and a grep gate keep `!important` at zero across source and `dist/`.
- Token self-references are detected by `check-tokens.mjs` (0 orphans, 0 duplicates).
- Focus visibility is achieved with `outline` + `box-shadow` from tokens, with no force flags.
- `.nav-link.is-active` uses `border-radius: 0` as a documented compositional exception, not a cascade hack.
