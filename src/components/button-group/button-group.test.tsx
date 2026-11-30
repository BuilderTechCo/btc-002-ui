import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ButtonGroup from './button-group';
import { Button } from '../button';

const orientations = ['horizontal', 'vertical'] as const;

describe('buttonGroup', () => {
  test('renderiza un contenedor con role group y N botones', () => {
    render(
      <ButtonGroup aria-label='Acciones'>
        <Button>Uno</Button>
        <Button>Dos</Button>
        <Button>Tres</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole('group', { name: 'Acciones' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  test('los botones van unidos: border y radius en el padre, hijos cuadrados, sin gap', () => {
    render(
      <ButtonGroup aria-label='Acciones'>
        <Button>Uno</Button>
        <Button>Dos</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Acciones' });
    // El contenedor padre lleva el border y el radius
    expect(group).toHaveClass(
      'border',
      'border-btc-border-default',
      'rounded-btc-md',
      'overflow-hidden',
    );
    // Los hijos quedan cuadrados y sin separación
    expect(group).toHaveClass('[&>*]:[border-radius:0]');
    expect(group).not.toHaveClass('gap-btc-2');
  });

  describe.each(orientations)('orientation=%s', (orientation) => {
    test('aplica las clases de la orientación', () => {
      const { unmount } = render(
        <ButtonGroup orientation={orientation} aria-label='Grupo'>
          <Button>Uno</Button>
          <Button>Dos</Button>
        </ButtonGroup>,
      );
      const group = screen.getByRole('group', { name: 'Grupo' });
      if (orientation === 'horizontal') {
        expect(group).toHaveClass('flex-row', 'divide-x');
        expect(group).not.toHaveClass('flex-col');
      } else {
        expect(group).toHaveClass(
          'flex-col',
          'items-stretch',
          'divide-y',
          '[&>*]:w-full',
        );
        expect(group).not.toHaveClass('divide-x');
      }
      // Separadores con el token de borde
      expect(group).toHaveClass('divide-btc-border-default');
      unmount();
    });
  });

  test('funciona con cualquier cantidad de botones', () => {
    render(
      <ButtonGroup aria-label='Larga'>
        <Button>A</Button>
        <Button>B</Button>
        <Button>C</Button>
        <Button>D</Button>
        <Button>E</Button>
        <Button>F</Button>
      </ButtonGroup>,
    );
    expect(screen.getAllByRole('button')).toHaveLength(6);
    expect(screen.getByRole('group', { name: 'Larga' })).toHaveClass(
      'divide-x',
      'divide-btc-border-default',
    );
  });

  test('anillo de foco exterior del grupo vía focus-within', () => {
    render(
      <ButtonGroup aria-label='Acciones'>
        <Button>Uno</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Acciones' });
    expect(group).toHaveClass(
      'focus-within:ring-2',
      'focus-within:ring-btc-border-focus',
    );
  });

  test('aplica className personalizado', () => {
    render(
      <ButtonGroup className='custom-class' aria-label='Con clase'>
        <Button>Uno</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole('group', { name: 'Con clase' })).toHaveClass(
      'custom-class',
    );
  });

  test('acepta props nativas del div contenedor', () => {
    render(
      <ButtonGroup data-chapter='toolbar' aria-label='Toolbar'>
        <Button>Uno</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Toolbar' });
    expect(group).toHaveAttribute('data-chapter', 'toolbar');
  });

  test('forwardRef: expone la ref al contenedor', () => {
    const ref = vi.fn();
    render(
      <ButtonGroup ref={ref} aria-label='Con ref'>
        <Button>Uno</Button>
      </ButtonGroup>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
