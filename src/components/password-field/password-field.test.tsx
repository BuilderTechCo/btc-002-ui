import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import PasswordField from './password-field';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('passwordField', () => {
  test('renderiza un input de contraseña con label', () => {
    render(<PasswordField label='Contraseña' />);
    const input = screen.getByLabelText('Contraseña');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'password');
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      render(<PasswordField size={size} aria-label='Contraseña' />);
      expect(screen.getByLabelText('Contraseña')).toHaveClass(
        `h-btc-btn-${size}`,
      );
    });
  });

  test('alterna visibilidad con aria-pressed y nombre accesible', () => {
    render(<PasswordField label='Contraseña' />);
    const input = screen.getByLabelText('Contraseña');
    const toggle = screen.getByRole('button', { name: /mostrar contraseña/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: /ocultar contraseña/i }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  test('oculta el toggle cuando showToggle es false', () => {
    render(<PasswordField label='Contraseña' showToggle={false} />);
    expect(
      screen.queryByRole('button', { name: /contraseña/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute(
      'type',
      'password',
    );
  });

  test('muestra la lista de requisitos con showRequirements', () => {
    render(<PasswordField label='Contraseña' showRequirements />);
    expect(
      screen.getByRole('list', { name: 'Requisitos de contraseña' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Mínimo 8 caracteres')).toBeInTheDocument();
    expect(screen.getByText('Al menos una mayúscula')).toBeInTheDocument();
  });

  test('pasa autoComplete al input', () => {
    render(<PasswordField label='Contraseña' autoComplete='new-password' />);
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute(
      'autocomplete',
      'new-password',
    );
  });

  test('invalid: marca aria-invalid, anuncia el error y pinta el borde', () => {
    render(
      <PasswordField
        label='Contraseña'
        invalid
        errorMessage='La contraseña es incorrecta'
      />,
    );
    const input = screen.getByLabelText('Contraseña');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')!).toContain('error');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'La contraseña es incorrecta',
    );
    expect(input).toHaveClass('border-btc-error');
  });

  test('muestra helpText cuando no es inválido', () => {
    render(
      <PasswordField label='Contraseña' helpText='No la compartas con nadie' />,
    );
    expect(screen.getByText('No la compartas con nadie')).toBeInTheDocument();
  });

  test('disabled: deshabilita el input', () => {
    render(<PasswordField label='Contraseña' disabled />);
    expect(screen.getByLabelText('Contraseña')).toBeDisabled();
  });

  test('notifica el valor con onValueChange (el valor, nunca el evento)', () => {
    const onValueChange = vi.fn();
    render(<PasswordField aria-label='Clave' onValueChange={onValueChange} />);
    fireEvent.change(screen.getByLabelText('Clave'), {
      target: { value: 's3cret0' },
    });
    expect(onValueChange).toHaveBeenCalledWith('s3cret0');
  });

  test('forwardRef: expone la ref al elemento input', () => {
    const ref = vi.fn();
    render(<PasswordField aria-label='Contraseña' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
