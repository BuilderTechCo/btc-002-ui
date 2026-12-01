import { describe, expect, test, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Drawer from './drawer';

// Los tests usan portal={false} para renderizar inline (la prop existe y está documentada)
describe('drawer', () => {
  test('no renderiza nada cuando está cerrado', () => {
    render(
      <Drawer open={false} onClose={() => undefined} portal={false}>
        Contenido
      </Drawer>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('renderiza role dialog con aria-modal cuando está abierto', () => {
    render(
      <Drawer
        open={true}
        onClose={() => undefined}
        portal={false}
        title='Filtros'
      >
        Contenido
      </Drawer>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('tabindex', '-1');
    expect(screen.getByText('Filtros')).toBeInTheDocument();
  });

  test('asocia el título vía aria-labelledby', () => {
    render(
      <Drawer
        open={true}
        onClose={() => undefined}
        portal={false}
        title='Filtros de búsqueda'
        description='Refina los resultados'
      >
        Contenido
      </Drawer>,
    );
    const dialog = screen.getByRole('dialog');
    const titleId = dialog.getAttribute('aria-labelledby') ?? '';
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.getElementById(titleId)).toHaveTextContent(
      'Filtros de búsqueda',
    );
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy();
  });

  test('cierra con Escape', () => {
    const handleClose = vi.fn();
    render(
      <Drawer open={true} onClose={handleClose} portal={false}>
        Contenido
      </Drawer>,
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  test('no cierra con Escape cuando closeOnEscape es false', () => {
    const handleClose = vi.fn();
    render(
      <Drawer
        open={true}
        onClose={handleClose}
        portal={false}
        closeOnEscape={false}
      >
        Contenido
      </Drawer>,
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).not.toHaveBeenCalled();
  });

  test('el click en el overlay cierra solo al pulsar el overlay', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <Drawer open={true} onClose={handleClose} portal={false} title='Filtros'>
        Contenido
      </Drawer>,
    );
    // El overlay es el contenedor fijo raíz
    // eslint-disable-next-line testing-library/no-node-access
    const overlay = container.firstElementChild as HTMLElement;
    fireEvent.click(overlay);
    expect(handleClose).toHaveBeenCalledTimes(1);

    // Click dentro del panel no cierra (no burbujea al overlay)
    handleClose.mockClear();
    fireEvent.click(screen.getByRole('region', { name: 'Filtros' }));
    expect(handleClose).not.toHaveBeenCalled();
  });

  test('el click en el overlay no cierra cuando closeOnOverlayClick es false', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <Drawer
        open={true}
        onClose={handleClose}
        portal={false}
        closeOnOverlayClick={false}
      >
        Contenido
      </Drawer>,
    );
    // eslint-disable-next-line testing-library/no-node-access
    fireEvent.click(container.firstElementChild as HTMLElement);
    expect(handleClose).not.toHaveBeenCalled();
  });

  test('el botón de cierre llama a onClose', () => {
    const handleClose = vi.fn();
    render(
      <Drawer open={true} onClose={handleClose} portal={false} title='Filtros'>
        Contenido
      </Drawer>,
    );
    fireEvent.click(screen.getByRole('button', { name: /cerrar panel/i }));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  describe.each([
    ['start', 'inset-y-0', 'left-0'],
    ['end', 'inset-y-0', 'right-0'],
    ['top', 'inset-x-0', 'top-0'],
    ['bottom', 'inset-x-0', 'bottom-0'],
  ] as const)('placement=%s', (placement, edgeClass, sideClass) => {
    test('aplica las clases de anclaje al panel', () => {
      render(
        <Drawer
          open={true}
          onClose={() => undefined}
          portal={false}
          placement={placement}
        >
          Contenido
        </Drawer>,
      );
      expect(screen.getByRole('dialog')).toHaveClass(edgeClass, sideClass);
    });
  });

  test('aplica placement y size al panel (mapeo left→start)', () => {
    const { container } = render(
      <Drawer
        open={true}
        onClose={() => undefined}
        portal={false}
        placement='start'
        size='sm'
      >
        Contenido
      </Drawer>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel).toHaveClass('inset-y-0', 'left-0', 'w-80');
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild as HTMLElement).toHaveClass(
      'bg-btc-app/95',
    );
  });

  test('los placements top/bottom usan clases de altura', () => {
    render(
      <Drawer
        open={true}
        onClose={() => undefined}
        portal={false}
        placement='bottom'
        size='lg'
      >
        Contenido
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toHaveClass('h-96');
  });

  describe.each(['sm', 'md', 'lg'] as const)('size=%s', (size) => {
    test('aplica el tamaño según el placement', () => {
      const expected = { sm: 'w-80', md: 'w-96', lg: 'max-w-lg' }[size];
      render(
        <Drawer
          open={true}
          onClose={() => undefined}
          portal={false}
          placement='end'
          size={size}
        >
          Contenido
        </Drawer>,
      );
      expect(screen.getByRole('dialog')).toHaveClass(expected);
    });
  });

  test('forwardRef: expone la ref al panel', () => {
    const ref = vi.fn();
    render(
      <Drawer open={true} onClose={() => undefined} portal={false} ref={ref}>
        Contenido
      </Drawer>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('enfoca el panel al abrirse', async () => {
    render(
      <Drawer open={true} onClose={() => undefined} portal={false}>
        Contenido
      </Drawer>,
    );
    await waitFor(() => {
      // eslint-disable-next-line testing-library/no-node-access
      expect(document.activeElement).toBe(screen.getByRole('dialog'));
    });
  });
});
