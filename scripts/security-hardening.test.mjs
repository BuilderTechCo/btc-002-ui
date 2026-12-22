import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8');
const pkg = JSON.parse(read('package.json'));
const ci = read('.github/workflows/ci.yml');
const release = read('.github/workflows/release.yml');

test('development and CI pin the Node.js security release 26.15.1', () => {
  const setup = read('.github/actions/setup/action.yml');
  assert.equal(read('.nvmrc').trim(), '26.15.1');
  assert.match(setup, /node-version: '26\.15\.1'/);
  assert.equal(pkg.engines.node, '>=26');
});

test('Docusaurus Cheerio chain uses patched parse5 8.1.1 and adapter 8', () => {
  const workspace = read('pnpm-workspace.yaml');
  assert.match(workspace, /'cheerio@1\.0\.0-rc\.12>parse5': 8\.1\.1/);
  assert.match(
    workspace,
    /'cheerio@1\.0\.0-rc\.12>parse5-htmlparser2-tree-adapter': 8\.0\.0/,
  );
});

test('package license field matches the Unlicense text in LICENSE', () => {
  assert.equal(pkg.license, 'Unlicense');
  assert.match(read('LICENSE'), /unlicense\.org/);
});

test('CI security job keeps the audit JSON as an artifact and writes a summary', () => {
  assert.match(ci, /pnpm audit --audit-level=high --json > audit-report\.json/);
  assert.match(ci, /name: audit-report/);
  assert.match(ci, /path: audit-report\.json/);
  assert.match(ci, /GITHUB_STEP_SUMMARY/);
  assert.match(ci, /pnpm audit signatures/);
  assert.match(ci, /security-events: write/);
});

test('CI security job generates a CycloneDX SBOM retained for 90 days', () => {
  assert.match(ci, /anchore\/sbom-action@v0/);
  assert.match(ci, /format: cyclonedx-json/);
  assert.match(ci, /output-file: sbom\.cdx\.json/);
  assert.match(ci, /upload-artifact-retention: '90'/);
});

test('OSV scanner job scans the pnpm lockfile and uploads SARIF', () => {
  assert.match(
    ci,
    /google\/osv-scanner-action\/\.github\/workflows\/osv-scanner-reusable\.yml@v2\.7\.1/,
  );
  assert.match(ci, /--lockfile=pnpm-lock\.yaml/);
});

test('CodeQL advanced setup workflow and config exist with least-privilege permissions', () => {
  const codeql = read('.github/workflows/codeql.yml');
  assert.match(codeql, /github\/codeql-action\/init@v4/);
  assert.match(codeql, /github\/codeql-action\/analyze@v4/);
  assert.match(codeql, /languages: javascript-typescript/);
  assert.match(codeql, /build-mode: none/);
  assert.match(codeql, /config-file: \.\/\.github\/codeql\/codeql-config\.yml/);
  assert.match(codeql, /schedule:/);
  assert.match(codeql, /security-events: write/);

  const config = read('.github/codeql/codeql-config.yml');
  assert.match(config, /paths-ignore:/);
  assert.match(config, /dist\/\*\*/);
  assert.match(config, /node_modules\/\*\*/);
});

test('release workflow attests the packed tarball before publishing', () => {
  assert.match(release, /id-token: write/);
  assert.match(release, /attestations: write/);
  assert.match(release, /actions\/attest@v4/);
  assert.match(release, /subject-path: 'attestation\/\*\.tgz'/);
  assert.match(release, /pnpm pack --pack-destination attestation/);
  const attestIndex = release.indexOf('actions/attest@v4');
  const publishIndex = release.indexOf('run: pnpm publish');
  assert.ok(attestIndex > -1 && publishIndex > attestIndex);
});

test('security governance is documented in docs and mirrored to the portal', () => {
  for (const relativePath of [
    'docs/gobernanza/security.md',
    'website/docs/gobernanza/security.md',
  ]) {
    assert.ok(existsSync(join(root, relativePath)), `${relativePath} missing`);
    const content = read(relativePath);
    assert.match(content, /CodeQL/);
    assert.match(content, /SBOM/);
    assert.match(content, /provenance|atestaci/);
    assert.match(content, /2FA/);
  }
  assert.match(read('website/sidebars.ts'), /'gobernanza\/security'/);
});

test('consumer smoke test asserts the strict CSP header on the Next.js app', () => {
  const consumer = read('scripts/test-package-consumer.mjs');
  assert.match(consumer, /Content-Security-Policy/);
  assert.match(consumer, /default-src 'self'/);
  assert.match(consumer, /content-security-policy/);
});
