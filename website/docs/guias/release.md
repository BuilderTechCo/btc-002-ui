---
title: 'Guía de Release — @buildertechco/ui'
sidebar_label: 'Guía de Release'
---

# Guía de Release — `@buildertechco/ui`

> **ORDEN EXPLÍCITA DEL OWNER**: Este flujo es obligatorio e inmutable. Todos los agentes y colaboradores deben respetarlo sin excepción. No hay automatización que lo sustituya.

---

## Flujo completo de release (ORDEN INMUTABLE)

```mermaid
flowchart TD
    A[PR mergeada a main<br/>✅ CI verde + 👍 Aprobación DS Owner] --> B[Humano: Incrementa version en package.json<br/>+ Actualiza CHANGELOG.md<br/>patch/minor/major según SemVer]
    B --> C[PR de release mergeada a main<br/>con versión + CHANGELOG ya actualizados]
    C --> D[Humano: Actions → Release → Run workflow<br/>en branch main]
    D --> E[release.yml ejecuta verificación previa<br/>8 gates obligatorios]
    E --> F{¿dry-run?}
    F -->|true| G[Echo: Dry-run OK. No publica.]
    F -->|false| H[pnpm publish → GitHub Packages]
    H --> I[Humano: tag vX.Y.Z + GitHub Release<br/>manual post-publish]
```

---

## Detalle paso a paso (NO SALTAR NINGUNO)

### Paso 1 — PR mergeada a `main` (pre-requisito)

- Todos los checks de CI en verde (`Quality Gates`, `Storybook Tests`, `Build & Size Budgets`, `Visual Smoke`, `Security Audit`)
- Aprobación explícita del **DS Owner**
- Merge a `main` (squash o merge commit)
- Incluye el bump de versión + CHANGELOG de esa issue, resueltos en su PR según `docs/gobernanza/versionado.md`

### Paso 2 — Humano: Incrementa versión + CHANGELOG (EN PR DE RELEASE)

```bash
# En rama de release (ej: chore/release-v0.5.4)
# 1. Edita package.json → "version": "0.5.4"
# 2. Edita CHANGELOG.md → Mueve [Unreleased] a ## [0.5.4] - 2026-12-11
# 3. Actualiza docs afectadas si aplica
```

- **Regla**: El bump y el CHANGELOG se resuelven en la PR de cada issue, **antes** de mergear a `main`; la PR de release los consolida sin un segundo bump
- **Regla**: Sigue `docs/gobernanza/versionado.md` y ADR-004 (SemVer estricto)
- **Regla**: Agentes NO hacen bump, NO hacen commit, NO hacen tag (CLAUDE.md)

### Paso 3 — PR de release mergeada a `main`

- La PR incluye: `package.json` (version bump) + `CHANGELOG.md` + docs
- CI corre de nuevo (checks verdes)
- Merge a `main` tras aprobación DS Owner

### Paso 4 — Humano: Dispara workflow manual

- Va a **GitHub → Actions → Release → Run workflow**
- Confirma branch: `main`
- Opcional: `dry-run: true` para validar sin publicar (recomendado primera vez)
- Click **Run workflow**

### Paso 5 — release.yml ejecuta (SECUENCIAL, falla rápido)

Solo desde `main` (guard por ref).

```yaml
Verificación previa COMPLETA (8 gates, en orden):
  0. pnpm format:check          # formato del repo
  1. pnpm quality:verify        # typecheck + lint + check:design + test
  2. pnpm test:static           # contratos + component-files + suppressions + docs
  3. pnpm test:storybook        # 735 tests Chromium
  4. pnpm exec playwright test e2e/visual/iframe.visual.spec.ts --project=light-laptop --project=dark-desktop  # visual smoke
  5. pnpm test:consumer         # Vite/Tailwind + Next.js 16.5.1 Turbopack
  6. pnpm build                 # build completo a dist/
  7. pnpm size-limit            # budgets de tamaño (5 budgets)
```

- Si **cualquier gate falla**: workflow se detiene, **NO publica**
- Si **todos pasan**: continúa a publish

### Paso 6 — Publicación (solo si dry-run=false)

- Si `dry-run=false`: `pnpm pack --pack-destination attestation` y atestación de procedencia del tarball con `actions/attest@v4` (ADR-013), antes de publicar
- `pnpm publish` con `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`
- Permisos job: `contents: read` + `packages: write`
- **`release.yml` no crea tag ni GitHub Release**: tras un publish OK, una persona crea el tag `v<version>` y la GitHub Release (plantilla `.github/ISSUE_TEMPLATE/release.md`), como en el historial `v0.5.x`

### Paso 7 — Tag + GitHub Release (manual, posterior al publish)

- Tras un publish OK, una persona crea el tag firmado `v<version>` sobre el commit de `main` publicado y la GitHub Release con la plantilla de release
- Ni GitHub Packages ni `release.yml` generan el tag ni la Release de forma automática (ver ADR-004: proceso vigente manual)
- Verificable en repo → **Tags**, **Releases** y **Packages** (sidebar)

---

## Lo que NUNCA ocurre (prohibido)

| Acción prohibida                 | Por qué                                                                   |
| -------------------------------- | ------------------------------------------------------------------------- |
| Tag/Release automáticos          | No los genera GitHub Packages ni `release.yml`: son manuales post-publish |
| `pnpm publish` sin gates previos | `release.yml` los ejecuta obligatoriamente                                |
| Bump version por agente/hook     | Solo humano en PR, aprobado por DS Owner                                  |
| Merge a main sin CI verde        | Branch protection lo bloquea                                              |
| Auto-merge de release PR         | Requiere aprobación DS Owner explícita                                    |

---

## Dry-run mode (validación sin publicar)

```yaml
# En Actions → Release → Run workflow:
dry-run: true # default: false
```

- Ejecuta **TODOS los 8 gates** + `build`
- **NO ejecuta** `pnpm publish`
- Úsalo: primera vez, tras cambios en workflow, o para validar main

---

## Versionado (referencia rápida + obligatoria)

| Tipo de cambio                               | Incremento | Ejemplo           |
| -------------------------------------------- | ---------- | ----------------- |
| Bug fix, docs, chore, refactor sin API break | `patch`    | `0.5.4` → `0.5.5` |
| Nueva funcionalidad compatible               | `minor`    | `0.5.4` → `0.6.0` |
| Breaking change en API pública               | `major`    | `0.5.4` → `1.0.0` |

**Fuente de verdad**: `docs/gobernanza/versionado.md` + ADR-004

---

## Troubleshooting

| Síntoma                              | Causa                              | Acción                                             |
| ------------------------------------ | ---------------------------------- | -------------------------------------------------- |
| `npm ERR! 403 Forbidden`             | Versión ya existe en registry      | Bump patch + nueva PR de release                   |
| `pnpm publish` falla en verificación | Gates rotos en `main`              | Revisa CI de `main`; no fuerces publish            |
| Workflow no aparece en Actions       | Archivo malformado o branch ≠ main | Verifica `.github/workflows/release.yml` en `main` |
| `GITHUB_TOKEN` sin `packages:write`  | Configuración workflow             | Job declara `permissions: { packages: write }`     |

---

## Verificación post-publicación (obligatoria)

```bash
# 1. Verifica el tag v<version> apuntando al commit de main publicado
# 2. Verifica en Packages (sidebar repo) y en Releases
# 3. Test en consumidor real:
npm config set --location=user //npm.pkg.github.com/:_authToken "$NODE_AUTH_TOKEN"
pnpm add @buildertechco/ui@<version>
```

---

## Rollback / Re-publicación

**No se puede re-publicar la misma versión** (error 403 GitHub Packages).

Si hay error en el paquete publicado:

1. Nueva PR de release: bump patch (`0.5.4` → `0.5.5`) + CHANGELOG
2. Merge a `main`
3. Dispara `release.yml` de nuevo

---

## Referencias normativas (obligatorias)

- `CLAUDE.md` — Agentes no crean ramas/tags/commits/PR sin aprobación humana
- `AGENTS.md` — Validación local obligatoria antes de PR; versión por issue
- `gobernanza/versionado.md` — Política SemVer
- `adrs/versionado-independiente.md` (ADR-004) — Proceso vigente manual (publish + tag/Release manuales)
- `adrs/ci-cd-pipeline.md` (ADR-011) — Arquitectura pipeline
- `.github/workflows/release.yml` — Implementación técnica
- `.github/ISSUE_TEMPLATE/release.md` — Plantilla issue
- `.github/pull_request_template.md` — Plantilla PR
