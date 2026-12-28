import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ToQualify } from './to-qualify';

describe('toQualify', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<ToQualify loading items={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <ToQualify
        items={[{ company: 'Acme', score: 82, lastActivity: 'hace 1 d' }]}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<ToQualify items={[]} label='Vacío' />);
    expect(screen.getByText('Sin prospectos por calificar')).toBeTruthy();
  });
});
