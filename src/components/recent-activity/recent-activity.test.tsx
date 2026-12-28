import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { RecentActivity } from './recent-activity';

describe('recentActivity', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<RecentActivity loading events={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <RecentActivity
        events={[
          {
            company: 'Acme',
            action: 'Actualización',
            relativeDate: 'hace 1 h',
            absoluteDate: '2026-11-27',
          },
        ]}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<RecentActivity events={[]} label='Vacío' />);
    expect(screen.getByText('Sin actividad')).toBeTruthy();
  });
});
