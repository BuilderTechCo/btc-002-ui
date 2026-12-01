import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TextArea from './textarea';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('textArea', () => {
  test('renderiza con props por defecto', () => {
    render(<TextArea placeholder='Escribe aquí' />);
    const textarea = screen.getByPlaceholderText('Escribe aquí');
    expect(textarea).toBeInTheDocument();
    expect(textarea).not.toBeDisabled();
  });

  test('asocia el label con el textarea', () => {
    render(<TextArea label='Comentario' placeholder='Tu comentario' />);
    expect(screen.getByLabelText('Comentario')).toBeInTheDocument();
    expect(screen.getByText('Comentario')).toBeInTheDocument();
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      render(<TextArea size={size} aria-label='Comentario' />);
      expect(screen.getByLabelText('Comentario')).toHaveClass(
        `h-btc-btn-${size}`,
      );
    });
  });

  test('invalid: marca aria-invalid, anuncia el error y pinta el borde', () => {
    render(
      <TextArea invalid errorMessage='Campo obligatorio' placeholder='Texto' />,
    );
    const textarea = screen.getByPlaceholderText('Texto');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Campo obligatorio');
    expect(textarea).toHaveClass('border-btc-error');
  });

  test('asocia helpText con aria-describedby cuando no es inválido', () => {
    render(<TextArea helpText='Máximo 500 caracteres' placeholder='Texto' />);
    const textarea = screen.getByPlaceholderText('Texto');
    expect(textarea).toHaveAttribute('aria-describedby');
    expect(textarea.getAttribute('aria-describedby')!).toContain('help');
    expect(screen.getByText('Máximo 500 caracteres')).toBeInTheDocument();
  });

  test('no muestra helpText cuando es inválido', () => {
    render(
      <TextArea
        invalid
        errorMessage='Error'
        helpText='Ayuda'
        placeholder='Texto'
      />,
    );
    expect(screen.queryByText('Ayuda')).not.toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Error');
  });

  test('dispara onChange nativo al escribir', () => {
    const handleChange = vi.fn();
    render(<TextArea onChange={handleChange} aria-label='Notas' />);
    fireEvent.change(screen.getByLabelText('Notas'), {
      target: { value: 'hola' },
    });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  test('showCount actualiza el contador al escribir', () => {
    render(<TextArea showCount aria-label='Contador' />);
    expect(screen.getByText('0')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Contador'), {
      target: { value: 'abcde' },
    });
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('showCount muestra el total cuando hay maxLength', () => {
    render(<TextArea showCount maxLength={10} aria-label='Contador' />);
    expect(screen.getByText('0/10')).toBeInTheDocument();
  });

  test('disabled: deshabilita el textarea', () => {
    render(<TextArea disabled aria-label='Bloqueado' />);
    expect(screen.getByLabelText('Bloqueado')).toBeDisabled();
  });

  test('forwardRef: expone la ref al elemento textarea', () => {
    const ref = vi.fn();
    render(<TextArea ref={ref} aria-label='Con ref' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLTextAreaElement));
  });
});
