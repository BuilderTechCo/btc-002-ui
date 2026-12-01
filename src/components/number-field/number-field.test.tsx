import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import NumberField from './number-field';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('numberField', () => {
  test('renderiza un input numérico con label', () => {
    render(<NumberField label='Cantidad' />);
    const input = screen.getByLabelText('Cantidad');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'number');
    expect(input).toHaveAttribute('inputmode', 'decimal');
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      render(<NumberField size={size} aria-label='Cantidad' />);
      expect(screen.getByLabelText('Cantidad')).toHaveClass(
        `h-btc-btn-${size}`,
      );
    });
  });

  test('entrega el valor parseado en onValueChange', () => {
    const handleValueChange = vi.fn();
    render(
      <NumberField aria-label='Cantidad' onValueChange={handleValueChange} />,
    );
    fireEvent.change(screen.getByLabelText('Cantidad'), {
      target: { value: '42' },
    });
    expect(handleValueChange).toHaveBeenCalledWith(42);
  });

  test('reporta undefined para valor vacío', () => {
    const handleValueChange = vi.fn();
    render(
      <NumberField aria-label='Cantidad' onValueChange={handleValueChange} />,
    );
    const input = screen.getByLabelText('Cantidad');
    // El value tracker de React solo dispara change si el valor cambia:
    // primero se establece un valor y después se vacía.
    fireEvent.change(input, { target: { value: '5' } });
    handleValueChange.mockClear();
    fireEvent.change(input, { target: { value: '' } });
    expect(handleValueChange).toHaveBeenCalledWith(undefined);
  });

  test('incrementa con steppers y respeta max', () => {
    const handleValueChange = vi.fn();
    render(
      <NumberField
        aria-label='Cantidad'
        defaultValue={4}
        min={0}
        max={5}
        showSteppers
        onValueChange={handleValueChange}
      />,
    );
    const increase = screen.getByRole('button', { name: 'Aumentar valor' });
    fireEvent.click(increase);
    expect(handleValueChange).toHaveBeenCalledWith(5);
    // Al llegar al máximo no pasa de 5
    fireEvent.click(increase);
    expect(handleValueChange).toHaveBeenLastCalledWith(5);
  });

  test('decrementa con steppers y respeta min', () => {
    const handleValueChange = vi.fn();
    render(
      <NumberField
        aria-label='Cantidad'
        min={0}
        max={10}
        step={2}
        showSteppers
        onValueChange={handleValueChange}
      />,
    );
    const decrease = screen.getByRole('button', { name: 'Reducir valor' });
    fireEvent.click(decrease);
    // Vacío + min 0 → base 0, no baja de 0
    expect(handleValueChange).toHaveBeenCalledWith(0);
  });

  test('invalid: marca aria-invalid, anuncia el error y pinta el borde', () => {
    render(
      <NumberField
        label='Cantidad'
        invalid
        errorMessage='Valor fuera de rango'
      />,
    );
    const input = screen.getByLabelText('Cantidad');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')!).toContain('error');
    expect(screen.getByRole('alert')).toHaveTextContent('Valor fuera de rango');
    expect(input).toHaveClass('border-btc-error');
  });

  test('muestra helpText cuando no es inválido', () => {
    render(<NumberField label='Cantidad' helpText='Entre 1 y 100' />);
    expect(screen.getByText('Entre 1 y 100')).toBeInTheDocument();
    const input = screen.getByLabelText('Cantidad');
    expect(input.getAttribute('aria-describedby')!).toContain('help');
  });

  test('disabled: deshabilita input y steppers', () => {
    render(<NumberField label='Cantidad' disabled showSteppers />);
    expect(screen.getByLabelText('Cantidad')).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Aumentar valor' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Reducir valor' }),
    ).toBeDisabled();
  });

  test('forwardRef: expone la ref al elemento input', () => {
    const ref = vi.fn();
    render(<NumberField aria-label='Cantidad' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
