import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ActiveOrganization } from './active-organization';

describe('activeOrganization', () => {
  test('anuncia el estado de carga mediante una región status', () => {
    render(<ActiveOrganization loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('renderiza los datos recibidos', () => {
    render(
      <ActiveOrganization
        organization='BuilderTech'
        members={2}
        companiesManaged={4}
      />,
    );
    expect(screen.getByRole('region')).toBeTruthy();
  });
});
