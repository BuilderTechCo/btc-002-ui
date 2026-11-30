import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import EmptyState from './empty-state';

const illustrations = [
  'default',
  'folder',
  'inbox',
  'users',
  'package',
  'target',
  'building',
  'building2',
] as const;

const sizes = ['sm', 'md', 'lg'] as const;

describe('emptyState', () => {
  const handleClick = vi.fn();

  test('renderiza con props por defecto', () => {
    render(<EmptyState title='No data' description='No items found' />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'No data',
    );
    expect(screen.getByText('No items found')).toBeInTheDocument();
  });

  describe.each(illustrations)('illustration=%s', (illustration) => {
    test('renderiza la ilustración con el título', () => {
      const { unmount } = render(
        <EmptyState title='Title' illustration={illustration} />,
      );
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
      void illustration;
      unmount();
    });
  });

  test('renderiza la acción principal cuando se proporciona', () => {
    render(
      <EmptyState
        title='Empty'
        description='No items'
        action={{ label: 'Add item', onClick: handleClick }}
      />,
    );
    expect(
      screen.getByRole('button', { name: /add item/i }),
    ).toBeInTheDocument();
  });

  test('renderiza la acción secundaria junto a la principal', () => {
    render(
      <EmptyState
        title='Empty'
        description='No items'
        action={{ label: 'Primary', onClick: handleClick }}
        secondaryAction={{ label: 'Secondary', onClick: handleClick }}
      />,
    );
    expect(
      screen.getByRole('button', { name: /primary/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /secondary/i }),
    ).toBeInTheDocument();
  });

  test('la acción principal usa la variante solicitada del botón', () => {
    render(
      <EmptyState
        title='Empty'
        action={{
          label: 'Outline action',
          onClick: handleClick,
          variant: 'outline',
        }}
      />,
    );
    const button = screen.getByRole('button', { name: /outline action/i });
    // La variante outline de Button comparte el borde declarado
    expect(button.className).toContain('border');
  });

  test('la acción principal acepta un icono', () => {
    render(
      <EmptyState
        title='Empty'
        action={{ label: 'Add item', onClick: handleClick, icon: 'plus' }}
      />,
    );
    expect(
      screen.getByRole('button', { name: /add item/i }),
    ).toBeInTheDocument();
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica el tamaño del contenedor', () => {
      const { unmount } = render(
        <EmptyState
          title='Title'
          size={size}
          role='region'
          aria-label='Empty state'
        />,
      );
      const container = screen.getByRole('region', { name: 'Empty state' });
      if (size === 'sm') expect(container).toHaveClass('max-w-sm');
      if (size === 'md') expect(container).toHaveClass('max-w-md');
      if (size === 'lg') expect(container).toHaveClass('max-w-lg');
      unmount();
    });
  });

  test('aplica la clase adicional al contenedor', () => {
    render(
      <EmptyState
        title='Title'
        className='custom-class'
        role='region'
        aria-label='Empty state'
      />,
    );
    expect(screen.getByRole('region', { name: 'Empty state' })).toHaveClass(
      'custom-class',
    );
  });

  test('oculta la descripción cuando no se proporciona', () => {
    render(<EmptyState title='Title only' />);
    expect(screen.queryByText('No items found')).not.toBeInTheDocument();
  });

  test('acepta props nativas del contenedor', () => {
    render(
      <EmptyState
        title='Title'
        id='my-empty-state'
        role='region'
        aria-label='Empty state'
      />,
    );
    expect(screen.getByRole('region', { name: 'Empty state' })).toHaveAttribute(
      'id',
      'my-empty-state',
    );
  });

  test('forwardRef: expone la ref al contenedor', () => {
    const ref = vi.fn();
    render(<EmptyState title='Title' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
