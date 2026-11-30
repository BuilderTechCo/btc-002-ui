import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Radio, { RadioGroup } from './radio';

describe('radio', () => {
  test('renderiza un radiogroup con label accesible', () => {
    render(
      <RadioGroup label='Opción de envío'>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    expect(
      screen.getByRole('radiogroup', { name: 'Opción de envío' }),
    ).toBeInTheDocument();
  });

  test('asocia el label con cada input radio', () => {
    render(
      <RadioGroup label='Envío'>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    expect(screen.getByLabelText('Estándar')).toBeInTheDocument();
    expect(screen.getByLabelText('Express')).toBeInTheDocument();
  });

  test('notifica la selección en onValueChange (el valor, nunca el evento)', () => {
    const handleValueChange = vi.fn();
    render(
      <RadioGroup label='Envío' onValueChange={handleValueChange}>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    fireEvent.click(screen.getByLabelText('Express'));
    expect(handleValueChange).toHaveBeenCalledWith('express');
    expect(screen.getByLabelText('Express')).toBeChecked();
  });

  test('soporta defaultValue (no controlado)', () => {
    render(
      <RadioGroup label='Envío' defaultValue='express'>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    expect(screen.getByLabelText('Express')).toBeChecked();
    expect(screen.getByLabelText('Estándar')).not.toBeChecked();
  });

  test('respeta el prop controlado value', () => {
    const handleValueChange = vi.fn();
    render(
      <RadioGroup
        label='Envío'
        value='estandar'
        onValueChange={handleValueChange}
      >
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    const estandar = screen.getByLabelText('Estándar');
    expect(estandar).toBeChecked();
    fireEvent.click(screen.getByLabelText('Express'));
    // En controlado, el estado lo decide el consumidor via props
    expect(estandar).toBeChecked();
    expect(handleValueChange).toHaveBeenCalledWith('express');
  });

  test('comparte el mismo name entre opciones para la exclusión nativa', () => {
    render(
      <RadioGroup label='Envío' name='envio'>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    expect(screen.getByLabelText('Estándar')).toHaveAttribute('name', 'envio');
    expect(screen.getByLabelText('Express')).toHaveAttribute('name', 'envio');
  });

  test('invalid: anuncia el mensaje de error con role alert', () => {
    render(
      <RadioGroup
        label='Frecuencia'
        invalid
        errorMessage='Selecciona una frecuencia'
      >
        <Radio value='diaria' label='Diaria' />
      </RadioGroup>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Selecciona una frecuencia',
    );
  });

  test('muestra el texto de ayuda cuando no es inválido', () => {
    render(
      <RadioGroup label='Frecuencia' helpText='Puedes cambiarla después'>
        <Radio value='diaria' label='Diaria' />
      </RadioGroup>,
    );
    expect(screen.getByText('Puedes cambiarla después')).toBeInTheDocument();
  });

  test('deshabilita todas las opciones cuando el grupo está deshabilitado', () => {
    render(
      <RadioGroup label='Envío' disabled>
        <Radio value='estandar' label='Estándar' />
        <Radio value='express' label='Express' />
      </RadioGroup>,
    );
    expect(screen.getByLabelText('Estándar')).toBeDisabled();
    expect(screen.getByLabelText('Express')).toBeDisabled();
  });

  test('renderiza la descripción de la opción', () => {
    render(
      <RadioGroup label='Envío'>
        <Radio
          value='estandar'
          label='Estándar'
          description='Gratis para pedidos mayores a 50'
        />
      </RadioGroup>,
    );
    expect(
      screen.getByText('Gratis para pedidos mayores a 50'),
    ).toBeInTheDocument();
  });

  test('forwardRef: expone la ref del grupo al elemento contenedor', () => {
    const ref = vi.fn();
    render(
      <RadioGroup ref={ref} label='Envío'>
        <Radio value='estandar' label='Estándar' />
      </RadioGroup>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
