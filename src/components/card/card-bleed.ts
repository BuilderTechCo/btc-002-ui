import type { CardPadding } from './card.types';

/**
 * Sangrado (bleed) de las secciones Header/Footer/Actions del Card.
 *
 * Cuando el Card ya aporta padding, Header/Footer lo cancelan con márgenes
 * negativos para que sus divisores lleguen a los bordes del contenedor.
 * La cancelación usa el mismo paso de la escala `--btc-space-*` que el
 * padding del Card: sm → `btc-3`, md → `btc-4`, lg → `btc-6`
 * (`-mx-btc-3` ≡ `calc(-1 * var(--btc-space-3))`, vía la utility `btc-*`).
 *
 * Se devuelven literales Tailwind completas por rama —nunca fragmentos
 * interpolados (`-mx-btc-${n}`)— para que el escáner de Tailwind v4 genere
 * las utilities al ver el código fuente.
 */
export function getCardBleed(padding: CardPadding): {
  header: string;
  footer: string;
} {
  switch (padding) {
    case 'none':
      return {
        header: 'px-btc-4 pt-btc-4 pb-btc-3',
        footer: 'px-btc-4 pt-btc-3 pb-btc-4',
      };
    case 'sm':
      return {
        header: '-mx-btc-3 -mt-btc-3 px-btc-3 pt-btc-3 pb-btc-2',
        footer: '-mx-btc-3 -mb-btc-3 px-btc-3 pt-btc-2 pb-btc-3',
      };
    case 'lg':
      return {
        header: '-mx-btc-6 -mt-btc-6 px-btc-6 pt-btc-6 pb-btc-4',
        footer: '-mx-btc-6 -mb-btc-6 px-btc-6 pt-btc-4 pb-btc-6',
      };
    case 'md':
    default:
      return {
        header: '-mx-btc-4 -mt-btc-4 px-btc-4 pt-btc-4 pb-btc-3',
        footer: '-mx-btc-4 -mb-btc-4 px-btc-4 pt-btc-3 pb-btc-4',
      };
  }
}
