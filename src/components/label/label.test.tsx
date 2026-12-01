import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Label from './label';
import type { LabelProps } from './label.types';

const sizes = ['sm', 'md', 'lg'] as const;

describe('label', () => {
  test('renderiza con props por defecto', () => {
    render(<Label title='label-root'>Correo electrónico</Label>);
    const root = screen.getByTitle('label-root');
    expect(root).toBeInTheDocument();
    expect(root).toHaveClass('text-btc-text-primary');
    expect(root).toHaveClass('text-btc-control');
  });

  test('aplica htmlFor', () => {
    render(
      <Label htmlFor='input-id' title='label-root'>
        Campo
      </Label>,
    );
    expect(screen.getByTitle('label-root')).toHaveAttribute('for', 'input-id');
  });

  test('required renderiza el asterisco decorativo', () => {
    render(<Label required>Campo requerido</Label>);
    const asterisk = screen.getByText('*');
    expect(asterisk).toBeInTheDocument();
    expect(asterisk).toHaveAttribute('aria-hidden', 'true');
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la tipografía del tamaño', () => {
      const { unmount } = render(
        <Label size={size} title='label-root'>
          Etiqueta
        </Label>,
      );
      const root = screen.getByTitle('label-root');
      expect(root).toBeInTheDocument();
      if (size === 'sm') expect(root).toHaveClass('text-btc-caption');
      if (size === 'md') expect(root).toHaveClass('text-btc-control');
      if (size === 'lg') expect(root).toHaveClass('text-btc-body');
      unmount();
    });
  });

  test('hint renderiza el texto de apoyo', () => {
    render(<Label hint='Mínimo 8 caracteres'>Contraseña</Label>);
    const hint = screen.getByText('Mínimo 8 caracteres');
    expect(hint).toBeInTheDocument();
    expect(hint).toHaveClass('text-btc-text-secondary');
  });

  test('invalid aplica el color de error', () => {
    render(
      <Label invalid title='label-root'>
        Correo electrónico
      </Label>,
    );
    expect(screen.getByTitle('label-root')).toHaveClass('text-btc-error');
  });

  test('hint se oculta cuando invalid es true', () => {
    render(
      <Label invalid hint='Texto de apoyo'>
        Correo electrónico
      </Label>,
    );
    expect(screen.queryByText('Texto de apoyo')).not.toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento label', () => {
    const ref = vi.fn();
    render(<Label ref={ref}>Ref</Label>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLLabelElement));
  });

  test('aplica className personalizado', () => {
    render(
      <Label className='custom-class' title='label-root'>
        Custom
      </Label>,
    );
    expect(screen.getByTitle('label-root')).toHaveClass('custom-class');
  });

  test('acepta props nativas del label', () => {
    const props: LabelProps = {
      id: 'mi-label',
      title: 'label-root',
      children: 'Con id',
    };
    render(<Label {...props} />);
    expect(screen.getByTitle('label-root')).toHaveAttribute('id', 'mi-label');
  });

  test('renderiza varios children', () => {
    render(
      <Label>
        <span>Hijo 1</span>
        <span>Hijo 2</span>
      </Label>,
    );
    expect(screen.getByText('Hijo 1')).toBeInTheDocument();
    expect(screen.getByText('Hijo 2')).toBeInTheDocument();
  });
});
