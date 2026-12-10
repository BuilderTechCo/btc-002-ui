import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import NavLink from './nav-link';
import type { NavLinkPadding } from './nav-link.types';

const badgeTones = ['brand', 'success', 'warning', 'danger', 'info'] as const;
const paddings = ['sm', 'md', 'lg'] as const;
const aligns = ['start', 'center', 'end'] as const;

describe('navLink', () => {
  test('renderiza como enlace con href', () => {
    render(<NavLink href='/dashboard'>Dashboard</NavLink>);
    const link = screen.getByRole('link', { name: /dashboard/i });
    expect(link).toHaveAttribute('href', '/dashboard');
  });

  test('ocupa el 100% del contenedor (flex w-full) y sin underline en hover', () => {
    render(<NavLink href='/dashboard'>Dashboard</NavLink>);
    const link = screen.getByRole('link', { name: /dashboard/i });
    // Ancho completo del padre (p. ej. el nav del Sidebar), no solo del contenido
    expect(link.className).toContain('w-full');
    expect(link.className).not.toContain('inline-flex');
    // Sin subrayado ni en reposo ni en hover (pisa el `a:hover` global de globals.css)
    expect(link.className).toContain('no-underline');
    expect(link.className).toContain('hover:no-underline');
  });

  test('badge numérico: cuadrado (h-btc-5 + min-w-btc-5) para verse redondo', () => {
    render(
      <NavLink href='/inbox' badge={5}>
        Inbox
      </NavLink>,
    );
    const badge = screen.getByLabelText('5 notificaciones');
    // Alto fijo + ancho mínimo igual al alto ⇒ 1 dígito = círculo (20×20);
    // con 2+ dígitos el ancho crece y queda pill, sin estrujarse (shrink-0)
    expect(badge.className).toContain('h-btc-5');
    expect(badge.className).toContain('min-w-btc-5');
    expect(badge.className).toContain('shrink-0');
    expect(badge.className).toContain('rounded-btc-full');
    expect(badge.className).not.toContain('py-btc-0');
  });

  test('active aplica aria-current y las clases del estado activo', () => {
    render(
      <NavLink href='/active' active>
        Active
      </NavLink>,
    );
    const link = screen.getByRole('link', { name: /active/i });
    expect(link).toHaveAttribute('aria-current', 'page');
    expect(link).toHaveClass('bg-btc-brand/10');
  });

  describe.each(badgeTones)('badgeTone=%s', (badgeTone) => {
    test('aplica las clases del tono del badge', () => {
      const { unmount } = render(
        <NavLink href='/badge' badge={5} badgeTone={badgeTone}>
          Badge
        </NavLink>,
      );
      // El badge es el span con aria-label="5 notificaciones"
      const badge = screen.getByLabelText('5 notificaciones');
      if (badgeTone === 'brand') expect(badge).toHaveClass('bg-btc-brand');
      if (badgeTone === 'success')
        expect(badge).toHaveClass('bg-btc-success-bg');
      if (badgeTone === 'warning')
        expect(badge).toHaveClass('bg-btc-warning-bg');
      if (badgeTone === 'danger') expect(badge).toHaveClass('bg-btc-error-bg');
      if (badgeTone === 'info') expect(badge).toHaveClass('bg-btc-info-bg');
      unmount();
    });
  });

  test('badge numérico anuncia la cantidad de notificaciones', () => {
    render(
      <NavLink href='/notifications' badge={5}>
        Notifications
      </NavLink>,
    );
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByLabelText('5 notificaciones')).toBeInTheDocument();
  });

  test('badge de texto mantiene su contenido como etiqueta accesible', () => {
    render(
      <NavLink href='/beta' badge='Beta'>
        Beta section
      </NavLink>,
    );
    expect(screen.getByLabelText('Beta')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /beta section/i }),
    ).toBeInTheDocument();
  });

  test('icon renderiza el icono y el enlace conserva su nombre accesible', () => {
    render(
      <NavLink href='/settings' icon='settings' iconCategory='nav'>
        Settings
      </NavLink>,
    );
    const link = screen.getByRole('link', { name: /settings/i });
    expect(link).toBeInTheDocument();
  });

  test('icon + badge conviven en el mismo enlace', () => {
    render(
      <NavLink
        href='/messages'
        icon='message-square'
        badge={3}
        badgeTone='success'
      >
        Messages
      </NavLink>,
    );
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /messages/i })).toBeInTheDocument();
  });

  test('disabled: aria-disabled, tabIndex -1 y sin interacción', () => {
    render(
      <NavLink href='/disabled' disabled>
        Disabled
      </NavLink>,
    );
    const link = screen.getByRole('link', { name: /disabled/i });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
    expect(link.className).toContain('pointer-events-none');
  });

  test('disabled previene el click y no llama onClick', () => {
    const handleClick = vi.fn();
    render(
      <NavLink href='/disabled' disabled onClick={handleClick}>
        Disabled
      </NavLink>,
    );
    fireEvent.click(screen.getByRole('link', { name: /disabled/i }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  test('onClick se dispara en enlaces habilitados', () => {
    const handleClick = vi.fn();
    render(
      <NavLink href='/action' onClick={handleClick}>
        Action
      </NavLink>,
    );
    fireEvent.click(screen.getByRole('link', { name: /action/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('la tecla Enter dispara el click nativo del enlace', () => {
    const handleClick = vi.fn();
    render(
      <NavLink href='/keyboard' onClick={handleClick}>
        Keyboard
      </NavLink>,
    );
    fireEvent.keyDown(screen.getByRole('link', { name: /keyboard/i }), {
      key: 'Enter',
    });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  describe.each(paddings)('padding=%s', (padding) => {
    test('aplica las clases de padding', () => {
      const { unmount } = render(
        <NavLink href='/pad' padding={padding}>
          Pad
        </NavLink>,
      );
      const link = screen.getByRole('link', { name: /pad/i });
      const expected: Record<NavLinkPadding, string> = {
        sm: 'px-btc-2',
        md: 'px-btc-3',
        lg: 'px-btc-4',
      };
      expect(link).toHaveClass(expected[padding]);
      unmount();
    });
  });

  describe.each(aligns)('align=%s', (align) => {
    test('aplica la alineación del contenido', () => {
      const { unmount } = render(
        <NavLink href='/align' align={align}>
          Align
        </NavLink>,
      );
      const link = screen.getByRole('link', { name: /align/i });
      if (align === 'center') expect(link).toHaveClass('justify-center');
      if (align === 'end') expect(link).toHaveClass('justify-end');
      if (align === 'start') expect(link).not.toHaveClass('justify-center');
      unmount();
    });
  });

  test('forwardRef: expone la ref al elemento ancla', () => {
    const ref = vi.fn();
    render(
      <NavLink href='/test' ref={ref}>
        Ref
      </NavLink>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLAnchorElement));
  });

  test('aplica la clase adicional al enlace', () => {
    render(
      <NavLink href='/custom' className='custom-class'>
        Custom
      </NavLink>,
    );
    expect(screen.getByRole('link', { name: /custom/i })).toHaveClass(
      'custom-class',
    );
  });

  test('acepta props nativas del ancla', () => {
    render(
      <NavLink href='/files/informe.pdf' download='informe.pdf'>
        Descargar
      </NavLink>,
    );
    expect(screen.getByRole('link', { name: /descargar/i })).toHaveAttribute(
      'download',
      'informe.pdf',
    );
  });
});
