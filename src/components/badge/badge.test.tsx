import { describe, expect, vi, test } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Badge from './badge';
import type { BadgeProps } from './badge.types';

const tones = [
  'brand',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
] as const;
const emphases = ['strong', 'soft', 'outline'] as const;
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

describe('badge', () => {
  test('renderiza con props por defecto (tone neutral, emphasis strong)', () => {
    render(<Badge title='badge-root'>Activo</Badge>);
    const badge = screen.getByTitle('badge-root');
    expect(badge).toHaveClass(strongBgByTone.neutral);
    expect(badge).toHaveClass('rounded-btc-full');
  });

  describe.each(tones)('tone=%s', (tone) => {
    test('aplica las clases del tone con emphasis strong', () => {
      const { unmount } = render(
        <Badge tone={tone} title='badge-root'>
          {tone}
        </Badge>,
      );
      expect(screen.getByTitle('badge-root')).toHaveClass(strongBgByTone[tone]);
      unmount();
    });
  });

  describe.each(emphases)('emphasis=%s', (emphasis) => {
    test('aplica el peso visual correcto', () => {
      const { unmount } = render(
        <Badge emphasis={emphasis} title='badge-root'>
          {emphasis}
        </Badge>,
      );
      const badge = screen.getByTitle('badge-root');
      if (emphasis === 'strong') expect(badge).toHaveClass('bg-btc-raised');
      if (emphasis === 'soft') expect(badge!.className).toContain('bg-btc-');
      if (emphasis === 'outline') {
        expect(badge).toHaveClass('border');
        expect(badge).toHaveClass('bg-transparent');
      }
      unmount();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica el padding del tamaño', () => {
      const pxBySize: Record<(typeof sizes)[number], string> = {
        xs: 'px-btc-1',
        sm: 'px-btc-2',
        md: 'px-btc-2',
        lg: 'px-btc-3',
        xl: 'px-btc-4',
      };
      const { unmount } = render(
        <Badge size={size} title='badge-root'>
          {size}
        </Badge>,
      );
      expect(screen.getByTitle('badge-root')).toHaveClass(pxBySize[size]);
      unmount();
    });
  });

  test('renderiza icono decorativo cuando icon está presente', () => {
    render(
      <Badge icon='check' title='badge-root'>
        Con icono
      </Badge>,
    );
    const badge = screen.getByTitle('badge-root');
    // El icono es svg decorativo sin rol: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access -- querySelector required to verify nested SVG icon; no Testing Library query exists for nested SVG elements
    expect(badge.querySelector('svg')).toBeInTheDocument();
  });

  test('removable renderiza el botón de quitar con removeLabel', () => {
    render(
      <Badge removable onRemove={() => undefined} removeLabel='Quitar etiqueta'>
        Etiqueta
      </Badge>,
    );
    expect(
      screen.getByRole('button', { name: /quitar etiqueta/i }),
    ).toBeInTheDocument();
  });

  test('removeLabel por defecto es Eliminar', () => {
    render(
      <Badge removable onRemove={() => undefined}>
        Etiqueta
      </Badge>,
    );
    expect(
      screen.getByRole('button', { name: /eliminar/i }),
    ).toBeInTheDocument();
  });

  test('onRemove se dispara al hacer clic en el botón de quitar', () => {
    const onRemove = vi.fn();
    render(
      <Badge removable onRemove={onRemove}>
        Removible
      </Badge>,
    );
    fireEvent.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  test('el clic en quitar no propaga al badge', () => {
    const onRemove = vi.fn();
    const onClick = vi.fn();
    render(
      <Badge removable onRemove={onRemove} onClick={onClick}>
        Removible
      </Badge>,
    );
    fireEvent.click(screen.getByRole('button', { name: /eliminar/i }));
    expect(onRemove).toHaveBeenCalledOnce();
    expect(onClick).not.toHaveBeenCalled();
  });

  test('sin removable no renderiza botón de quitar', () => {
    render(<Badge>Sin quitar</Badge>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('aplica className personalizado', () => {
    render(
      <Badge className='custom-class' title='badge-root'>
        Custom
      </Badge>,
    );
    expect(screen.getByTitle('badge-root')).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento span', () => {
    const ref = vi.fn();
    render(<Badge ref={ref}>Ref</Badge>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSpanElement));
  });

  test('acepta props nativas del span', () => {
    const props: BadgeProps = {
      title: 'Más información',
      children: 'Tooltip',
    };
    render(<Badge {...props} />);
    expect(screen.getByTitle('Más información')).toHaveAttribute(
      'title',
      'Más información',
    );
  });
});
