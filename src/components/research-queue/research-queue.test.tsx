import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ResearchQueue } from './research-queue';

describe('researchQueue', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<ResearchQueue loading states={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <ResearchQueue
        states={[
          {
            id: 'queued',
            label: 'En cola',
            count: 3,
            retryLabel: 'Reintentar',
          },
        ]}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<ResearchQueue states={[]} label='Vacío' />);
    expect(screen.getByText('Sin estados')).toBeTruthy();
  });
});
