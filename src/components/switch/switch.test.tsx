import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Switch from './switch';
import { switchStyles } from './switch.styles';

// Tamaños aplicables del sistema: sm–md–lg (los tamaños xs/xl no aplican a interruptores)
const sizes = ['sm', 'md', 'lg'] as const;

describe('switch', () => {
  test('renderiza con role switch y sin marcar por defecto', () => {
    render(<Switch label='Modo oscuro' />);
    const switchEl = screen.getByRole('switch', { name: 'Modo oscuro' });
    expect(switchEl).toBeInTheDocument();
    expect(switchEl).toHaveAttribute('aria-checked', 'false');
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica el tamaño al track', () => {
      render(<Switch size={size} label='Interruptor' />);
      const switchEl = screen.getByRole('switch', { name: 'Interruptor' });
      // El track es el primer span decorativo dentro del botón (acceso deliberado al DOM)
      // eslint-disable-next-line testing-library/no-node-access
      const track = switchEl.querySelector('span');
      expect(track).toHaveClass(switchStyles.trackSize[size]);
    });
  });

  test('notifica el cambio en onCheckedChange al hacer clic', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Switch label='Modo oscuro' onCheckedChange={handleCheckedChange} />,
    );
    const switchEl = screen.getByRole('switch', { name: 'Modo oscuro' });
    fireEvent.click(switchEl);
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
    expect(switchEl).toHaveAttribute('aria-checked', 'true');
  });

  test('soporta defaultChecked (no controlado)', () => {
    render(<Switch label='Activo' defaultChecked />);
    expect(screen.getByRole('switch', { name: 'Activo' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  test('respeta el prop controlado checked', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Switch
        label='Controlado'
        checked={false}
        onCheckedChange={handleCheckedChange}
      />,
    );
    const switchEl = screen.getByRole('switch', { name: 'Controlado' });
    fireEvent.click(switchEl);
    // En controlado, el estado lo decide el consumidor via props
    expect(switchEl).toHaveAttribute('aria-checked', 'false');
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
  });

  test('alterna con la tecla Space', () => {
    const handleCheckedChange = vi.fn();
    render(<Switch label='Teclado' onCheckedChange={handleCheckedChange} />);
    const switchEl = screen.getByRole('switch', { name: 'Teclado' });
    fireEvent.keyDown(switchEl, { key: ' ' });
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
    expect(switchEl).toHaveAttribute('aria-checked', 'true');
  });

  test('no alterna cuando está deshabilitado', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Switch
        label='Deshabilitado'
        disabled
        onCheckedChange={handleCheckedChange}
      />,
    );
    const switchEl = screen.getByRole('switch', { name: 'Deshabilitado' });
    expect(switchEl).toBeDisabled();
    fireEvent.click(switchEl);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });

  test('hideLabel oculta el label visualmente pero lo mantiene accesible', () => {
    render(<Switch label='Solo icono' hideLabel />);
    const label = screen.getByText('Solo icono');
    expect(label).toHaveClass('sr-only');
    expect(
      screen.getByRole('switch', { name: 'Solo icono' }),
    ).toBeInTheDocument();
  });

  test('aplica id y className personalizados', () => {
    render(
      <Switch id='custom-switch' label='Custom' className='custom-class' />,
    );
    const switchEl = screen.getByRole('switch', { name: 'Custom' });
    expect(switchEl).toHaveAttribute('id', 'custom-switch');
    expect(switchEl).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento button', () => {
    const ref = vi.fn();
    render(<Switch label='Con ref' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });
});
