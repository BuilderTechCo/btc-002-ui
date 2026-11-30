import { describe, expect, vi, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Pagination from './pagination';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('pagination', () => {
  test('renderiza nav con aria-label Paginación', () => {
    render(<Pagination page={1} total={5} />);
    expect(
      screen.getByRole('navigation', { name: 'Paginación' }),
    ).toBeInTheDocument();
  });

  test('marca la página actual con aria-current page', () => {
    render(<Pagination page={3} total={5} />);
    const actual = screen.getByRole('button', { name: '3' });
    expect(actual).toHaveAttribute('aria-current', 'page');
    expect(actual).toHaveClass('bg-btc-action-primary');
    expect(screen.getByRole('button', { name: '2' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  test('el click en un número llama onChange con esa página', () => {
    const onChange = vi.fn();
    render(<Pagination page={2} total={5} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: '4' }));
    expect(onChange).toHaveBeenCalledWith(4);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('los botones previo y siguiente llaman con la página adyacente', () => {
    const onChange = vi.fn();
    render(<Pagination page={3} total={5} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
    fireEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onChange).toHaveBeenNthCalledWith(1, 2);
    expect(onChange).toHaveBeenNthCalledWith(2, 4);
  });

  test('deshabilita primero y anterior en la primera página', () => {
    render(<Pagination page={1} total={5} />);
    expect(
      screen.getByRole('button', { name: 'Ir a la primera página' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Página anterior' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Página siguiente' }),
    ).toBeEnabled();
    expect(
      screen.getByRole('button', { name: 'Ir a la última página' }),
    ).toBeEnabled();
  });

  test('deshabilita siguiente y última en la última página', () => {
    render(<Pagination page={5} total={5} />);
    expect(
      screen.getByRole('button', { name: 'Página siguiente' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Ir a la última página' }),
    ).toBeDisabled();
  });

  test('muestra elipsis cuando hay más páginas que ranuras', () => {
    render(<Pagination page={5} total={10} />);
    // Con siblingCount 1: 1 … 4 5 6 … 10
    expect(screen.getAllByText('…')).toHaveLength(2);
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '4' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '6' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '10' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '2' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '9' })).not.toBeInTheDocument();
  });

  test('muestra todas las páginas cuando caben en las ranuras', () => {
    render(<Pagination page={3} total={7} />);
    expect(screen.queryByText('…')).not.toBeInTheDocument();
    for (const pagina of ['1', '2', '3', '4', '5', '6', '7']) {
      expect(screen.getByRole('button', { name: pagina })).toBeInTheDocument();
    }
  });

  test('no renderiza nada con total menor que 1', () => {
    render(<Pagination page={1} total={0} />);
    expect(
      screen.queryByRole('navigation', { name: 'Paginación' }),
    ).not.toBeInTheDocument();
  });

  test('showFirstLast false oculta los botones extremos', () => {
    render(<Pagination page={2} total={5} showFirstLast={false} />);
    expect(
      screen.queryByRole('button', { name: 'Ir a la primera página' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Ir a la última página' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Página anterior' }),
    ).toBeInTheDocument();
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      const { unmount } = render(<Pagination page={2} total={5} size={size} />);
      expect(screen.getByRole('button', { name: '2' })).toHaveClass(
        `h-btc-btn-${size}`,
      );
      unmount();
    });
  });

  test('siblingCount amplía las páginas vecinas visibles', () => {
    render(<Pagination page={5} total={15} siblingCount={2} />);
    // Con siblingCount 2: 1 … 3 4 5 6 7 … 15
    expect(screen.getByRole('button', { name: '3' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '7' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '2' })).not.toBeInTheDocument();
  });

  test('aplica className personalizado en el nav', () => {
    render(<Pagination page={1} total={5} className='custom-class' />);
    expect(screen.getByRole('navigation', { name: 'Paginación' })).toHaveClass(
      'custom-class',
    );
  });

  test('forwardRef: expone la ref al elemento nav', () => {
    const ref = vi.fn();
    render(<Pagination ref={ref} page={1} total={5} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
