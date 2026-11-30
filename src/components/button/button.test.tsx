import { describe, expect, vi, test } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './button';
import type { ButtonProps } from './button.types';

const tones = [
  'brand',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
] as const;
const emphases = ['strong', 'soft', 'outline', 'quiet'] as const;
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

/** Clase de fondo sólida que identifica cada tone en emphasis="strong" */
const strongBgByTone: Record<(typeof tones)[number], string> = {
  brand: 'bg-btc-action-primary',
  neutral: 'bg-btc-raised',
  success: 'bg-btc-success',
  warning: 'bg-btc-warning',
  danger: 'bg-btc-error',
  info: 'bg-btc-info',
};

describe('button', () => {
  test('renderiza con props por defecto (tone brand, emphasis strong)', () => {
    render(<Button>Guardar</Button>);
    const btn = screen.getByRole('button', { name: 'Guardar' });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
    expect(btn).toHaveClass(strongBgByTone.brand);
  });

  describe.each(tones)('tone=%s', (tone) => {
    test('aplica las clases del tone con emphasis strong', () => {
      const { unmount } = render(<Button tone={tone}>{tone}</Button>);
      expect(screen.getByRole('button')).toHaveClass(strongBgByTone[tone]);
      unmount();
    });
  });

  describe.each(emphases)('emphasis=%s', (emphasis) => {
    test('aplica el peso visual correcto', () => {
      const { unmount } = render(
        <Button emphasis={emphasis}>{emphasis}</Button>,
      );
      const btn = screen.getByRole('button');
      if (emphasis === 'strong')
        expect(btn).toHaveClass('bg-btc-action-primary');
      if (emphasis === 'soft') expect(btn.className).toContain('bg-btc-');
      if (emphasis === 'outline') {
        expect(btn).toHaveClass('border');
        expect(btn).toHaveClass('bg-transparent');
      }
      if (emphasis === 'quiet') expect(btn).toHaveClass('bg-transparent');
      unmount();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      const { unmount } = render(<Button size={size}>{size}</Button>);
      expect(screen.getByRole('button')).toHaveClass(`h-btc-btn-${size}`);
      unmount();
    });
  });

  test('loading: deshabilita, aplica aria-busy y bloquea onClick', () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Guardar cambios
      </Button>,
    );
    const btn = screen.getByRole('button', { name: /guardar cambios/i });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  test('sin loading no aplica aria-busy', () => {
    render(<Button>Enviar</Button>);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy');
  });

  test('disabled: deshabilita y no dispara onClick', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Eliminar
      </Button>,
    );
    const btn = screen.getByRole('button', { name: /eliminar/i });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  test('iconStart renderiza un svg decorativo al inicio', () => {
    render(<Button iconStart='plus'>Añadir</Button>);
    const btn = screen.getByRole('button', { name: 'Añadir' });
    // El icono es svg decorativo sin rol: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const svgs = btn.querySelectorAll('svg');
    expect(svgs).toHaveLength(1);
    expect(svgs[0]).toHaveAttribute('aria-hidden', 'true');
  });

  test('iconEnd renderiza un svg decorativo al final', () => {
    render(<Button iconEnd='chevronRight'>Continuar</Button>);
    const btn = screen.getByRole('button', { name: 'Continuar' });
    // El icono es svg decorativo sin rol: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const svgs = btn.querySelectorAll('svg');
    expect(svgs).toHaveLength(1);
  });

  test('iconStart e iconEnd conviven', () => {
    render(
      <Button iconStart='plus' iconEnd='chevronRight'>
        Usuario
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Usuario' });
    // El icono es svg decorativo sin rol: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    expect(btn.querySelectorAll('svg')).toHaveLength(2);
  });

  test('loading sustituye los iconos por el spinner', () => {
    render(
      <Button loading iconStart='plus'>
        Enviando
      </Button>,
    );
    const btn = screen.getByRole('button', { name: /enviando/i });
    // El spinner es svg decorativo: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const svgs = btn.querySelectorAll('svg');
    expect(svgs).toHaveLength(1);
    expect(svgs[0]).toHaveAttribute('aria-hidden', 'true');
  });

  test('fullWidth aplica w-full', () => {
    render(<Button fullWidth>Ancho completo</Button>);
    expect(screen.getByRole('button')).toHaveClass('w-full');
  });

  test('onClick dispara al hacer clic', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Clic</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  test('aplica className personalizado', () => {
    render(<Button className='custom-class'>Custom</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  test('acepta aria-label como nombre accesible', () => {
    render(<Button aria-label='Etiqueta accesible'>Icono</Button>);
    expect(
      screen.getByRole('button', { name: /etiqueta accesible/i }),
    ).toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento botón', () => {
    const ref = vi.fn();
    render(<Button ref={ref}>Ref</Button>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  test('acepta props nativas del botón', () => {
    const props: ButtonProps = { form: 'mi-form' };
    render(<Button {...props}>Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('form', 'mi-form');
  });
});
