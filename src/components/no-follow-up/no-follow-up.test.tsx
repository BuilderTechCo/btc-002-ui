import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { NoFollowUp } from './no-follow-up';

describe('noFollowUp', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<NoFollowUp loading items={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <NoFollowUp items={[{ company: 'Acme', daysWithoutActivity: 7 }]} />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<NoFollowUp items={[]} label='Vacío' />);
    expect(screen.getByText('Sin prospectos pendientes')).toBeTruthy();
  });
});
