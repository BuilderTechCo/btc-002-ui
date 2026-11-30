import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Checkbox from './checkbox';

describe('checkbox', () => {
  test('renderiza con label asociado', () => {
    render(<Checkbox label='Aceptar términos' />);
    const input = screen.getByLabelText('Aceptar términos');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'checkbox');
    expect(input).not.toBeChecked();
  });

  test('notifica el estado checked en onCheckedChange al hacer clic', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Checkbox
        label='Aceptar términos'
        onCheckedChange={handleCheckedChange}
      />,
    );
    const input = screen.getByLabelText('Aceptar términos');
    fireEvent.click(input);
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
    fireEvent.click(input);
    expect(handleCheckedChange).toHaveBeenCalledWith(false);
  });

  test('soporta defaultChecked (no controlado)', () => {
    render(<Checkbox label='Suscribirse' defaultChecked />);
    expect(screen.getByLabelText('Suscribirse')).toBeChecked();
  });

  test('respeta el prop controlado checked', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Checkbox
        label='Controlado'
        checked={true}
        onCheckedChange={handleCheckedChange}
      />,
    );
    const input = screen.getByLabelText('Controlado');
    expect(input).toBeChecked();
    fireEvent.click(input);
    // En controlado, el estado visual lo decide el consumidor via props
    expect(input).toBeChecked();
    expect(handleCheckedChange).toHaveBeenCalledWith(false);
  });

  test('asigna indeterminate nativo al input', () => {
    render(<Checkbox label='Seleccionar todos' indeterminate />);
    const input = screen.getByLabelText(
      'Seleccionar todos',
    ) as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
  });

  test('invalid: marca aria-invalid, anuncia el error y pinta el borde', () => {
    render(
      <Checkbox
        label='Aceptar términos'
        invalid
        errorMessage='Debes aceptar los términos'
      />,
    );
    const input = screen.getByLabelText('Aceptar términos');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')!).toContain('error');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Debes aceptar los términos',
    );
  });

  test('renderiza la descripción', () => {
    render(
      <Checkbox label='Novedades' description='Recibe correos semanales' />,
    );
    expect(screen.getByText('Recibe correos semanales')).toBeInTheDocument();
  });

  test('disabled: deshabilita el input y no notifica', () => {
    const handleCheckedChange = vi.fn();
    render(
      <Checkbox
        label='Deshabilitado'
        disabled
        onCheckedChange={handleCheckedChange}
      />,
    );
    const input = screen.getByLabelText('Deshabilitado');
    expect(input).toBeDisabled();
    fireEvent.click(input);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });

  test('forwardRef: expone la ref al elemento input', () => {
    const ref = vi.fn();
    render(<Checkbox label='Con ref' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
