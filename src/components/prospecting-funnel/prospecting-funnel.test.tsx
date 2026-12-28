import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ProspectingFunnel } from './prospecting-funnel';

describe('prospectingFunnel', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<ProspectingFunnel loading stages={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <ProspectingFunnel
        stages={[
          { id: 'descubrir', label: 'Descubrir', count: 10, rate: '100%' },
        ]}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<ProspectingFunnel stages={[]} label='Vacío' />);
    expect(screen.getByText('Sin etapas')).toBeTruthy();
  });
});
