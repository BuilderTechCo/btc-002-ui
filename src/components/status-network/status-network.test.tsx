import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusNetwork from './status-network';

const statuses = ['operational', 'degraded', 'outage', 'maintenance'] as const;
const statusDots = {
  operational: 'bg-btc-success',
  degraded: 'bg-btc-warning',
  outage: 'bg-btc-error',
  maintenance: 'bg-btc-info',
} as const;
const defaultTitles = {
  operational: 'Operacional',
  degraded: 'Rendimiento degradado',
  outage: 'Interrupción',
  maintenance: 'Mantenimiento',
} as const;

describe('statusNetwork', () => {
  test('renderiza con role status', () => {
    render(<StatusNetwork />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  describe.each(statuses)('status=%s', (status) => {
    test('usa el título por defecto del estado', () => {
      render(<StatusNetwork status={status} />);
      expect(screen.getByText(defaultTitles[status])).toBeInTheDocument();
    });

    test('el color del punto coincide con el estado', () => {
      const { container } = render(<StatusNetwork status={status} />);
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      expect(container.querySelector(`.${statusDots[status]}`)).not.toBeNull();
    });
  });

  test('el título personalizado sobreescribe el por defecto', () => {
    render(<StatusNetwork status='outage' title='API caída' />);
    expect(screen.getByText('API caída')).toBeInTheDocument();
    expect(screen.queryByText('Interrupción')).not.toBeInTheDocument();
  });

  test('el punto es decorativo (aria-hidden)', () => {
    const { container } = render(<StatusNetwork />);
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });

  test('renderiza el mensaje opcional', () => {
    render(
      <StatusNetwork
        status='degraded'
        message='Latencia elevada en la región eu-oeste'
      />,
    );
    expect(
      screen.getByText('Latencia elevada en la región eu-oeste'),
    ).toBeInTheDocument();
  });

  test('omite el elemento de mensaje cuando no se aporta', () => {
    const { container } = render(<StatusNetwork />);
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelectorAll('.text-btc-text-secondary')).toHaveLength(
      0,
    );
  });

  describe.each(['sm', 'md'] as const)('size=%s', (size) => {
    test('aplica la tipografía del título', () => {
      render(<StatusNetwork size={size} />);
      const title = screen.getByText(defaultTitles.operational);
      if (size === 'sm') expect(title).toHaveClass('text-btc-caption');
      if (size === 'md') expect(title).toHaveClass('text-btc-control');
    });
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(<StatusNetwork ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('propaga className a la raíz', () => {
    render(<StatusNetwork className='custom-class' />);
    expect(screen.getByRole('status')).toHaveClass('custom-class');
  });
});
