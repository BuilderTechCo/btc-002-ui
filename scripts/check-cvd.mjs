#!/usr/bin/env node
// check-cvd.mjs — Gate de distinción de la paleta categórica bajo deficiencias de color.
//
// Metodología:
//  - Matrices de Machado et al. (2009) para tricromacía anómala, severity 0.6
//    (el nivel que una paleta categórica debe soportar en uso real).
//  - ΔE en OKLab, multiplicado por 100 para expresarlo en la misma escala que
//    la documentación histórica (umbral ≥ 8).
//  - Pares evaluados: los 28 pares de los 8 tokens `--btc-viz-cat-*`, en
//    protanopia, deuteranopia y tritanopia.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const TOKENS_PATH = join(ROOT, 'src', 'styles', 'tokens.css');
export const SEVERITY = 0.6;
export const MIN_DELTA_E = 8;

// Machado, Oliveira & Fernandes (2009), matrices de severidad 1.0 en RGB lineal.
export const CVD_MATRICES = {
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

export function hexToLinearRgb(hex) {
  const value = hex.trim().replace('#', '');
  if (!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw new Error(`Color hex no válido: ${hex}`);
  }
  const full =
    value.length === 3
      ? value
          .split('')
          .map((c) => c + c)
          .join('')
      : value;
  return [0, 2, 4].map((i) => {
    const channel = parseInt(full.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
}

export function linearRgbToOkLab([r, g, b]) {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const [l_, m_, s_] = [l, m, s].map((x) =>
    x < 0 ? -(Math.abs(x) ** (1 / 3)) : x ** (1 / 3),
  );
  return [
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  ];
}

export function simulateCvd(rgb, kind, severity = SEVERITY) {
  const base = CVD_MATRICES[kind];
  if (!base) throw new Error(`Tipo CVD desconocido: ${kind}`);
  return base.map((row, i) => {
    const mixed = row.map(
      (value, j) => (1 - severity) * (i === j ? 1 : 0) + severity * value,
    );
    const channel = mixed.reduce((sum, value, j) => sum + value * rgb[j], 0);
    return Math.min(1, Math.max(0, channel));
  });
}

export function deltaEok(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 100;
}

export function parseCategoricalPalette(css) {
  const primitives = new Map();
  for (const match of css.matchAll(
    /--(btc-color-[\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g,
  )) {
    primitives.set(match[1], match[2]);
  }

  const palette = [];
  for (const match of css.matchAll(/--btc-viz-cat-(\d+):\s*([^;]+);/g)) {
    let value = match[2].trim();
    const ref = value.match(/^var\(--(btc-color-[\w-]+)\)$/);
    if (ref) {
      value = primitives.get(ref[1]);
      if (!value) throw new Error(`Token primitivo sin resolver: ${ref[1]}`);
    }
    palette.push({ id: `cat-${match[1]}`, hex: value });
  }
  palette.sort((a, b) => Number(a.id.slice(4)) - Number(b.id.slice(4)));
  return palette;
}

export function checkPalette(css) {
  const palette = parseCategoricalPalette(css);
  const results = [];
  for (const kind of Object.keys(CVD_MATRICES)) {
    const converted = palette.map((color) =>
      linearRgbToOkLab(simulateCvd(hexToLinearRgb(color.hex), kind)),
    );
    for (let i = 0; i < palette.length; i += 1) {
      for (let j = i + 1; j < palette.length; j += 1) {
        const value = deltaEok(converted[i], converted[j]);
        if (value < MIN_DELTA_E) {
          results.push({ kind, a: palette[i].id, b: palette[j].id, value });
        }
      }
    }
  }
  return { palette, failures: results };
}

function main() {
  const css = readFileSync(TOKENS_PATH, 'utf8');
  const { palette, failures } = checkPalette(css);
  process.stdout.write(
    `check-cvd: ${palette.length} colores categóricos, severidad ${SEVERITY}, ΔE ≥ ${MIN_DELTA_E}\n`,
  );
  if (failures.length === 0) {
    process.stdout.write(
      `✅ ${(palette.length * (palette.length - 1)) / 2} pares × 3 tipos CVD por encima del umbral.\n`,
    );
    return;
  }
  console.error(`❌ ${failures.length} pares por debajo de ΔE ${MIN_DELTA_E}:`);
  for (const failure of failures) {
    console.error(
      `   ${failure.kind}: ${failure.a} vs ${failure.b} → ΔE ${failure.value.toFixed(2)}`,
    );
  }
  process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  main();
}
