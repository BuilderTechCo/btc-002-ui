import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Box from './box';
import type { BoxBackground, BoxPadding, BoxRadius } from './box.types';

describe('box', () => {
  test('renderiza un div por defecto sin clases visuales', () => {
    render(<Box>Contenido</Box>);
    const box = screen.getByText('Contenido');
    expect(box.tagName).toBe('DIV');
    expect(box).not.toHaveClass(
      'p-btc-4',
      'rounded-btc-md',
      'shadow-btc-2',
      'border',
    );
  });

  describe.each([1, 2, 3, 4, 6, 8, 12, 16] as BoxPadding[])(
    'padding=%s',
    (padding) => {
      test('aplica p-btc-{n}', () => {
        render(<Box padding={padding}>A</Box>);
        expect(screen.getByText('A')).toHaveClass(`p-btc-${padding}`);
      });
    },
  );

  test('padding 0 no añade clase', () => {
    render(<Box padding={0}>B</Box>);
    expect(screen.getByText('B')).toHaveAttribute('class', '');
  });

  test('paddingX y paddingY aplican px-btc-* y py-btc-*', () => {
    render(
      <Box paddingX={2} paddingY={3}>
        XY
      </Box>,
    );
    const box = screen.getByText('XY');
    expect(box).toHaveClass('px-btc-2', 'py-btc-3');
    expect(box).not.toHaveClass('p-btc-2');
  });

  describe.each(['xs', 'md', 'full'] as Exclude<BoxRadius, 'none'>[])(
    'radius=%s',
    (radius) => {
      test('aplica rounded-btc-{r}', () => {
        render(<Box radius={radius}>A</Box>);
        expect(screen.getByText('A')).toHaveClass(`rounded-btc-${radius}`);
      });
    },
  );

  test('radius none no añade clase', () => {
    render(<Box radius='none'>B</Box>);
    expect(screen.getByText('B')).toHaveAttribute('class', '');
  });

  test('raised aplica shadow-btc-2; false no añade sombra', () => {
    const { unmount } = render(<Box raised>A</Box>);
    expect(screen.getByText('A')).toHaveClass('shadow-btc-2');
    unmount();

    render(<Box>B</Box>);
    expect(screen.getByText('B')).not.toHaveClass('shadow-btc-2');
  });

  describe.each(['app', 'surface', 'raised'] as BoxBackground[])(
    'background=%s',
    (background) => {
      test('aplica el token de fondo', () => {
        render(<Box background={background}>Fondo</Box>);
        expect(screen.getByText('Fondo')).toHaveClass(`bg-btc-${background}`);
      });
    },
  );

  test('border usa el borderColor solicitado (default por defecto)', () => {
    const { unmount } = render(<Box border>A</Box>);
    expect(screen.getByText('A')).toHaveClass(
      'border',
      'border-btc-border-default',
    );
    unmount();

    render(
      <Box border borderColor='strong'>
        B
      </Box>,
    );
    expect(screen.getByText('B')).toHaveClass(
      'border',
      'border-btc-border-strong',
    );
  });

  test('renderiza la etiqueta semántica solicitada con as', () => {
    render(<Box as='section'>Sección</Box>);
    expect(screen.getByText('Sección').tagName).toBe('SECTION');
  });

  test('forwardRef: expone la ref al elemento renderizado', () => {
    const ref = vi.fn();
    render(<Box ref={ref}>Con ref</Box>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
