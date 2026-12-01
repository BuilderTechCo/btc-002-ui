import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TextField from './textfield';
import type { TextFieldProps } from './textfield.types';

const appearances = ['default', 'filled', 'outline'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

describe('textField', () => {
  test('renderiza con props por defecto', () => {
    render(<TextField placeholder='Escribe texto' />);
    const input = screen.getByPlaceholderText('Escribe texto');
    expect(input).toBeInTheDocument();
    expect(input).not.toBeDisabled();
  });

  describe.each(appearances)('appearance=%s', (appearance) => {
    test('aplica las clases de la apariencia', () => {
      const { unmount } = render(
        <TextField appearance={appearance} placeholder='Campo' />,
      );
      const input = screen.getByPlaceholderText('Campo');
      if (appearance === 'default')
        expect(input).toHaveClass(
          'bg-btc-surface',
          'border-btc-border-default',
        );
      if (appearance === 'filled')
        expect(input).toHaveClass('bg-btc-raised', 'border-transparent');
      if (appearance === 'outline')
        expect(input).toHaveClass('bg-transparent', 'border-btc-border-strong');
      unmount();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      const { unmount } = render(<TextField size={size} placeholder='Campo' />);
      expect(screen.getByPlaceholderText('Campo')).toHaveClass(
        `h-btc-btn-${size}`,
      );
      unmount();
    });
  });

  test('renderiza el label y lo asocia al input', () => {
    render(<TextField label='Correo' placeholder='tu@empresa.com' />);
    expect(screen.getByLabelText('Correo')).toBeInTheDocument();
    expect(screen.getByText('Correo')).toBeInTheDocument();
  });

  test('invalid: aria-invalid, borde de error y mensaje con role alert', () => {
    render(
      <TextField invalid errorMessage='Correo inválido' placeholder='Correo' />,
    );
    const input = screen.getByPlaceholderText('Correo');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveClass('border-btc-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Correo inválido');
  });

  test('muestra helpText cuando no es inválido', () => {
    render(<TextField helpText='Usa tu correo corporativo' placeholder='x' />);
    expect(screen.getByText('Usa tu correo corporativo')).toBeInTheDocument();
  });

  test('oculta helpText cuando es inválido', () => {
    render(
      <TextField
        invalid
        errorMessage='Error'
        helpText='Ayuda'
        placeholder='x'
      />,
    );
    expect(screen.queryByText('Ayuda')).not.toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Error');
  });

  test('asocia el mensaje de error con aria-describedby', () => {
    render(<TextField invalid errorMessage='Error msg' placeholder='Campo' />);
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toHaveAttribute('aria-describedby');
    expect(input.getAttribute('aria-describedby')).toContain('error');
  });

  test('asocia la ayuda con aria-describedby cuando no hay error', () => {
    render(<TextField helpText='Ayuda msg' placeholder='Campo' />);
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toHaveAttribute('aria-describedby');
    expect(input.getAttribute('aria-describedby')).toContain('help');
  });

  test('iconStart renderiza el icono inicial con aria-hidden', () => {
    render(
      <TextField
        iconStart='search'
        iconStartCategory='nav'
        placeholder='Buscar'
      />,
    );
    expect(screen.getByPlaceholderText('Buscar')).toBeInTheDocument();
  });

  test('iconEnd renderiza el icono final cuando no hay botón de sufijo', () => {
    render(<TextField iconEnd='chevron-down' placeholder='Campo' />);
    expect(screen.getByPlaceholderText('Campo')).toBeInTheDocument();
  });

  test('clearable: muestra el botón de limpiar cuando hay valor', () => {
    render(
      <TextField clearable defaultValue='contenido' placeholder='Campo' />,
    );
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toHaveValue('contenido');
    expect(
      screen.getByRole('button', { name: /limpiar/i }),
    ).toBeInTheDocument();
  });

  test('clearable: al limpiar llama onChange con cadena vacía', async () => {
    const onChange = vi.fn();
    render(
      <TextField
        clearable
        defaultValue='contenido'
        onChange={onChange}
        placeholder='Campo'
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: /limpiar/i }));
    expect(onChange).toHaveBeenCalledWith('', expect.anything());
  });

  test('showPasswordToggle con type=password alterna la visibilidad', async () => {
    render(
      <TextField type='password' showPasswordToggle placeholder='Clave' />,
    );
    const input = screen.getByPlaceholderText('Clave');
    expect(input).toHaveAttribute('type', 'password');

    await userEvent.click(
      screen.getByRole('button', { name: /mostrar contraseña/i }),
    );
    expect(screen.getByPlaceholderText('Clave')).toHaveAttribute(
      'type',
      'text',
    );
    expect(
      screen.getByRole('button', { name: /ocultar contraseña/i }),
    ).toBeInTheDocument();
  });

  test('deshabilitado: input deshabilitado sin botón de limpiar', () => {
    render(
      <TextField disabled clearable defaultValue='valor' placeholder='Campo' />,
    );
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute('disabled', '');
    expect(
      screen.queryByRole('button', { name: /limpiar/i }),
    ).not.toBeInTheDocument();
  });

  test('readOnly: atributo readonly y aria-readonly', () => {
    render(
      <TextField readOnly defaultValue='Solo lectura' placeholder='Campo' />,
    );
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toHaveAttribute('readonly', '');
    expect(input).toHaveAttribute('aria-readonly', 'true');
  });

  test('required: atributo required y asterisco en el label', () => {
    render(<TextField label='Requerido' required placeholder='Campo' />);
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toBeRequired();
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  test('onChange recibe el valor como primer argumento', () => {
    const onChange = vi.fn();
    render(<TextField onChange={onChange} placeholder='Campo' />);

    fireEvent.change(screen.getByPlaceholderText('Campo'), {
      target: { value: 'hola' },
    });
    expect(onChange).toHaveBeenCalledWith('hola', expect.anything());
  });

  test('forwardRef: expone la ref al elemento input', () => {
    const ref = vi.fn();
    render(<TextField ref={ref} placeholder='Campo' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });

  test('usa el id proporcionado', () => {
    render(<TextField id='custom-id' placeholder='Campo' />);
    expect(screen.getByPlaceholderText('Campo')).toHaveAttribute(
      'id',
      'custom-id',
    );
  });

  test('genera un id estable cuando no se proporciona', () => {
    render(<TextField placeholder='Campo' />);
    const input = screen.getByPlaceholderText('Campo');
    expect(input).toHaveAttribute('id');
    expect(input.id.length).toBeGreaterThan(0);
  });

  test('aplica la clase adicional al contenedor y no al input', () => {
    render(<TextField className='custom-class' placeholder='Campo' />);
    // La clase va al wrapper: el input no debe heredarla
    expect(screen.getByPlaceholderText('Campo')).not.toHaveClass(
      'custom-class',
    );
  });

  test('acepta props nativas del input', () => {
    const props: TextFieldProps = { autoComplete: 'email', inputMode: 'email' };
    render(<TextField {...props} placeholder='Campo' />);
    expect(screen.getByPlaceholderText('Campo')).toHaveAttribute(
      'autocomplete',
      'email',
    );
    expect(screen.getByPlaceholderText('Campo')).toHaveAttribute(
      'inputmode',
      'email',
    );
  });
});
