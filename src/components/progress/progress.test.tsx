import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Progress from './progress';

const tones = ['brand', 'success', 'warning', 'danger', 'info'] as const;
const toneFills = {
  brand: 'bg-btc-action-primary',
  success: 'bg-btc-success',
  warning: 'bg-btc-warning',
  danger: 'bg-btc-error',
  info: 'bg-btc-info',
} as const;
const sizes = ['sm', 'md', 'lg'] as const;
const sizeHeights = { sm: 'h-1', md: 'h-2', lg: 'h-3' } as const;

describe('progress', () => {
  test('renderiza con role progressbar y valores aria por defecto', () => {
    render(<Progress label='Carga' value={0} />);
    const bar = screen.getByRole('progressbar', { name: 'Carga' });
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', '0');
  });

  test('la barra indeterminada tiene aria-busy y sin aria-valuenow', () => {
    render(<Progress label='Carga' />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).toHaveAttribute('aria-busy', 'true');
    // El relleno indeterminado usa animate-pulse
    // eslint-disable-next-line testing-library/no-node-access
    expect(bar.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  test('renderiza aria-valuenow para un valor determinado', () => {
    render(<Progress label='Progreso' value={45} />);
    const bar = screen.getByRole('progressbar', { name: 'Progreso' });
    expect(bar).toHaveAttribute('aria-valuenow', '45');
    expect(bar).not.toHaveAttribute('aria-busy');
  });

  test('acota el valor entre 0 y max', () => {
    render(<Progress label='Fuera de rango' value={150} max={100} />);
    const bar = screen.getByRole('progressbar', { name: 'Fuera de rango' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
  });

  test('soporta un max personalizado', () => {
    render(<Progress label='Pasos' value={3} max={4} />);
    const bar = screen.getByRole('progressbar', { name: 'Pasos' });
    expect(bar).toHaveAttribute('aria-valuemax', '4');
    expect(bar).toHaveAttribute('aria-valuenow', '3');
  });

  test('showValue renderiza el porcentaje cuando es determinada', () => {
    render(<Progress label='Con valor' value={50} showValue />);
    expect(screen.getByText('50%')).toBeInTheDocument();
    expect(screen.getByText('50%')).toHaveClass('text-btc-caption');
  });

  test('showValue no renderiza texto cuando es indeterminada', () => {
    render(<Progress label='Indeterminada' showValue />);
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  describe.each(tones)('tone=%s', (tone) => {
    test('aplica la clase de color del relleno', () => {
      const { container } = render(<Progress value={50} tone={tone} />);
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      expect(container.querySelector(`.${toneFills[tone]}`)).not.toBeNull();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del track', () => {
      const { container } = render(<Progress value={50} size={size} />);
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      expect(container.querySelector(`.${sizeHeights[size]}`)).not.toBeNull();
    });
  });

  test('aplica size y tone a la vez', () => {
    const { container } = render(
      <Progress value={50} size='lg' tone='success' />,
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector('.h-3')).not.toBeNull();
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector('.bg-btc-success')).not.toBeNull();
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(<Progress label='Ref' value={10} ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('propaga className al wrapper', () => {
    render(<Progress value={10} className='custom-class' />);
    expect(screen.getByRole('progressbar')).toHaveClass('custom-class');
  });
});
