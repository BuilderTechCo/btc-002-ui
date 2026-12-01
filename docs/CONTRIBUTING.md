# Contributing to @buildertechco/ui

> **Design System Governance** — How to propose, review, and ship token/component changes.

---

## Governance Model

| Role               | Responsibility                                                          |
| ------------------ | ----------------------------------------------------------------------- |
| **DS Maintainers** | Final approval on token changes, breaking changes, version bumps        |
| **Contributors**   | Propose changes via PR, follow token/naming conventions                 |
| **Consumers**      | Report issues, request tokens via issues (not direct PRs to tokens.css) |

**Decision rule:** Token additions/changes require **2 maintainer approvals**. Documentation-only changes: 1 approval.

---

## Token Change Process

### 1. Before You Start

- Check [TOKENS.md](TOKENS.md) — is the token already covered by a semantic role?
- Search existing issues/PRs — avoid duplicates
- For new colors: run `node scripts/check-contrast.mjs` locally first

### 2. Proposing a Token Change

**New primitive color family:**

1. Open an issue with: use case, proposed name, 11-step scale (50–950), contrast validation
2. Get maintainer alignment before implementing
3. Add to `tokens.css` in `@layer base` → primitives section
4. Update `check-contrast.mjs` tokens object
5. Run `pnpm test:storybook` — must pass all 62 checks
6. Update TOKENS.md (auto-generated, but verify)
7. Bump version (patch for additions, minor for new families)

**New semantic role:**

1. Use existing primitives — never raw hex in semantic layer
2. Define for both `:root` (light) and `[data-theme="dark"]`
3. Ensure WCAG AA (4.5:1 text, 3:1 UI) on intended backgrounds
4. Add to `tokens.css` semantic section
5. Update globals.css `@theme` if Tailwind utility needed

**Modifying existing token:**

- **Primitive:** Requires migration plan (legacy alias + deprecation timeline)
- **Semantic:** Must pass contrast on all affected backgrounds
- **Never** change token names — add new, alias old, deprecate in v2

### 3. Naming Conventions

| Layer            | Prefix                         | Example                                  |
| ---------------- | ------------------------------ | ---------------------------------------- |
| Primitive family | `--btc-color-<family>-<step>`  | `--btc-color-forest-500`                 |
| Primitive RGB    | `--btc-color-<family>-950-rgb` | `--btc-color-forest-950-rgb`             |
| Semantic role    | `--btc-<category>-<role>`      | `--btc-bg-surface`, `--btc-text-primary` |
| Spacing          | `--btc-space-<n>`              | `--btc-space-4`                          |
| Radius           | `--btc-radius-<size>`          | `--btc-radius-md`                        |
| Typography       | `--btc-text-<role>-size`       | `--btc-text-body-size`                   |
| Motion           | `--btc-duration-<speed>`       | `--btc-duration-base`                    |
| Z-index          | `--btc-z-<layer>`              | `--btc-z-modal`                          |
| Elevation        | `--btc-elevation-<level>`      | `--btc-elevation-3`                      |
| Data viz         | `--btc-viz-<type>-<n>`         | `--btc-viz-cat-1`                        |

**Forbidden:** Raw hex in semantic layer, arbitrary values, `!important`, new color families without approval.

### 4. Contrast Requirements

| Context                      | Minimum Ratio | Tool                 |
| ---------------------------- | ------------- | -------------------- |
| Text (body)                  | 4.5:1         | `check-contrast.mjs` |
| Text (large ≥18px/14px bold) | 3:1           | `check-contrast.mjs` |
| UI borders/controls          | 3:1           | `check-contrast.mjs` |
| Focus rings                  | 3:1           | `check-contrast.mjs` |

**Known documented exceptions** (large text only):

- `text-muted` on `bg-surface` (light): 4.44:1
- `text-muted` on `bg-surface` (dark): 2.52:1
- `text-secondary` on `bg-surface` (dark): 3.2:1

---

## Component Change Process

Components live in consumers (Next.js apps, Shopify themes). This repo only holds **tokens + globals + documentation**.

If you need a new component pattern:

1. Propose in consumer repo first
2. If generic enough, extract token needs here
3. Add tokens → globals.css `@theme` → document in `website/docs/` (portal)

---

## Versioning

| Change Type                   | Version Bump              | Example                                        |
| ----------------------------- | ------------------------- | ---------------------------------------------- |
| Bug fix (contrast, typo)      | **Patch** (1.2.0 → 1.2.1) | coral-600 darkened                             |
| New token/role (non-breaking) | **Minor** (1.2.0 → 1.3.0) | New `--btc-viz-cat-9`                          |
| Token rename/removal          | **Major** (1.2.0 → 2.0.0) | `--btc-color-warm-*` → `--btc-color-neutral-*` |
| Breaking semantic change      | **Major**                 | `bg-surface` now points to different primitive |

**Current:** <!-- VERSION -->v1.0.0-draft<!-- /VERSION --> — semantic roles consolidated, legacy aliases kept for compatibility.

---

## Local Development

```bash
# Install
pnpm install

# Watch CSS build
pnpm dev:docs

# Verify tokens
pnpm check:design

# Verify contrast (62 pairs)
pnpm test:storybook

# Build production CSS
pnpm build

# Build: paquete (JS + .d.ts + CSS → dist/) y portal (build:docs → website/build)
pnpm build:docs
```

---

## Pull Request Checklist

- [ ] `pnpm check:design` passes
- [ ] `pnpm test:storybook` passes (all 62 ✅)
- [ ] `pnpm check:design` passes
- [ ] TOKENS.md updated (or will be auto-generated)
- [ ] Version bumped in package.json (if token/role change)
- [ ] No raw hex in semantic layer
- [ ] Both light/dark defined for new semantic roles
- [ ] Legacy alias added if modifying existing token name

---

## Code of Conduct

- Be respectful in issues/PRs
- Design decisions are documented — reference DESIGN.md, not opinions
- Accessibility is non-negotiable
- No `!important`, no arbitrary values in tokens

---

## Questions?

Open a GitHub issue with label `governance` or ping @buildertechco/ui-maintainers.
