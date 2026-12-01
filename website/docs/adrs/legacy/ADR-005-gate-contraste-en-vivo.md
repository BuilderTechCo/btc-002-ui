---
title: 'ADR-005: Live contrast gate with an explicit regression test'
sidebar_label: 'ADR-005: Live contrast gate with an explicit regression test'
---

# ADR-005: Live contrast gate with an explicit regression test

## Status

Accepted

## Date

2026-11-20

## Context

The original contrast checker used a hard-coded token map. It reported "ALL CRITICAL PASSED" while validating values that no longer existed in `tokens.css`. After fixing the parser, a second flaw remained: `text-muted` checks were unconditionally flagged as `isKnownLimitation`, so any failure — including text with a 1,00:1 ratio — was downgraded to a warning and the gate still exited 0.

## Decision

`check-contrast.mjs` reads `tokens.css` at runtime, strips comments, parses `:root` / `[data-theme="light"]` / `[data-theme="dark"]` blocks and resolves `var()` recursively. A check is a "known limitation" only when it **fails** and the limitation is explicitly allowed; passing checks always count as critical passes. `text-muted` has no such allowance. `scripts/test-contrast-gate.mjs` injects a 1:1 value into a temporary copy of the tokens file via `BTC_TOKENS_PATH` and requires exit 1.

## Alternatives Considered

### Trust the validator output and document limitations manually

- Pros: no code changes.
- Cons: exactly how the false guarantee appeared twice.
- Rejected.

### Use an external accessibility service

- Pros: independent audit.
- Cons: new dependency and network requirement; cannot gate locally.
- Rejected.

## Consequences

- The gate prints `Critical passed: 69/69` and 0 failures; "known limitations" are only genuinely failing decorative borders.
- `node scripts/test-contrast-gate.mjs` is part of the standard verification set.
- CVD (`check-cvd.mjs`) remains a separate 28-pair ΔE check; it is not folded into contrast.
- Browser contrast measurements must wait for CSS transitions to settle before being recorded as evidence.
