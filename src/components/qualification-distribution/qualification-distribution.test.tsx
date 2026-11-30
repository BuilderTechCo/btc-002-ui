import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { QualificationDistribution } from './qualification-distribution';

describe('qualificationDistribution', () => {
  test('renderiza los datos recibidos', () => {
    render(<QualificationDistribution levels={[{ level: 'A', count: 5 }]} />);
    expect(screen.getByRole('region')).toBeTruthy();
  });
  test('expone un estado vacío sin datos', () => {
    render(<QualificationDistribution levels={[]} label='Vacío' />);
    expect(screen.getByText('Sin niveles')).toBeTruthy();
  });
});
