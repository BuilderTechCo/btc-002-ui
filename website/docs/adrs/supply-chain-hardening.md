---
title: 'Hardening de supply chain (SAST/SCA/SBOM/provenance) — @buildertechco/ui'
sidebar_label: 'Hardening de supply chain'
---

**Estado**: Aceptado | **Fecha**: 2026-12-12

---

## Contexto

La issue #20 pedía cerrar la postura reactiva de seguridad (auditoría 3.0/5):
sin SAST, sin escaneo de vulnerabilidades más allá de `pnpm audit`, sin SBOM
y sin procedencia verificable del paquete publicado. ADR-011 dejó
explícitamente CodeQL, SBOM y provenance fuera del pipeline base, para esta
issue.

## Decisión

| Pieza       | Implementación                                                                                                                                                                                                       |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SAST        | Workflow `.github/workflows/codeql.yml` (setup avanzado): `github/codeql-action@v4`, `javascript-typescript`, `build-mode: none`, config en `.github/codeql/codeql-config.yml`; PR/push a `main`/`develop` + semanal |
| SCA (deps)  | Dependabot semanal existente + job `osv-scan` en `ci.yml` con el reusable workflow oficial `google/osv-scanner-action@v2.7.1` sobre `pnpm-lock.yaml` (SARIF a Code Scanning)                                         |
| SCA (CI)    | Job `Security Audit`: `pnpm audit --audit-level=high --json` con artifact `audit-report.json` (30 días), resumen high/critical en el job summary y `pnpm audit signatures` sobre los paquetes instalados             |
| SBOM        | `anchore/sbom-action@v0` (Syft) en el job `Security Audit`: CycloneDX JSON, artifact `sbom.cdx.json`, retención de 90 días                                                                                           |
| Procedencia | `actions/attest@v4` sobre el tarball de `pnpm pack` en `release.yml`, antes de `pnpm publish`; permisos `id-token`/`attestations: write` solo en ese job                                                             |
| Licencia    | `"license": "Unlicense"` en `package.json` (SPDX), alineado con el `LICENSE` raíz                                                                                                                                    |
| Contrato    | `scripts/security-hardening.test.mjs` (`pnpm test:security-hardening`, incluido en `test:static`)                                                                                                                    |

Todo el escaneo corre como **acciones de terceros fijadas por tag** (`@v4`,
`@v2.7.1`, `@v0`) ejecutadas en el runner, **sin añadir binarios de escaneo
como devDependencies** (`osv-scanner`, `@cyclonedx/bom`): el árbol del DS no
gana superficie de supply chain para poder auditarla.

### Por qué atestación GitHub y no `npm publish --provenance`

Las provenance statements de npm solo se generan para paquetes **públicos
publicados en npmjs**. Este paquete se publica `restricted` en GitHub
Packages (`publishConfig`), donde `--provenance` no tiene efecto. La
atestación de build de GitHub sobre el tarball exacto que se publica da la
misma garantía verificable (origen: repo + workflow + commit de `main`)
dentro del registro real del paquete. Ver `gobernanza/security`.

### Por qué setup avanzado de CodeQL y no solo default en Settings

El modo default no es versionable ni revisable en PR. El workflow avanzado
queda en el repo, con exclusiones declaradas y permisos mínimos por job. El
conmutador en Settings (default → advanced, no coexisten) es un paso humano
documentado en la guía de seguridad.

## Alternativas consideradas

### Binarios como devDependencies (`pnpm add -D osv-scanner`, `@cyclonedx/bom`)

- **Pros**: mismos comandos en local y en CI, sin acciones de terceros.
- **Cons**: binarios ejecutables dentro del grafo auditado; `@cyclonedx/bom`
  ya no es el nombre vigente de la herramienta CycloneDX para npm/pnpm.
- **Por qué no**: las acciones oficiales/reusable workflows (`v2.7.1`,
  Syft vía `sbom-action`) ya fijan versión y no ensucian el lockfile.

### `npm publish --provenance --access restricted`

- **Por qué no**: npm provenance exige registro público npmjs; contra
  GitHub Packages restricted no genera statement alguno.

### Comentario de PR en el job de seguridad

- **Por qué no**: exige `pull-requests: write` en CI. El artifact JSON +
  job summary dan la misma evidencia sin ampliar permisos.

## Consecuencias

### Positivas

- Toda PR queda sujeta a `pnpm audit`, OSV y CodeQL sin depender de la
  memoria del autor; el SBOM CycloneDX queda como artifact por corrida.
- El paquete publicado es atestable: cada tarball `restricted` nace de un
  run de `release.yml` en `main` con gates completos.

### Negativas / riesgos

- El primer run remoto de CodeQL, `osv-scan` y la atestación no se ha visto
  hasta mergear a `develop`/`main` y disparar el release: pueden requerir
  ajustes de permisos o del conmutador de CodeQL en Settings.
- Hasta aplicar la protección de rama en Settings, los checks nuevos no
  bloquean el merge aunque corran.
- Tags de acciones (`@v0`, `@v4`) se mueven dentro de su major: Dependabot
  no actualiza actions en este repo (solo npm); revisar majors al actualizar.

## Referencias

- `.github/workflows/ci.yml`, `.github/workflows/codeql.yml`, `.github/workflows/release.yml`
- `.github/codeql/codeql-config.yml`, `.github/dependabot.yml`
- `gobernanza/security`, `guias/ci-cd`
- Issue #20 (seguridad) y ADR-011 (pipeline base)
