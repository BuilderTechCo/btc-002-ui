import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Text from './text';
import type { TextSize, TextTag } from './text.types';

describe('text', () => {
  test('renderiza un span por defecto con tamaño body y color principal', () => {
    render(<Text>Texto inline</Text>);
    const text = screen.getByText('Texto inline');
    expect(text.tagName).toBe('SPAN');
    expect(text).toHaveClass('text-btc-body', 'text-btc-text-primary');
  });

  test('as code renderiza code con fuente mono', () => {
    render(<Text as='code'>npm install</Text>);
    const text = screen.getByText('npm install');
    expect(text.tagName).toBe('CODE');
    expect(text).toHaveClass('font-btc-mono');
  });

  describe.each(['strong', 'em', 'small', 'label'] as TextTag[])(
    'as=%s',
    (tag) => {
      test(`renderiza el elemento ${tag}`, () => {
        render(<Text as={tag}>Contenido</Text>);
        expect(screen.getByText('Contenido').tagName).toBe(tag.toUpperCase());
      });
    },
  );

  describe.each(['caption', 'control', 'body', 'body-l', 'mono'] as TextSize[])(
    'size=%s',
    (size) => {
      test('aplica la clase tipográfica del token', () => {
        render(<Text size={size}>{size}</Text>);
        expect(screen.getByText(size)).toHaveClass(`text-btc-${size}`);
      });
    },
  );

  describe.each(['medium', 'semibold', 'bold'] as const)(
    'weight=%s',
    (weight) => {
      test(`aplica font-${weight}`, () => {
        render(<Text weight={weight}>Peso {weight}</Text>);
        expect(screen.getByText(`Peso ${weight}`)).toHaveClass(
          `font-${weight}`,
        );
      });
    },
  );

  test('muted renderiza el color de texto secundario', () => {
    render(<Text muted>Secundario</Text>);
    expect(screen.getByText('Secundario')).toHaveClass(
      'text-btc-text-secondary',
    );
  });

  test('truncate aplica truncado a una línea', () => {
    render(
      <Text truncate className='w-32'>
        Texto largo que se trunca
      </Text>,
    );
    expect(screen.getByText('Texto largo que se trunca')).toHaveClass(
      'truncate',
    );
  });

  test('forwardRef: expone la ref al elemento renderizado', () => {
    const ref = vi.fn();
    render(<Text ref={ref}>Con ref</Text>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
