import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { DiscoverySources } from './discovery-sources';

describe('discoverySources', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<DiscoverySources loading sources={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(<DiscoverySources sources={[{ label: 'Web', share: '40%' }]} />);
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<DiscoverySources sources={[]} label='Vacío' />);
    expect(screen.getByText('Sin fuentes')).toBeTruthy();
  });
});
