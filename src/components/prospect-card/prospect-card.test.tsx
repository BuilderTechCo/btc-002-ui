import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ProspectCard } from './prospect-card';

describe('prospectCard', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<ProspectCard loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(<ProspectCard company='Demo' status='Demo' />);
    expect(screen.getByRole('region')).toBeTruthy();
  });
});
