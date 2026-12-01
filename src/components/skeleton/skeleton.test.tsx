import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Skeleton from './skeleton';
import type { SkeletonKind } from './skeleton.types';

const kinds = ['text', 'circle', 'rect', 'card', 'table-row'] as const;

describe('skeleton', () => {
  test('renderiza con props por defecto (kind text animado)', () => {
    render(<Skeleton aria-label='skeleton' />);
    const skeleton = screen.getByLabelText('skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveClass('animate-skeleton');
    expect(skeleton).toHaveClass('h-4');
    expect(skeleton).toHaveClass('rounded-btc-sm');
  });

  describe.each(kinds)('kind=%s', (kind) => {
    test('aplica las clases del tipo estructural', () => {
      const expected: Record<SkeletonKind, string> = {
        text: 'rounded-btc-sm',
        circle: 'rounded-btc-full',
        rect: 'rounded-btc-md',
        card: 'rounded-btc-lg',
        'table-row': 'rounded-btc-sm',
      };
      const { unmount } = render(
        <Skeleton kind={kind} aria-label='skeleton' />,
      );
      const skeleton = screen.getByLabelText('skeleton');
      expect(skeleton).toHaveClass(expected[kind]);
      expect(skeleton).toHaveClass('bg-btc-border-strong');
      unmount();
    });
  });

  test('circle usa ancho por defecto de 40px', () => {
    render(<Skeleton kind='circle' aria-label='skeleton' />);
    expect(screen.getByLabelText('skeleton')).toHaveStyle({ width: '40px' });
  });

  test('renderiza múltiples líneas para kind text', () => {
    render(<Skeleton kind='text' lines={3} aria-label='skeleton-line' />);
    // El wrapper recibe el aria-label; las 3 líneas son hijos internos
    const wrapper = screen.getByLabelText('skeleton-line');
    expect(wrapper).toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-node-access -- verificar número de líneas generadas; los placeholders no tienen rol semántico
    const lines = Array.from(wrapper.children);
    expect(lines).toHaveLength(3);
    expect(lines.at(-1)).toHaveClass('w-3/4');
  });

  test('aplica el ancho y alto personalizados', () => {
    render(<Skeleton width='200px' height='100px' aria-label='skeleton' />);
    const skeleton = screen.getByLabelText('skeleton');
    expect(skeleton).toHaveStyle({ width: '200px', height: '100px' });
  });

  test('acepta width y height numéricos en px', () => {
    render(
      <Skeleton kind='rect' width={120} height={48} aria-label='skeleton' />,
    );
    expect(screen.getByLabelText('skeleton')).toHaveStyle({
      width: '120px',
      height: '48px',
    });
  });

  test('aplica la clase adicional al placeholder', () => {
    render(<Skeleton className='custom-class' aria-label='skeleton' />);
    expect(screen.getByLabelText('skeleton')).toHaveClass('custom-class');
  });

  test('animated=false desactiva la animación', () => {
    render(<Skeleton animated={false} aria-label='skeleton' />);
    expect(screen.getByLabelText('skeleton')).not.toHaveClass(
      'animate-skeleton',
    );
  });

  test('acepta props nativas del contenedor', () => {
    render(<Skeleton id='my-skeleton' aria-label='skeleton' />);
    expect(screen.getByLabelText('skeleton')).toHaveAttribute(
      'id',
      'my-skeleton',
    );
  });

  test('forwardRef: expone la ref al elemento contenedor', () => {
    const ref = vi.fn();
    render(<Skeleton ref={ref} aria-label='skeleton' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
