import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { DataQuality } from './data-quality';

describe('dataQuality', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<DataQuality loading fields={[]} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(<DataQuality fields={[{ field: 'name', completeness: 90 }]} />);
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<DataQuality fields={[]} label='Vacío' />);
    expect(screen.getByText('Sin campos')).toBeTruthy();
  });
});
