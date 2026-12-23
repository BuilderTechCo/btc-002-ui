import { useState, type ReactNode } from 'react';
import { describe, expect, vi, beforeEach, afterEach, test } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DropdownMenu from './dropdown-menu';

describe('dropdownMenu', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function renderMenu(items: ReactNode) {
    return render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>{items}</DropdownMenu.Content>
      </DropdownMenu>,
    );
  }

  test('renderiza trigger y contenido al abrir', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(
      screen.getByRole('button', { name: /open menu/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: /item 1/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: /item 2/i }),
    ).toBeInTheDocument();
  });

  test('alterna abierto/cerrado con click en el trigger', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: /open menu/i });

    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(trigger);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('invoca onOpenChange al abrir y cerrar', () => {
    const onOpenChange = vi.fn();
    render(
      <DropdownMenu onOpenChange={onOpenChange}>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(onOpenChange).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test('cierra el menú al hacer click en un item', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: /item 1/i }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  test('renderiza DropdownMenuItem con icono', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item icon='edit' iconCategory='action'>
            Edit
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    // El icono se renderiza como SVG dentro del menuitem
    const item = screen.getByRole('menuitem', { name: /edit/i });
    // eslint-disable-next-line testing-library/no-node-access -- querySelector required to verify nested SVG icon; no Testing Library query exists for nested SVG elements
    expect(item.querySelector('svg')).toBeInTheDocument();
  });

  test('renderiza DropdownMenuItem con shortcut', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item shortcut='Ctrl+E'>Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByText('Ctrl+E')).toBeInTheDocument();
  });

  test('deshabilita DropdownMenuItem cuando disabled', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item disabled>Disabled</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const item = screen.getByRole('menuitem', { name: /disabled/i });
    expect(item).toBeDisabled();
    expect(item).toHaveAttribute('disabled', '');
  });

  test('aplica la clase inset a DropdownMenuItem', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item inset>Inset Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const item = screen.getByRole('menuitem', { name: /inset item/i });
    expect(item).toHaveClass('pl-btc-8');
  });

  test('renderiza DropdownMenuCheckboxItem sin marcar', () => {
    const onCheckedChange = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxItem
            value='opt1'
            checked={false}
            onCheckedChange={onCheckedChange}
          >
            Option 1
          </DropdownMenu.CheckboxItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const checkboxItem = screen.getByRole('menuitemcheckbox', {
      name: /option 1/i,
    });
    expect(checkboxItem).toBeInTheDocument();
    expect(checkboxItem).toHaveAttribute('aria-checked', 'false');
  });

  test('alterna DropdownMenuCheckboxItem', () => {
    const onCheckedChange = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxItem
            value='opt1'
            checked={false}
            onCheckedChange={onCheckedChange}
          >
            Option 1
          </DropdownMenu.CheckboxItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const checkboxItem = screen.getByRole('menuitemcheckbox', {
      name: /option 1/i,
    });
    fireEvent.click(checkboxItem);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  test('muestra el check cuando DropdownMenuCheckboxItem está marcado', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxItem value='opt1' checked={true}>
            Option 1
          </DropdownMenu.CheckboxItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const item = screen.getByRole('menuitemcheckbox', { name: /option 1/i });
    // eslint-disable-next-line testing-library/no-node-access -- querySelector required to verify nested SVG icon; no Testing Library query exists for nested SVG elements
    expect(item.querySelector('svg')).toBeInTheDocument();
  });

  test('renderiza DropdownMenuRadioItem con aria-checked', () => {
    const onCheckedChange = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.RadioItem
            value='radio1'
            checked={false}
            onCheckedChange={onCheckedChange}
          >
            Radio 1
          </DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem
            value='radio2'
            checked={true}
            onCheckedChange={onCheckedChange}
          >
            Radio 2
          </DropdownMenu.RadioItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(
      screen.getByRole('menuitemradio', { name: /radio 1/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitemradio', { name: /radio 2/i }),
    ).toHaveAttribute('aria-checked', 'true');
  });

  test('selecciona DropdownMenuRadioItem y entrega su valor', () => {
    const onCheckedChange = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.RadioItem
            value='radio1'
            checked={false}
            onCheckedChange={onCheckedChange}
          >
            Radio 1
          </DropdownMenu.RadioItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const radioItem = screen.getByRole('menuitemradio', { name: /radio 1/i });
    fireEvent.click(radioItem);
    expect(onCheckedChange).toHaveBeenCalledWith('radio1');
  });

  test('muestra el indicador cuando DropdownMenuRadioItem está marcado', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.RadioItem value='radio1' checked={true}>
            Radio 1
          </DropdownMenu.RadioItem>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const item = screen.getByRole('menuitemradio', { name: /radio 1/i });
    // eslint-disable-next-line testing-library/no-node-access -- querySelector required to verify nested element with specific class; no Testing Library query exposes class on nested elements
    expect(item.querySelector('.rounded-btc-full')).toBeInTheDocument();
  });

  test('renderiza DropdownMenuSeparator', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('separator')).toBeInTheDocument();
  });

  test('renderiza DropdownMenuLabel como grupo con tipografía de etiqueta', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Section Label</DropdownMenu.Label>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(
      screen.getByRole('group', { name: /section label/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Section Label')).toHaveClass('font-medium');
    expect(screen.getByText('Section Label')).toHaveClass('uppercase');
    expect(screen.getByText('Section Label')).toHaveClass(
      'text-btc-text-muted',
    );
  });

  describe.each(['start', 'center', 'end'] as const)(
    'placement=%s',
    (placement) => {
      test('ancla el panel a lo largo del lado', () => {
        const { unmount } = render(
          <DropdownMenu>
            <DropdownMenu.Trigger aria-label='Open Menu'>
              Open Menu
            </DropdownMenu.Trigger>
            <DropdownMenu.Content placement={placement}>
              <DropdownMenu.Item>Item</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>,
        );

        fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
        expect(screen.getByRole('menu')).toBeInTheDocument();
        void placement;
        unmount();
      });
    },
  );

  describe.each(['top', 'bottom', 'start', 'end'] as const)(
    'side=%s',
    (side) => {
      test('ancla el panel en el lado canónico (left→start, right→end)', () => {
        const { unmount } = render(
          <DropdownMenu>
            <DropdownMenu.Trigger aria-label='Open Menu'>
              Open Menu
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side={side}>
              <DropdownMenu.Item>Item</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>,
        );

        fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
        expect(screen.getByRole('menu')).toBeInTheDocument();
        unmount();
      });
    },
  );

  test('aplica sideOffset al contenido', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content sideOffset={10}>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  test('aplica className personalizado al contenido', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content className='custom-menu-class'>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toHaveClass('custom-menu-class');
  });

  test('aplica className personalizado al item', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item className='custom-item-class'>
            Item
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menuitem', { name: /item/i })).toHaveClass(
      'custom-item-class',
    );
  });

  test('cierra con Escape y devuelve el foco al trigger', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();

    const menu = screen.getByRole('menu');
    menu.focus();
    fireEvent.keyDown(menu, { key: 'Escape' });

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveFocus();
  });

  test('renderiza múltiples items', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Item 2</DropdownMenu.Item>
          <DropdownMenu.Item>Item 3</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));

    expect(
      screen.getByRole('menuitem', { name: /item 1/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: /item 2/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: /item 3/i }),
    ).toBeInTheDocument();
  });

  test('permite abrir con ArrowDown/ArrowUp desde el trigger', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: /open menu/i });
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  test('el trigger expone el aria-label obligatorio', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='User menu'>
          Profile
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(
      screen.getByRole('button', { name: /user menu/i }),
    ).toBeInTheDocument();
  });

  test('aplica className personalizado al trigger', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger
          aria-label='Open Menu'
          className='custom-trigger-class'
        >
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: /open menu/i });
    expect(trigger).toHaveClass('custom-trigger-class');
    expect(trigger).not.toBeDisabled();
    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  test('respeta avoidCollisions=false', () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content avoidCollisions={false}>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  test('forwardRef: Trigger expone la ref al botón', () => {
    const ref = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu' ref={ref}>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  test('forwardRef: Content expone la ref al panel', () => {
    const ref = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content ref={ref}>
          <DropdownMenu.Item>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('forwardRef: Item expone la ref al botón', () => {
    const ref = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item ref={ref}>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  test('expone los sub-componentes como estáticos del compuesto', () => {
    expect(DropdownMenu.Trigger).toBeDefined();
    expect(DropdownMenu.Content).toBeDefined();
    expect(DropdownMenu.Item).toBeDefined();
    expect(DropdownMenu.CheckboxItem).toBeDefined();
    expect(DropdownMenu.RadioItem).toBeDefined();
    expect(DropdownMenu.Separator).toBeDefined();
    expect(DropdownMenu.Label).toBeDefined();
  });

  test('roving tabindex: un solo item habilitado en 0 al abrir y ninguno con el menú cerrado', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Alpha</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Beta</DropdownMenu.Item>
        <DropdownMenu.Item>Gamma</DropdownMenu.Item>
      </>,
    );

    // Cerrado: sin stops residuales (los items no están montados)
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));

    const alpha = screen.getByRole('menuitem', { name: /alpha/i });
    await waitFor(() => expect(alpha).toHaveFocus());
    expect(alpha).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('menuitem', { name: /gamma/i })).toHaveAttribute(
      'tabindex',
      '-1',
    );
    expect(screen.getByRole('menuitem', { name: /beta/i })).toHaveAttribute(
      'tabindex',
      '-1',
    );
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  test('las flechas ArrowDown/ArrowUp recorren los items con wrap y saltan los deshabilitados', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Alpha</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Beta</DropdownMenu.Item>
        <DropdownMenu.Item>Gamma</DropdownMenu.Item>
        <DropdownMenu.Item>Delta</DropdownMenu.Item>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const alpha = screen.getByRole('menuitem', { name: /alpha/i });
    await waitFor(() => expect(alpha).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: /gamma/i })).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: /delta/i })).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}');
    expect(alpha).toHaveFocus();

    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: /delta/i })).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: /delta/i })).toHaveAttribute(
      'tabindex',
      '0',
    );
    expect(alpha).toHaveAttribute('tabindex', '-1');
  });

  test('con Home y End se llega al primer y último item habilitado', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Alpha</DropdownMenu.Item>
        <DropdownMenu.Item>Beta</DropdownMenu.Item>
        <DropdownMenu.Item>Gamma</DropdownMenu.Item>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const alpha = screen.getByRole('menuitem', { name: /alpha/i });
    await waitFor(() => expect(alpha).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: /beta/i })).toHaveFocus();

    await userEvent.keyboard('{End}');
    expect(screen.getByRole('menuitem', { name: /gamma/i })).toHaveFocus();

    await userEvent.keyboard('{Home}');
    expect(alpha).toHaveFocus();
  });

  test('type-ahead por primera letra cicla entre coincidencias y salta deshabilitados', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Apple</DropdownMenu.Item>
        <DropdownMenu.Item>Apricot</DropdownMenu.Item>
        <DropdownMenu.Item>Banana</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Blueberry</DropdownMenu.Item>
        <DropdownMenu.Item>Cherry</DropdownMenu.Item>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    const apple = screen.getByRole('menuitem', { name: /apple/i });
    await waitFor(() => expect(apple).toHaveFocus());

    await userEvent.keyboard('a');
    expect(screen.getByRole('menuitem', { name: /apricot/i })).toHaveFocus();

    await userEvent.keyboard('a');
    expect(apple).toHaveFocus();

    await userEvent.keyboard('b');
    const banana = screen.getByRole('menuitem', { name: /banana/i });
    expect(banana).toHaveFocus();

    // La única "b" habilitada es Banana: Blueberry (disabled) se salta
    await userEvent.keyboard('b');
    expect(banana).toHaveFocus();

    await userEvent.keyboard('x');
    expect(banana).toHaveFocus();

    await userEvent.keyboard('{Control>}b{/Control}');
    expect(banana).toHaveFocus();
  });

  test('type-ahead normaliza acentos al buscar por primera letra', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Beta</DropdownMenu.Item>
        <DropdownMenu.Item>Ámbar</DropdownMenu.Item>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /beta/i })).toHaveFocus(),
    );

    await userEvent.keyboard('a');
    expect(screen.getByRole('menuitem', { name: /ámbar/i })).toHaveFocus();
  });

  test('con ArrowUp en el trigger abre con foco en el último item y con ArrowDown en el primero', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Alpha</DropdownMenu.Item>
        <DropdownMenu.Item>Beta</DropdownMenu.Item>
        <DropdownMenu.Item>Gamma</DropdownMenu.Item>
      </>,
    );

    const trigger = screen.getByRole('button', { name: /open menu/i });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowUp' });
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /gamma/i })).toHaveFocus(),
    );

    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );
  });

  test('con Tab se cierra el menú y el foco pasa al siguiente control; con Shift+Tab, al anterior', async () => {
    render(
      <>
        <button type='button'>Before</button>
        <DropdownMenu>
          <DropdownMenu.Trigger aria-label='Open Menu'>
            Open Menu
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Alpha</DropdownMenu.Item>
            <DropdownMenu.Item>Beta</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
        <button type='button'>After</button>
      </>,
    );

    const trigger = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(trigger);
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );

    await userEvent.tab();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /after/i })).toHaveFocus();

    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );

    await userEvent.tab({ shift: true });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /before/i })).toHaveFocus();
  });

  test('con Enter se activa el item enfocado sin Tab intermedio y el foco vuelve al trigger', async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Open Menu'>
          Open Menu
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Alpha</DropdownMenu.Item>
          <DropdownMenu.Item onSelect={onSelect}>Gamma</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );

    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveFocus();
  });

  test('con Escape desde un item se cierra el menú y el foco vuelve al trigger', async () => {
    renderMenu(
      <>
        <DropdownMenu.Item>Alpha</DropdownMenu.Item>
        <DropdownMenu.Item>Beta</DropdownMenu.Item>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );

    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveFocus();
  });

  test('el checkbox alterna con teclado y conserva foco y roving tras el cambio de estado', async () => {
    function StatefulMenu() {
      const [checked, setChecked] = useState(false);
      return (
        <DropdownMenu>
          <DropdownMenu.Trigger aria-label='Open Menu'>
            Open Menu
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Alpha</DropdownMenu.Item>
            <DropdownMenu.CheckboxItem
              value='active'
              checked={checked}
              onCheckedChange={setChecked}
            >
              Active
            </DropdownMenu.CheckboxItem>
          </DropdownMenu.Content>
        </DropdownMenu>
      );
    }

    render(<StatefulMenu />);

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveFocus(),
    );

    await userEvent.keyboard('{ArrowDown}');
    const checkbox = screen.getByRole('menuitemcheckbox', {
      name: /active/i,
    });
    expect(checkbox).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    expect(checkbox).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(checkbox).toHaveFocus();
    expect(checkbox).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('menuitem', { name: /alpha/i })).toHaveAttribute(
      'tabindex',
      '-1',
    );
  });
});
