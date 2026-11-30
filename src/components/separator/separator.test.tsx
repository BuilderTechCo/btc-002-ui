import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Separator from './separator';
import type { SeparatorProps } from './separator.types';

const strokes = ['solid', 'dashed', 'dotted'] as const;

describe('separator', () => {
  test('renderiza línea horizontal sólida por defecto', () => {
    render(<Separator decorative={false} />);
    const separator = screen.getByRole('separator');
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    expect(separator).toHaveClass('border-t');
    expect(separator).not.toHaveClass('border-dashed');
    expect(separator).not.toHaveClass('border-dotted');
  });

  describe.each(strokes)('stroke=%s', (stroke) => {
    test('aplica el estilo de línea', () => {
      const { unmount } = render(
        <Separator stroke={stroke} decorative={false} />,
      );
      const separator = screen.getByRole('separator');
      if (stroke === 'solid') {
        expect(separator).not.toHaveClass('border-dashed');
        expect(separator).not.toHaveClass('border-dotted');
      }
      if (stroke === 'dashed') expect(separator).toHaveClass('border-dashed');
      if (stroke === 'dotted') expect(separator).toHaveClass('border-dotted');
      unmount();
    });
  });

  describe.each(['sm', 'md'] as const)('size=%s', (size) => {
    test('aplica el grosor correcto', () => {
      const { unmount } = render(<Separator size={size} decorative={false} />);
      const separator = screen.getByRole('separator');
      if (size === 'sm') {
        expect(separator).toHaveClass('border-t');
        expect(separator).toHaveClass('border-btc-border-default');
      }
      if (size === 'md') {
        expect(separator).toHaveClass('border-t-2');
        expect(separator).toHaveClass('border-btc-border-strong');
      }
      unmount();
    });
  });

  test('size=md equivale al antiguo thick (borde fuerte de 2px)', () => {
    render(<Separator size='md' decorative={false} />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveClass('border-t-2');
    expect(separator).toHaveClass('border-btc-border-strong');
  });

  test('renderiza vertical con orientation=vertical', () => {
    render(<Separator orientation='vertical' decorative={false} />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveClass('border-l');
  });

  test('decorative aplica role=none', () => {
    render(<Separator decorative />);
    const hr = screen.getByRole('none');
    expect(hr).toHaveAttribute('role', 'none');
    expect(hr).not.toHaveAttribute('role', 'separator');
  });

  test('decorative=false aplica role=separator', () => {
    render(<Separator decorative={false} />);
    expect(screen.getByRole('separator')).toBeInTheDocument();
  });

  test('con label y decorative=false renderiza texto centrado', () => {
    render(<Separator label='Sección' decorative={false} />);
    expect(
      screen.getByRole('separator', { name: 'Sección' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Sección')).toBeInTheDocument();
    expect(screen.getByText('Sección')).toHaveClass('text-btc-text-secondary');
  });

  test('con label y decorative=true no renderiza el texto', () => {
    render(<Separator label='Sección' />);
    expect(screen.queryByText('Sección')).not.toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento hr', () => {
    const ref = vi.fn();
    render(<Separator ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLHRElement));
  });

  test('aplica className personalizado', () => {
    render(<Separator decorative={false} className='custom-class' />);
    expect(screen.getByRole('separator')).toHaveClass('custom-class');
  });

  test('acepta props nativas del hr', () => {
    const props: SeparatorProps = { id: 'mi-separador' };
    render(<Separator decorative={false} {...props} />);
    expect(screen.getByRole('separator')).toHaveAttribute('id', 'mi-separador');
  });
});
