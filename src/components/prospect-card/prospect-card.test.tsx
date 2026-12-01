import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ProspectCard } from './prospect-card';

describe('prospectCard', () => {
  test('renderiza los datos recibidos', () => {
    render(<ProspectCard company='Demo' status='Demo' />);
    expect(screen.getByRole('region')).toBeTruthy();
  });
});
