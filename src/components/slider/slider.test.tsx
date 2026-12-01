import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Slider from './slider';

describe('slider', () => {
  test('renderiza un input range nativo con min, max y step', () => {
    render(<Slider aria-label='Volumen' min={0} max={200} step={5} />);
    const input = screen.getByRole('slider', { name: 'Volumen' });
    expect(input).toHaveAttribute('type', 'range');
    expect(input).toHaveAttribute('min', '0');
    expect(input).toHaveAttribute('max', '200');
    expect(input).toHaveAttribute('step', '5');
  });

  test('asocia el label con el input range', () => {
    render(<Slider label='Volumen' />);
    expect(screen.getByLabelText('Volumen')).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Volumen' })).toBeInTheDocument();
  });

  test('notifica el valor numérico en onValueChange (el valor, nunca el evento)', () => {
    const handleValueChange = vi.fn();
    render(<Slider label='Volumen' onValueChange={handleValueChange} />);
    fireEvent.change(screen.getByLabelText('Volumen'), {
      target: { value: '42' },
    });
    expect(handleValueChange).toHaveBeenCalledWith(42);
  });

  test('soporta defaultValue (no controlado)', () => {
    render(<Slider label='Volumen' defaultValue={30} min={0} max={100} />);
    // El input nativo expone el valor como string
    expect(screen.getByLabelText('Volumen')).toHaveValue('30');
  });

  test('respeta el prop controlado value', () => {
    const handleValueChange = vi.fn();
    render(
      <Slider label='Volumen' value={10} onValueChange={handleValueChange} />,
    );
    const input = screen.getByLabelText('Volumen');
    expect(input).toHaveValue('10');
    fireEvent.change(input, { target: { value: '50' } });
    // En controlado, el estado lo decide el consumidor via props
    expect(input).toHaveValue('10');
    expect(handleValueChange).toHaveBeenCalledWith(50);
  });

  test('showValue renderiza un output y se actualiza sin control', () => {
    render(<Slider label='Volumen' showValue defaultValue={20} />);
    expect(screen.getByText('20')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Volumen'), {
      target: { value: '60' },
    });
    expect(screen.getByText('60')).toBeInTheDocument();
  });

  test('disabled: deshabilita el input y no notifica', () => {
    const handleValueChange = vi.fn();
    render(
      <Slider label='Volumen' disabled onValueChange={handleValueChange} />,
    );
    const input = screen.getByLabelText('Volumen');
    expect(input).toBeDisabled();
    fireEvent.change(input, { target: { value: '50' } });
    expect(handleValueChange).not.toHaveBeenCalled();
  });

  test('aplica id y className personalizados', () => {
    let wrapper: HTMLDivElement | null = null;
    render(
      <Slider
        id='custom-slider'
        label='Custom'
        className='custom-class'
        ref={(el) => {
          wrapper = el;
        }}
      />,
    );
    expect(screen.getByLabelText('Custom')).toHaveAttribute(
      'id',
      'custom-slider',
    );
    expect(wrapper).not.toBeNull();
    expect(wrapper).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento contenedor', () => {
    const ref = vi.fn();
    render(<Slider label='Con ref' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
