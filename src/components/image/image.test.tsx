import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Image from './image';
import type { ImageRatio, ImageRadius } from './image.types';

const ALT = 'Fachada de la obra';
const SRC = 'https://picsum.photos/seed/obra/600/400';

describe('image', () => {
  test('renderiza un img con el alt obligatorio', () => {
    render(<Image src={SRC} alt={ALT} />);
    const img = screen.getByRole('img', { name: ALT });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', SRC);
  });

  test('ratio auto renderiza el img directamente con max-w-full', () => {
    const { container } = render(<Image src={SRC} alt={ALT} />);
    const img = screen.getByRole('img', { name: ALT });
    expect(img).toHaveClass('max-w-full', 'object-cover');
    // ratio auto sin caption: la <img> es el hijo directo del contenedor
    expect(container.firstElementChild?.tagName).toBe('IMG');
  });

  test('ratio renderiza un contenedor con aspect y overflow-hidden', () => {
    render(<Image src={SRC} alt={ALT} ratio='16/9' />);
    const img = screen.getByRole('img', { name: ALT });
    expect(img).toHaveClass('h-full', 'w-full', 'object-cover');
    // eslint-disable-next-line testing-library/no-node-access
    expect(img.parentElement).toHaveClass('aspect-video', 'overflow-hidden');
  });

  describe.each([
    ['1/1', 'aspect-square'],
    ['4/3', 'aspect-4/3'],
    ['16/9', 'aspect-video'],
    ['21/9', 'aspect-21/9'],
  ] as [Exclude<ImageRatio, 'auto'>, string][])(
    'ratio=%s',
    (ratio, expected) => {
      test('aplica la clase de proporción', () => {
        render(<Image src={SRC} alt={ALT} ratio={ratio} />);
        // eslint-disable-next-line testing-library/no-node-access
        const wrapper = screen.getByRole('img', { name: ALT }).parentElement;
        expect(wrapper).toHaveClass(expected);
      });
    },
  );

  test('fit aplica las clases de object-fit', () => {
    render(<Image src={SRC} alt={ALT} fit='contain' />);
    expect(screen.getByRole('img', { name: ALT })).toHaveClass(
      'object-contain',
    );
  });

  describe.each(['md', 'full'] as ImageRadius[])('radius=%s', (radius) => {
    test('aplica rounded-btc-{r} al img', () => {
      render(<Image src={SRC} alt={ALT} radius={radius} />);
      expect(screen.getByRole('img', { name: ALT })).toHaveClass(
        `rounded-btc-${radius}`,
      );
    });
  });

  test('radius md por defecto', () => {
    render(<Image src={SRC} alt={ALT} />);
    expect(screen.getByRole('img', { name: ALT })).toHaveClass(
      'rounded-btc-md',
    );
  });

  test('caption envuelve en figure con figcaption', () => {
    render(<Image src={SRC} alt={ALT} caption='Fotografía de la obra' />);
    const img = screen.getByRole('img', { name: ALT });
    // eslint-disable-next-line testing-library/no-node-access
    expect(img.closest('figure')).toBeInTheDocument();
    expect(screen.getByText('Fotografía de la obra').tagName).toBe(
      'FIGCAPTION',
    );
  });

  test('forwardRef: expone la ref al elemento img', () => {
    const ref = vi.fn();
    render(<Image ref={ref} src={SRC} alt={ALT} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLImageElement));
  });
});
