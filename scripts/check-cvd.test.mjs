import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

import {
  MIN_DELTA_E,
  checkPalette,
  deltaEok,
  hexToLinearRgb,
  linearRgbToOkLab,
} from './check-cvd.mjs';

const css = readFileSync(
  join(process.cwd(), 'src', 'styles', 'tokens.css'),
  'utf8',
);

test('el blanco tiene luminancia OKLab 1 y croma neutra', () => {
  const [l, a, b] = linearRgbToOkLab(hexToLinearRgb('#ffffff'));
  assert.ok(Math.abs(l - 1) < 0.001);
  assert.ok(Math.abs(a) < 0.001);
  assert.ok(Math.abs(b) < 0.001);
});

test('dos colores idénticos tienen ΔE 0', () => {
  const color = linearRgbToOkLab(hexToLinearRgb('#3b82f6'));
  assert.equal(deltaEok(color, color), 0);
});

test('la paleta categórica vigente supera el umbral en los tres tipos CVD', () => {
  const { palette, failures } = checkPalette(css);
  assert.equal(palette.length, 8);
  assert.deepEqual(failures, []);
});

test('el gate detecta dos colores categóricos indistinguibles', () => {
  const duplicate = css.replace(
    '--btc-viz-cat-7: #22c55e;',
    '--btc-viz-cat-7: #d946ef;',
  );
  const { failures } = checkPalette(duplicate);
  assert.ok(failures.length > 0);
  assert.ok(failures.every((failure) => failure.value < MIN_DELTA_E));
});
