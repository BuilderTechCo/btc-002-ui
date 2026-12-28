import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { TopProspects } from './top-prospects';

describe('topProspects', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<TopProspects loading items={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <TopProspects
        items={[{ company: 'Acme', score: 82, lastActivity: 'hace 1 d' }]}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<TopProspects items={[]} label='Vacío' />);
    expect(screen.getByText('Sin prospectos')).toBeTruthy();
  });
});
