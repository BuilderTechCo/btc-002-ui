import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Sidebar from './sidebar';
import { NavLink } from '../nav-link';

describe('sidebar', () => {
  test('renderiza aside con nav y aria-label por defecto', () => {
    render(
      <Sidebar>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    expect(screen.getByRole('complementary')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Navegación lateral' }),
    ).toBeInTheDocument();
  });

  test('permite personalizar la etiqueta accesible', () => {
    render(
      <Sidebar label='Menú principal'>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    expect(
      screen.getByRole('navigation', { name: 'Menú principal' }),
    ).toBeInTheDocument();
  });

  test('aplica el ancho tokenizado expandido por defecto', () => {
    render(
      <Sidebar>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    const aside = screen.getByRole('complementary');
    expect(aside).toHaveClass('w-btc-sidebar');
    expect(aside).not.toHaveClass('w-btc-sidebar-collapsed');
  });

  test('collapsed aplica el ancho reducido tokenizado', () => {
    render(
      <Sidebar collapsed>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    const aside = screen.getByRole('complementary');
    expect(aside).toHaveClass('w-btc-sidebar-collapsed');
    expect(aside).not.toHaveClass('w-btc-sidebar');
  });

  test('aplica las clases base de superficie y transición', () => {
    render(
      <Sidebar>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    const aside = screen.getByRole('complementary');
    expect(aside).toHaveClass(
      'h-full',
      'bg-btc-surface',
      'border-r',
      'border-btc-border-default',
      'overflow-y-auto',
      'transition-btc-colors',
      'duration-btc-base',
    );
  });

  test('renderiza el contenido dentro del nav', () => {
    render(
      <Sidebar>
        <NavLink href='/dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='/reportes'>Reportes</NavLink>
      </Sidebar>,
    );
    const nav = screen.getByRole('navigation', {
      name: 'Navegación lateral',
    });
    expect(nav).toContainElement(
      screen.getByRole('link', { name: 'Dashboard' }),
    );
    expect(nav).toContainElement(
      screen.getByRole('link', { name: 'Reportes' }),
    );
  });

  test('aplica className personalizado en el aside', () => {
    render(
      <Sidebar className='custom-class'>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    expect(screen.getByRole('complementary')).toHaveClass('custom-class');
  });

  test('acepta props nativas del elemento aside', () => {
    render(
      <Sidebar data-panel='principal'>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    expect(screen.getByRole('complementary')).toHaveAttribute(
      'data-panel',
      'principal',
    );
  });

  test('forwardRef: expone la ref al elemento aside', () => {
    const ref = vi.fn();
    render(
      <Sidebar ref={ref}>
        <NavLink href='/dashboard'>Dashboard</NavLink>
      </Sidebar>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
