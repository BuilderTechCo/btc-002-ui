import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Container from './container';
import type { ContainerMaxWidth, ContainerPadding } from './container.types';

describe('container', () => {
  test('renderiza con los valores por defecto (maxWidth lg, centrado, padding 4)', () => {
    render(<Container>Contenido</Container>);
    const container = screen.getByText('Contenido');
    expect(container.tagName).toBe('DIV');
    expect(container).toHaveClass('max-w-lg', 'mx-auto', 'px-btc-4');
  });

  describe.each(['sm', 'md', 'xl', 'full'] as ContainerMaxWidth[])(
    'maxWidth=%s',
    (maxWidth) => {
      test('aplica la clase de ancho máximo', () => {
        render(<Container maxWidth={maxWidth}>{maxWidth}</Container>);
        expect(screen.getByText(maxWidth)).toHaveClass(`max-w-${maxWidth}`);
      });
    },
  );

  test('centered false elimina mx-auto', () => {
    render(<Container centered={false}>Sin centrar</Container>);
    const container = screen.getByText('Sin centrar');
    expect(container).not.toHaveClass('mx-auto');
    expect(container).toHaveClass('max-w-lg');
  });

  test('padding 0 no añade padding horizontal', () => {
    render(<Container padding={0}>Sin padding</Container>);
    expect(screen.getByText('Sin padding')).toHaveAttribute(
      'class',
      'max-w-lg mx-auto',
    );
  });

  describe.each([2, 6, 8] as ContainerPadding[])('padding=%s', (padding) => {
    test('aplica px-btc-{n}', () => {
      render(<Container padding={padding}>{padding}</Container>);
      expect(screen.getByText(String(padding))).toHaveClass(
        `px-btc-${padding}`,
      );
    });
  });

  test('aplica className personalizado', () => {
    render(<Container className='custom-class'>Con clase</Container>);
    expect(screen.getByText('Con clase')).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento div', () => {
    const ref = vi.fn();
    render(<Container ref={ref}>Con ref</Container>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
