import { describe, expect, test } from 'vitest';
import { getCardBleed } from './card-bleed';
import type { CardPadding } from './card.types';

describe('getCardBleed', () => {
  test.each([
    ['none', 'px-btc-4 pt-btc-4 pb-btc-3', 'px-btc-4 pt-btc-3 pb-btc-4'],
    [
      'sm',
      '-mx-btc-3 -mt-btc-3 px-btc-3 pt-btc-3 pb-btc-2',
      '-mx-btc-3 -mb-btc-3 px-btc-3 pt-btc-2 pb-btc-3',
    ],
    [
      'md',
      '-mx-btc-4 -mt-btc-4 px-btc-4 pt-btc-4 pb-btc-3',
      '-mx-btc-4 -mb-btc-4 px-btc-4 pt-btc-3 pb-btc-4',
    ],
    [
      'lg',
      '-mx-btc-6 -mt-btc-6 px-btc-6 pt-btc-6 pb-btc-4',
      '-mx-btc-6 -mb-btc-6 px-btc-6 pt-btc-4 pb-btc-6',
    ],
  ] as const)('padding=%s → bleed esperado', (padding, header, footer) => {
    expect(getCardBleed(padding satisfies CardPadding)).toEqual({
      header,
      footer,
    });
  });

  test('none no usa márgenes negativos (el Card no aporta padding)', () => {
    const bleed = getCardBleed('none');
    expect(bleed.header).not.toContain('-mx-');
    expect(bleed.footer).not.toContain('-mx-');
  });

  test('el sangrado horizontal cancela el paso del padding del Card', () => {
    // Card: sm→p-btc-3, md→p-btc-4, lg→p-btc-6 (card.styles.padding)
    expect(getCardBleed('sm').header).toContain('-mx-btc-3');
    expect(getCardBleed('md').header).toContain('-mx-btc-4');
    expect(getCardBleed('lg').header).toContain('-mx-btc-6');
    expect(getCardBleed('sm').footer).toContain('-mb-btc-3');
    expect(getCardBleed('md').footer).toContain('-mb-btc-4');
    expect(getCardBleed('lg').footer).toContain('-mb-btc-6');
  });
});
