import { describe, expect, vi, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Steps from './steps';

const checkoutSteps = [
  { label: 'Carrito', description: 'Revisar productos' },
  { label: 'Envío', description: 'Dirección y método' },
  { label: 'Pago', description: 'Método de pago' },
  { label: 'Confirmación' },
];

const orientations = ['horizontal', 'vertical'] as const;

describe('steps', () => {
  test('renderiza nav con aria-label y listitem por paso', () => {
    render(<Steps steps={checkoutSteps} current={1} />);
    expect(
      screen.getByRole('navigation', { name: 'Pasos' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  test('marca el paso actual con aria-current step', () => {
    render(<Steps steps={checkoutSteps} current={2} />);
    const items = screen.getAllByRole('listitem');
    expect(items[2]).toHaveAttribute('aria-current', 'step');
    expect(items[1]).not.toHaveAttribute('aria-current');
    expect(items[3]).not.toHaveAttribute('aria-current');
  });

  test('usa el primer paso como actual por defecto', () => {
    render(<Steps steps={checkoutSteps} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveAttribute('aria-current', 'step');
  });

  test('el indicador del paso actual usa el anillo de foco', () => {
    render(<Steps steps={checkoutSteps} current={2} />);
    const indicador = screen.getByText('3');
    expect(indicador).toHaveClass(
      'bg-btc-action-primary',
      'ring-2',
      'ring-btc-border-focus',
    );
  });

  test('el indicador del paso completado usa el fondo de marca y el check', () => {
    render(<Steps steps={checkoutSteps} current={2} />);
    const items = screen.getAllByRole('listitem');
    // El indicador completado solo contiene el icono (sin texto): el acceso
    // al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const indicador = items[0]?.querySelector("span[aria-hidden='true']");
    expect(indicador).not.toBeNull();
    expect(indicador).toHaveClass('bg-btc-brand');
  });

  test('el indicador pendiente usa el borde por defecto', () => {
    render(<Steps steps={checkoutSteps} current={1} />);
    expect(screen.getByText('3')).toHaveClass(
      'border',
      'border-btc-border-default',
    );
  });

  test('renderiza etiquetas y descripciones', () => {
    render(<Steps steps={checkoutSteps} current={1} />);
    expect(screen.getByText('Envío')).toBeInTheDocument();
    expect(screen.getByText('Dirección y método')).toBeInTheDocument();
    expect(screen.queryByText('Confirmación…')).not.toBeInTheDocument();
  });

  test('clickable convierte los pasos completados en botones navegables', () => {
    const onStepClick = vi.fn();
    render(
      <Steps
        steps={checkoutSteps}
        current={2}
        clickable
        onStepClick={onStepClick}
      />,
    );
    const boton = screen.getByRole('button', {
      name: 'Ir al paso 1: Carrito',
    });
    fireEvent.click(boton);
    expect(onStepClick).toHaveBeenCalledWith(0);
    // El paso actual y los pendientes no son botones
    expect(
      screen.queryByRole('button', { name: 'Ir al paso 3: Pago' }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  test('sin clickable no renderiza botones', () => {
    render(<Steps steps={checkoutSteps} current={2} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Carrito')).toBeInTheDocument();
  });

  describe.each(orientations)('orientation=%s', (orientation) => {
    test('aplica las clases de la orientación', () => {
      const { unmount } = render(
        <Steps steps={checkoutSteps} current={1} orientation={orientation} />,
      );
      const list = screen.getByRole('list');
      if (orientation === 'horizontal') {
        expect(list).toHaveClass('flex-row', 'items-start');
        expect(list).not.toHaveClass('flex-col');
      } else {
        expect(list).toHaveClass('flex-col', 'items-stretch');
      }
      unmount();
    });
  });

  test('aplica className personalizado en el nav', () => {
    render(
      <Steps
        steps={checkoutSteps}
        className='custom-class'
        aria-label='Clase'
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Clase' })).toHaveClass(
      'custom-class',
    );
  });

  test('forwardRef: expone la ref al elemento nav', () => {
    const ref = vi.fn();
    render(<Steps ref={ref} steps={checkoutSteps} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
