// Contrato de contraste de las variantes `strong` semánticas (issue #73, R-001).
// Los roles --btc-success/warning/error/info se usan como TEXTO en soft/outline/quiet,
// por lo que en oscuro deben seguir siendo tonos brillantes; el texto sobre fondos
// strong usa su propio rol (--btc-text-on-strong) y aquí se verifica el par completo.

import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { badgeStyles } from '../components/badge/badge.styles';
import { buttonStyles } from '../components/button/button.styles';
import { linkButtonStyles } from '../components/link-button/link-button.styles';

const tokensCss = readFileSync(
  new URL('../styles/tokens.css', import.meta.url),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '');
const globalsCss = readFileSync(
  new URL('../styles/globals.css', import.meta.url),
  'utf8',
);

function blockBody(css: string, selectorStart: number): string {
  const open = css.indexOf('{', selectorStart);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error('Bloque CSS sin cerrar');
}

function varsFrom(body: string): Map<string, string> {
  const vars = new Map<string, string>();
  for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    const [, name, value] = match;
    if (name !== undefined && value !== undefined) {
      vars.set(name, value.trim());
    }
  }
  return vars;
}

function nthIndexOf(haystack: string, needle: string, nth: number): number {
  let index = -1;
  for (let i = 0; i <= nth; i++) {
    index = haystack.indexOf(needle, index + 1);
    if (index === -1) throw new Error(`Selector no encontrado: ${needle}`);
  }
  return index;
}

const primitives = varsFrom(
  blockBody(tokensCss, nthIndexOf(tokensCss, ':root', 0)),
);

function themed(selector: string, occurrence = 0): Map<string, string> {
  const roles = varsFrom(
    blockBody(tokensCss, nthIndexOf(tokensCss, selector, occurrence)),
  );
  return new Map([...primitives, ...roles]);
}

// El bloque `:root` de roles light se identifica por contenido (define
// --btc-text-on-brand), no por posición: si tokens.css reordena bloques,
// el test sigue resolviendo el tema correcto.
function lightRootVars(): Map<string, string> {
  let from = 0;
  for (;;) {
    const start = tokensCss.indexOf(':root', from);
    if (start === -1) {
      throw new Error('Bloque :root de roles light no encontrado');
    }
    const vars = varsFrom(blockBody(tokensCss, start));
    if (vars.has('--btc-text-on-brand')) {
      return new Map([...primitives, ...vars]);
    }
    from = start + ':root'.length;
  }
}

const themes = {
  'light (:root)': lightRootVars(),
  'light explícito': themed("[data-theme='light']"),
  dark: themed("[data-theme='dark']"),
} as const;

type Rgb = readonly [number, number, number];

function resolveHex(vars: ReadonlyMap<string, string>, name: string): string {
  let value = vars.get(name);
  if (value === undefined) throw new Error(`Token no definido: ${name}`);
  let guard = 0;
  value = value.replace(/\s+/g, ' ');
  const ref = /var\(\s*(--[\w-]+)\s*\)/;
  let match = ref.exec(value);
  while (match !== null && guard++ < 10) {
    const refName = match[1];
    if (refName === undefined) throw new Error('Referencia var() mal formada');
    const next = vars.get(refName);
    if (next === undefined) throw new Error(`Token no definido: ${refName}`);
    value = value.replace(ref, next);
    match = ref.exec(value);
  }
  value = value.trim();
  if (!/^#[0-9a-fA-F]{6}$/.test(value)) {
    throw new Error(`Token ${name} no resuelve a hex: ${value}`);
  }
  return value;
}

function hexToRgb(hex: string): Rgb {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function luminance([r, g, b]: Rgb): number {
  const channel = (c: number): number => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRgb(a: Rgb, b: Rgb): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function applyBrightness(rgb: Rgb, factor: number): Rgb {
  return [
    Math.round(rgb[0] * factor),
    Math.round(rgb[1] * factor),
    Math.round(rgb[2] * factor),
  ];
}

function compositeOver(fg: Rgb, bg: Rgb, alpha: number): Rgb {
  return [
    Math.round(fg[0] * alpha + bg[0] * (1 - alpha)),
    Math.round(fg[1] * alpha + bg[1] * (1 - alpha)),
    Math.round(fg[2] * alpha + bg[2] * (1 - alpha)),
  ];
}

const TONES = [
  { tone: 'success', bgToken: '--btc-success', bgClass: 'bg-btc-success' },
  { tone: 'warning', bgToken: '--btc-warning', bgClass: 'bg-btc-warning' },
  { tone: 'danger', bgToken: '--btc-error', bgClass: 'bg-btc-error' },
  { tone: 'info', bgToken: '--btc-info', bgClass: 'bg-btc-info' },
] as const;

describe('contraste y roles accesibles (issues #73 y #74)', () => {
  test.each(Object.entries(themes))(
    'tema %s: --btc-text-on-strong sobre fondos strong ≥ 4.5:1',
    (_name, vars) => {
      const fg = resolveHex(vars, '--btc-text-on-strong');
      for (const { tone, bgToken } of TONES) {
        const bg = resolveHex(vars, bgToken);
        expect(
          contrastRgb(hexToRgb(bg), hexToRgb(fg)),
          `${tone}: ${bg} con texto ${fg}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    },
  );

  test('dark: hover/active (fondo al 90%/80% sobre --btc-bg-app) ≥ 4.5:1', () => {
    const vars = themes.dark;
    const fg = hexToRgb(resolveHex(vars, '--btc-text-on-strong'));
    const app = hexToRgb(resolveHex(vars, '--btc-bg-app'));
    for (const { tone, bgToken } of TONES) {
      const bg = hexToRgb(resolveHex(vars, bgToken));
      expect(
        contrastRgb(compositeOver(bg, app, 0.9), fg),
        `${tone} hover 90%`,
      ).toBeGreaterThanOrEqual(4.5);
    }
    const warning = hexToRgb(resolveHex(vars, '--btc-warning'));
    expect(
      contrastRgb(compositeOver(warning, app, 0.8), fg),
      'warning active 80%',
    ).toBeGreaterThanOrEqual(4.5);
  });

  test('los strong semánticos usan text-btc-text-on-strong (brand conserva on-brand)', () => {
    const suites = [buttonStyles, badgeStyles, linkButtonStyles] as const;
    for (const styles of suites) {
      for (const { tone, bgClass } of TONES) {
        expect(styles.tone[tone].strong).toContain(bgClass);
        expect(styles.tone[tone].strong).toContain('text-btc-text-on-strong');
      }
      expect(styles.tone.brand.strong).toContain('text-btc-text-on-brand');
    }
  });

  test('warning: hover/active con brightness ≥ 4.5:1 en claro y oscuro', () => {
    // El hover por opacidad (/90, /80) aclaraba warning sobre el lienzo claro
    // y bajaba a 4.24/3.56:1 (preexistente a #73). brightness oscurece en ambos
    // temas: el par se mantiene ≥4.5:1 sin cambiar el fondo.
    for (const vars of [themes['light (:root)'], themes.dark]) {
      const bg = hexToRgb(resolveHex(vars, '--btc-warning'));
      const fg = hexToRgb(resolveHex(vars, '--btc-text-on-strong'));
      expect(contrastRgb(applyBrightness(bg, 0.95), fg)).toBeGreaterThanOrEqual(
        4.5,
      );
      expect(contrastRgb(applyBrightness(bg, 0.9), fg)).toBeGreaterThanOrEqual(
        4.5,
      );
    }
    expect(buttonStyles.tone.warning.strong).toContain('hover:brightness-95');
    expect(buttonStyles.tone.warning.strong).toContain('active:brightness-90');
    expect(linkButtonStyles.tone.warning.strong).toContain(
      'hover:brightness-95',
    );
    expect(linkButtonStyles.tone.warning.strong).toContain(
      'active:brightness-90',
    );
  });

  test.each([themes['light (:root)'], themes['light explícito']])(
    'light: --btc-border-default contrasta ≥ 3:1 sobre surface y raised',
    (vars) => {
      const border = hexToRgb(resolveHex(vars, '--btc-border-default'));
      for (const surfaceToken of ['--btc-bg-surface', '--btc-bg-raised']) {
        const surface = hexToRgb(resolveHex(vars, surfaceToken));
        expect(
          contrastRgb(border, surface),
          `${surfaceToken} con border default`,
        ).toBeGreaterThanOrEqual(3);
      }
    },
  );

  test('@theme mapea --color-btc-text-on-strong en static e inline', () => {
    const mapping = '--color-btc-text-on-strong: var(--btc-text-on-strong)';
    expect(globalsCss.split(mapping).length - 1).toBeGreaterThanOrEqual(2);
  });
});
