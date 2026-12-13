# Seguridad y supply chain — `@buildertechco/ui`

Postura preventiva en CI/CD (issue #20, ADR-013): SAST con CodeQL, SCA con
Dependabot + OSV-Scanner + `pnpm audit`, SBOM CycloneDX por corrida y
atestación de procedencia del tarball publicado. La decisión de fondo está
en [ADR-013](../adrs/013-supply-chain-hardening.md); los jobs viven en
[`ci.yml`](../../.github/workflows/ci.yml), [`codeql.yml`](../../.github/workflows/codeql.yml)
y [`release.yml`](../../.github/workflows/release.yml).

## SAST — CodeQL

- Workflow versionado `.github/workflows/codeql.yml` (setup avanzado):
  `github/codeql-action` `@v4`, lenguaje `javascript-typescript`,
  `build-mode: none` (no requiere compilar el DS) y
  [configuración propia](../../.github/codeql/codeql-config.yml) que ignora
  artefactos (`dist/`, `node_modules/`, `storybook-static/`, `coverage/`,
  reportes y `e2e/`). Corre en PRs y pushes a `main`/`develop` y semanal
  (lunes 06:30 UTC, tras Dependabot).
- Permisos mínimos: `contents: read`, `actions: read`,
  `security-events: write` (solo para subir SARIF a la pestaña Security).
- Hallazgos: Security → Code scanning. Triage inicial esperado: cero
  hallazgos accionables en `src/`; cualquier alerta nueva se resuelve en la
  PR que la introduce o se documenta aquí con su justificación.

## SCA — dependencias

| Control      | Dónde                                                                      | Bloquea                                       |
| :----------- | :------------------------------------------------------------------------- | :-------------------------------------------- |
| Dependabot   | `.github/dependabot.yml` (semanal lun 06:00, límite 10, groups dev/peer)   | No: abre PRs `chore(deps)`                    |
| `pnpm audit` | Job `Security Audit` (high/critical)                                       | Sí                                            |
| OSV-Scanner  | Job `osv-scan` (reusable workflow oficial `v2.7.1`, SARIF a Code Scanning) | Sí, ante vulnerabilidades en `pnpm-lock.yaml` |

- El job `Security Audit` guarda `audit-report.json` como artifact
  (`audit-report`, 30 días) y resume high/critical en el job summary.
  Las transitivas vulnerables se parchean con overrides fijados por versión
  exacta en `pnpm-workspace.yaml` (nunca `latest`).
- `pnpm audit signatures` (mismo job) verifica las firmas de registro de
  los paquetes instalados contra el registry; un paquete con firma ausente o
  inválida rompe el job.
- Dependabot actualiza `main`; antes de mergear cada PR se valida contra CI
  y, si toca runtime (`lucide-react`, `clsx`, `tailwind-merge`), con build +
  size-limit + regresión visual en un chore propio con su bump.

## SBOM

- El job `Security Audit` genera el SBOM CycloneDX JSON con
  `anchore/sbom-action@v0` (Syft): artifact `sbom.cdx.json`, retención de
  90 días por corrida. No se añaden binarios de escaneo como devDependencies
  del paquete (menos superficie de supply chain en el árbol del DS).

## Procedencia (provenance)

- `npm publish --provenance` solo genera statements para paquetes **públicos
  de npmjs**; este paquete se publica `restricted` en GitHub Packages, donde
  ese flag no aplica.
- En su lugar, `release.yml` (solo con `dry-run=false`) empaqueta el tarball
  (`pnpm pack --pack-destination attestation`), lo atesta con
  `actions/attest@v4` (permiso `attestations: write` +
  `id-token: write`, solo en ese job) y recién después ejecuta
  `pnpm publish`. La atestación queda asociada al run y al commit de `main`.

## Licencia

- El texto `LICENSE` es la **Unlicense** (dominio público). El campo `license` de
  `package.json` es `"license": "Unlicense"` (identificador SPDX), verificado
  por `scripts/security-hardening.test.mjs`. No es MIT ni `UNLICENSED`.

## Publicación, 2FA y tokens

- Solo publica el workflow `Release` desde `main` con los 8 gates en verde;
  el token es `secrets.GITHUB_TOKEN` efímero del propio run
  (`packages: write` solo en ese job). **No hay `NPM_TOKEN` de larga vida**,
  así que no existe rotación de 90 días que operar: si algún día se introduce
  un PAT, rota en ≤90 días y se documenta aquí antes de usarlo.
- Publishers autorizados: personas con permiso de escritura en el repo y
  membresía en el equipo de mantenimiento del paquete, con **2FA activo** en
  su cuenta de GitHub (requisito de la organización para cuentas con acceso
  `write:packages`). Las altas y bajas se registran en este documento.
- El tag `vX.Y.Z` y la GitHub Release siguen siendo manuales, posteriores a
  un publish exitoso (ADR-004).

## Consumer con CSP estricta

`pnpm test:consumer` levanta la app Next.js de ejemplo con header
`Content-Security-Policy: default-src 'self'; script-src 'self'; style-src
'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'` y verifica
que el header llega intacto junto al markup renderizado del DS. El DS no
inyecta scripts inline: todo su JS/CSS viaja como archivos externos de
`dist/`. El runtime inline propio de Next.js (payload RSC/hidratación) es
responsabilidad de configuración del consumidor (p. ej. nonces).

## Pasos manuales en Settings (humanos, no versionables)

1. **CodeQL**: si el CodeQL analysis está en modo _default_, cambiarlo a
   _advanced_ (o desactivar el default) **antes** de mergear `codeql.yml` a
   la rama por defecto; ambos modos no coexisten. Confirmar al menos un run
   en verde y la subida de SARIF a Security → Code scanning.
2. **Dependabot security updates**: habilitar _Dependabot security updates_
   (y, si aplica, _grouped security updates_) en Settings → Security.
   Los `reviewers` de Dependabot solo se fijan con handles reales del equipo.
3. **Protección de rama**: marcar como checks obligatorios los jobs de CI,
   `OSV Vulnerability Scan` y el check de CodeQL en `main`/`develop`.
4. Verificar en el primer release real que la atestación del tarball aparece
   asociada al paquete publicado en GitHub Packages.

Sin estos pasos, los workflows existen y corren, pero los checks no bloquean
el merge y la subida de SARIF puede no surtir efecto.
