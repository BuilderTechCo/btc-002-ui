import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Paragraph from './paragraph';
import type { ParagraphSize } from './paragraph.types';

describe('paragraph', () => {
  test('renderiza un elemento p con el contenido', () => {
    render(<Paragraph>Texto de ejemplo</Paragraph>);
    const paragraph = screen.getByText('Texto de ejemplo');
    expect(paragraph.tagName).toBe('P');
    expect(paragraph).toBeInTheDocument();
  });

  test('aplica tamaño y color por defecto (body, texto principal)', () => {
    render(<Paragraph>Por defecto</Paragraph>);
    const paragraph = screen.getByText('Por defecto');
    expect(paragraph).toHaveClass('text-btc-body', 'text-btc-text-primary');
  });

  test('muted renderiza el color de texto secundario', () => {
    render(<Paragraph muted>Texto secundario</Paragraph>);
    const paragraph = screen.getByText('Texto secundario');
    expect(paragraph).toHaveClass('text-btc-text-secondary');
    expect(paragraph).not.toHaveClass('text-btc-text-primary');
  });

  describe.each(['body-l', 'body', 'control', 'caption'] as ParagraphSize[])(
    'size=%s',
    (size) => {
      test('aplica la clase tipográfica del token', () => {
        render(<Paragraph size={size}>{size}</Paragraph>);
        expect(screen.getByText(size)).toHaveClass(`text-btc-${size}`);
      });
    },
  );

  describe.each(['center', 'end'] as const)('align=%s', (align) => {
    test('aplica la clase de alineación', () => {
      render(<Paragraph align={align}>Alineado</Paragraph>);
      expect(screen.getByText('Alineado')).toHaveClass(
        align === 'center' ? 'text-center' : 'text-right',
      );
    });
  });

  test('align start no añade clase', () => {
    render(<Paragraph align='start'>Inicio</Paragraph>);
    expect(screen.getByText('Inicio')).not.toHaveClass('text-center');
  });

  test('aplica className personalizado', () => {
    render(<Paragraph className='custom-class'>Con clase</Paragraph>);
    expect(screen.getByText('Con clase')).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento p', () => {
    const ref = vi.fn();
    render(<Paragraph ref={ref}>Con ref</Paragraph>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLParagraphElement));
  });
});
