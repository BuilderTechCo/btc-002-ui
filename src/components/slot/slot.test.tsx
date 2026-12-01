import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Slot from './slot';

describe('slot', () => {
  test('renderiza el contenido cuando hay children', () => {
    render(
      <Slot>
        <span>Contenido hijo</span>
      </Slot>,
    );
    expect(screen.getByText('Contenido hijo')).toBeInTheDocument();
  });

  test('renderiza un div por defecto', () => {
    const ref = vi.fn();
    render(
      <Slot ref={ref} title='slot-root'>
        <span>Contenido</span>
      </Slot>,
    );
    expect(screen.getByTitle('slot-root')).toBeInTheDocument();
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('renderiza como sección cuando as=section', () => {
    render(
      <Slot as='section' aria-label='Sección de prueba'>
        <span>Contenido de sección</span>
      </Slot>,
    );
    expect(
      screen.getByRole('region', { name: /sección de prueba/i }),
    ).toBeInTheDocument();
  });

  test('aplica props adicionales al elemento generado', () => {
    render(
      <Slot id='custom-id' data-test='value' title='slot-root-props'>
        <span>Contenido</span>
      </Slot>,
    );
    const wrapper = screen.getByTitle('slot-root-props');
    expect(wrapper).toHaveAttribute('data-test', 'value');
    expect(wrapper).toHaveAttribute('id', 'custom-id');
  });

  test('aplica className personalizado al elemento generado', () => {
    render(
      <Slot className='custom-class' title='slot-root-class'>
        <span>Contenido</span>
      </Slot>,
    );
    expect(screen.getByTitle('slot-root-class')).toHaveClass('custom-class');
  });

  test('renderiza varios children', () => {
    render(
      <Slot>
        <span>Hijo 1</span>
        <span>Hijo 2</span>
        <span>Hijo 3</span>
      </Slot>,
    );
    expect(screen.getByText('Hijo 1')).toBeInTheDocument();
    expect(screen.getByText('Hijo 2')).toBeInTheDocument();
    expect(screen.getByText('Hijo 3')).toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento div', () => {
    const ref = vi.fn();
    render(
      <Slot ref={ref}>
        <span>Contenido</span>
      </Slot>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
