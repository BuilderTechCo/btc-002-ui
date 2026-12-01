import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Heading from './heading';
import type { HeadingLevel } from './heading.types';

describe('heading', () => {
  test('renderiza un h2 por defecto', () => {
    render(<Heading>Título de sección</Heading>);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Título de sección');
    expect(heading.tagName).toBe('H2');
  });

  describe.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('level=%s', (level) => {
    test('renderiza el elemento h correspondiente', () => {
      render(<Heading level={level}>Nivel {level}</Heading>);
      expect(screen.getByRole('heading', { level })).toHaveTextContent(
        `Nivel ${level}`,
      );
    });
  });

  test('aplica el tamaño por defecto según el nivel (4, 5 y 6 usan h4)', () => {
    const { unmount } = render(<Heading level={1}>A</Heading>);
    expect(screen.getByRole('heading')).toHaveClass('text-btc-h1');
    unmount();

    render(<Heading level={5}>B</Heading>);
    expect(screen.getByRole('heading')).toHaveClass('text-btc-h4');
  });

  test('size tiene prioridad sobre el tamaño por defecto del nivel', () => {
    render(
      <Heading level={2} size='display'>
        Hero
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveClass('text-btc-display');
    expect(heading).not.toHaveClass('text-btc-h2');
  });

  describe.each(['medium', 'semibold', 'bold'] as const)(
    'weight=%s',
    (weight) => {
      test(`aplica font-${weight}`, () => {
        render(
          <Heading level={3} weight={weight}>
            Peso {weight}
          </Heading>,
        );
        expect(screen.getByRole('heading')).toHaveClass(`font-${weight}`);
      });
    },
  );

  test('weight regular no añade clase de fuente', () => {
    render(<Heading>Regular</Heading>);
    const heading = screen.getByRole('heading');
    expect(heading).not.toHaveClass('font-medium');
    expect(heading).not.toHaveClass('font-semibold');
    expect(heading).not.toHaveClass('font-bold');
  });

  describe.each(['center', 'end'] as const)('align=%s', (align) => {
    test('aplica la clase de alineación', () => {
      render(
        <Heading level={3} align={align}>
          Alineado
        </Heading>,
      );
      expect(screen.getByRole('heading')).toHaveClass(
        align === 'center' ? 'text-center' : 'text-right',
      );
    });
  });

  test('align start no añade clase', () => {
    render(<Heading align='start'>Inicio</Heading>);
    expect(screen.getByRole('heading')).not.toHaveClass('text-center');
  });

  test('truncate aplica truncado a una línea', () => {
    render(
      <Heading truncate className='w-40'>
        Título muy largo que debería truncarse
      </Heading>,
    );
    expect(screen.getByRole('heading')).toHaveClass('truncate');
  });

  test('forwardRef: expone la ref al elemento heading', () => {
    const ref = vi.fn();
    render(<Heading ref={ref}>Con ref</Heading>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLHeadingElement));
  });
});
