import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Kpi from './kpi';
import type { KpiSize, KpiGoodWhen } from './kpi.types';

describe('kpi', () => {
  test('renderiza un group con la etiqueta como nombre accesible', () => {
    render(<Kpi label='Ingresos' value='1.200,00 €' />);
    const kpi = screen.getByRole('group', { name: 'Ingresos' });
    expect(kpi).toBeInTheDocument();
    expect(kpi).toHaveClass(
      'bg-btc-surface',
      'border-btc-border-default',
      'rounded-btc-md',
      'p-btc-4',
    );
  });

  test('renderiza el contenido de label y value', () => {
    render(<Kpi label='Ingresos' value='1.200,00 €' />);
    expect(screen.getByText('Ingresos')).toBeInTheDocument();
    expect(screen.getByText('1.200,00 €')).toBeInTheDocument();
  });

  describe.each([
    ['sm', 'text-btc-h3'],
    ['md', 'text-btc-h2'],
    ['lg', 'text-btc-h1'],
  ] as [KpiSize, string][])('size=%s', (size, expectedClass) => {
    test('aplica la tipografía del valor', () => {
      render(<Kpi label='A' value='1' size={size} />);
      expect(screen.getByText('1')).toHaveClass(expectedClass, 'font-semibold');
    });
  });

  describe.each([
    // [change, goodWhen, tono derivado del delta]
    ['+12%', 'up', 'text-btc-success'],
    ['-8%', 'up', 'text-btc-error'],
    ['0%', 'up', 'text-btc-text-secondary'],
    ['+12%', 'down', 'text-btc-error'],
    ['-8%', 'down', 'text-btc-success'],
    ['+4%', 'down', 'text-btc-error'],
  ] as [string, KpiGoodWhen, string][])(
    'change=%s goodWhen=%s',
    (change, goodWhen, expectedTone) => {
      test('deriva el tono del delta según change y goodWhen', () => {
        render(
          <Kpi
            label='Ventas'
            value='320'
            change={change}
            goodWhen={goodWhen}
          />,
        );
        const delta = screen.getByText(change);
        // El color vive en el <p> contenedor del texto e icono; el acceso al
        // padre es deliberado porque el delta no tiene rol accesible propio
        // eslint-disable-next-line testing-library/no-node-access
        expect(delta.parentElement).toHaveClass(
          'text-btc-caption',
          expectedTone,
        );
      });
    },
  );

  test('change sin cambios (0%) no lleva icono de flecha direccional y es neutro', () => {
    render(<Kpi label='Ventas' value='300' change='0%' />);
    const delta = screen.getByText('0%');
    // eslint-disable-next-line testing-library/no-node-access
    expect(delta.parentElement).toHaveClass('text-btc-text-secondary');
  });

  test('change vacío o ausente no renderiza el delta ni el icono', () => {
    const { unmount } = render(<Kpi label='Visitas' value='1.004' />);
    const kpi = screen.getByRole('group', { name: 'Visitas' });
    // El icono svg es decorativo sin rol; el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    expect(kpi.querySelector('svg')).toBeNull();
    unmount();

    render(<Kpi label='Visitas' value='1.004' change='' />);
    const kpiEmpty = screen.getByRole('group', { name: 'Visitas' });
    // eslint-disable-next-line testing-library/no-node-access
    expect(kpiEmpty.querySelector('svg')).toBeNull();
  });

  test('el delta renderiza un icono decorativo aria-hidden', () => {
    render(<Kpi label='Ventas' value='320' change='+12%' />);
    const kpi = screen.getByRole('group', { name: 'Ventas' });
    // El icono svg es decorativo sin rol; el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const svg = kpi.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  test('renderiza el hint', () => {
    render(
      <Kpi
        label='Obras activas'
        value='14'
        hint='Actualizado hace 5 minutos'
      />,
    );
    expect(screen.getByText('Actualizado hace 5 minutos')).toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(<Kpi ref={ref} label='Obras activas' value='14' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
