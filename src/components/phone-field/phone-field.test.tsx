import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import PhoneField from './phone-field';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('phoneField', () => {
  test('renderiza un input tel con label', () => {
    render(<PhoneField label='Teléfono' />);
    const input = screen.getByLabelText('Teléfono');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'tel');
    expect(input).toHaveAttribute('inputmode', 'tel');
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      render(<PhoneField size={size} aria-label='Teléfono' />);
      expect(screen.getByLabelText('Teléfono')).toHaveClass(
        `h-btc-btn-${size}`,
      );
    });
  });

  test('usa autocomplete tel por defecto', () => {
    render(<PhoneField label='Teléfono' />);
    expect(screen.getByLabelText('Teléfono')).toHaveAttribute(
      'autocomplete',
      'tel',
    );
  });

  test('entrega el valor de texto en onValueChange (el valor, nunca el evento)', () => {
    const handleValueChange = vi.fn();
    render(<PhoneField label='Teléfono' onValueChange={handleValueChange} />);
    fireEvent.change(screen.getByLabelText('Teléfono'), {
      target: { value: '600 000 000' },
    });
    expect(handleValueChange).toHaveBeenCalledWith('600 000 000');
  });

  test('muestra el prefijo de país cuando se proporciona', () => {
    render(<PhoneField label='Teléfono' countryCode='+34' />);
    expect(screen.getByText('+34')).toBeInTheDocument();
  });

  test('no renderiza prefijo sin countryCode', () => {
    render(<PhoneField label='Teléfono' />);
    expect(screen.queryByText('+34')).not.toBeInTheDocument();
  });

  test('invalid: marca aria-invalid, anuncia el error y pinta el borde', () => {
    render(
      <PhoneField label='Teléfono' invalid errorMessage='Número incompleto' />,
    );
    const input = screen.getByLabelText('Teléfono');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')!).toContain('error');
    expect(screen.getByRole('alert')).toHaveTextContent('Número incompleto');
    expect(input).toHaveClass('border-btc-error');
  });

  test('muestra helpText cuando no es inválido', () => {
    render(<PhoneField label='Teléfono' helpText='Formato: 600 000 000' />);
    expect(screen.getByText('Formato: 600 000 000')).toBeInTheDocument();
  });

  test('disabled: deshabilita el input', () => {
    render(<PhoneField label='Teléfono' disabled />);
    expect(screen.getByLabelText('Teléfono')).toBeDisabled();
  });

  test('forwardRef: expone la ref al elemento input', () => {
    const ref = vi.fn();
    render(<PhoneField aria-label='Teléfono' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
