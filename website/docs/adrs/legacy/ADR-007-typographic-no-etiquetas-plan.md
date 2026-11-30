---
title: 'ADR-007: Typographic components are not plain HTML tags'
sidebar_label: 'ADR-007: Typographic components are not plain HTML tags'
---

# ADR-007: Typographic components are not plain HTML tags

## Status

Accepted

## Date

2026-11-20

## Context

The catalog originally exposed a single `Typography` entry whose code example used bare HTML elements with invented attributes (`<h2 level="2">`, `<p size="body">`, `<span tone="muted">`). Those attributes are not valid HTML and communicate the wrong contract: authors would be writing raw tags instead of consuming a design-system component. The category also mixed three different responsibilities — headings, paragraphs and inline text — under one name.

## Decision

The **Typographic** category contains three components: **Heading**, **Paragraph** and **Text**. They are consumed as components (`<Heading level={2}>`, `<Paragraph size="body">`, `<Text size="caption" tone="muted">`), never as bare HTML tags with custom attributes. Each component renders the appropriate semantic HTML element internally; the rendered element is an implementation detail, not the public API. The public API uses the canonical glossary: `level`, `size`, `tone`, `children`. Canonical tone values are `brand`, `neutral`, `success`, `warning`, `danger`, `info`, with `neutral` as the default. A subdued appearance is expressed through `--btc-text-muted` in the token layer, not through an invented `muted` tone value.

## Alternatives Considered

### Keep raw HTML tags and document allowed attributes

- Pros: no wrapper, no component layer.
- Cons: invalid attributes, no enforcement, no single place to change typography, and authors bypass the design system.
- Rejected.

### One `Typography` component with a `kind` prop

- Pros: one export.
- Cons: merges three responsibilities and forces a prop (`kind`) only to select an element; the category name stops being meaningful.
- Rejected: superseded by this ADR.

## Consequences

- All 64 fichas use component syntax in every code example; no bare HTML element with DS props appears in examples. This applies beyond Typographic to Button, TextField, Badge and every other component.
- The global search index and the `Typographic` group include Heading, Paragraph and Text.
- Documentation that previously referenced `Typography` as one entry is updated to the three components.
- Semantic HTML is still required: the component must render a real heading with a correct `level`, never a styled `<div>`.
