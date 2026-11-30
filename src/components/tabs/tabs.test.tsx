import { describe, expect, vi, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Tabs from './tabs';

function setupControlled(onValueChange?: (value: string) => void) {
  return render(
    <Tabs defaultValue='cuentas' onValueChange={onValueChange}>
      <Tabs.List aria-label='Secciones de la cuenta'>
        <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
        <Tabs.Tab value='facturas'>Facturas</Tabs.Tab>
        <Tabs.Tab value='ajustes'>Ajustes</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='cuentas'>Contenido de cuentas</Tabs.Panel>
      <Tabs.Panel value='facturas'>Contenido de facturas</Tabs.Panel>
      <Tabs.Panel value='ajustes'>Contenido de ajustes</Tabs.Panel>
    </Tabs>,
  );
}

/** Los paneles ocultos pierden el nombre accesible computado (hidden):
 * se identifican por la relación aria-labelledby ↔ id de la pestaña. */
function panelDe(nombre: string) {
  return screen
    .getAllByRole('tabpanel', { hidden: true })
    .find((p) => p.getAttribute('aria-labelledby')?.endsWith(`tab-${nombre}`));
}

describe('tabs', () => {
  test('renderiza roles tablist, tab y tabpanel con aria-label', () => {
    setupControlled();
    expect(
      screen.getByRole('tablist', { name: 'Secciones de la cuenta' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(3);
    // Los paneles ocultos se consultan con hidden: true
    expect(screen.getAllByRole('tabpanel', { hidden: true })).toHaveLength(3);
  });

  test('selecciona la pestaña por defecto y oculta el resto', () => {
    setupControlled();
    const activa = screen.getByRole('tab', { name: 'Cuentas' });
    expect(activa).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Cuentas' })).toBeVisible();
    const facturas = panelDe('facturas');
    expect(facturas).not.toBeUndefined();
    expect(facturas).toHaveAttribute('hidden');
    // Roving tabindex: activa 0, resto -1
    expect(activa).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Facturas' })).toHaveAttribute(
      'tabindex',
      '-1',
    );
  });

  test('el click cambia la pestaña activa y muestra su panel', () => {
    const onValueChange = vi.fn();
    setupControlled(onValueChange);
    fireEvent.click(screen.getByRole('tab', { name: 'Facturas' }));
    expect(onValueChange).toHaveBeenCalledWith('facturas');
    expect(screen.getByRole('tab', { name: 'Facturas' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tabpanel', { name: 'Facturas' })).toBeVisible();
    expect(panelDe('cuentas')).toHaveAttribute('hidden');
  });

  test('asocia cada pestaña con su panel vía ids ARIA', () => {
    setupControlled();
    const tab = screen.getByRole('tab', { name: 'Facturas' });
    const panel = screen
      .getAllByRole('tabpanel', { hidden: true })
      .find(
        (p) => p.getAttribute('aria-labelledby') === tab.getAttribute('id'),
      );
    expect(panel).not.toBeUndefined();
    expect(panel).toHaveAttribute(
      'id',
      tab.getAttribute('aria-controls') ?? '',
    );
  });

  test('el teclado mueve foco y selección: ArrowRight, Home y End', () => {
    setupControlled();
    const primera = screen.getByRole('tab', { name: 'Cuentas' });
    primera.focus();
    expect(primera).toHaveFocus();

    fireEvent.keyDown(primera, { key: 'ArrowRight' });
    const siguiente = screen.getByRole('tab', { name: 'Facturas' });
    expect(siguiente).toHaveFocus();
    expect(siguiente).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Facturas' })).toBeVisible();

    fireEvent.keyDown(siguiente, { key: 'End' });
    const ultima = screen.getByRole('tab', { name: 'Ajustes' });
    expect(ultima).toHaveFocus();
    expect(ultima).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(ultima, { key: 'Home' });
    expect(primera).toHaveFocus();
    expect(primera).toHaveAttribute('aria-selected', 'true');
  });

  test('en vertical, ArrowDown y ArrowUp navegan entre pestañas', () => {
    render(
      <Tabs defaultValue='cuentas' orientation='vertical'>
        <Tabs.List aria-label='Secciones verticales'>
          <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
          <Tabs.Tab value='facturas'>Facturas</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value='cuentas'>Contenido de cuentas</Tabs.Panel>
        <Tabs.Panel value='facturas'>Contenido de facturas</Tabs.Panel>
      </Tabs>,
    );
    const lista = screen.getByRole('tablist');
    expect(lista).toHaveAttribute('aria-orientation', 'vertical');
    expect(lista).toHaveClass('flex-col', 'items-stretch');

    const inicial = screen.getByRole('tab', { name: 'Cuentas' });
    inicial.focus();
    fireEvent.keyDown(inicial, { key: 'ArrowDown' });
    expect(screen.getByRole('tab', { name: 'Facturas' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Facturas' }), {
      key: 'ArrowUp',
    });
    expect(inicial).toHaveFocus();
  });

  test('excluye pestañas deshabilitadas de la navegación por teclado', () => {
    render(
      <Tabs defaultValue='cuentas'>
        <Tabs.List aria-label='Con deshabilitadas'>
          <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
          <Tabs.Tab value='facturas' disabled>
            Facturas
          </Tabs.Tab>
          <Tabs.Tab value='ajustes'>Ajustes</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value='cuentas'>Contenido de cuentas</Tabs.Panel>
        <Tabs.Panel value='facturas'>Contenido de facturas</Tabs.Panel>
        <Tabs.Panel value='ajustes'>Contenido de ajustes</Tabs.Panel>
      </Tabs>,
    );
    const deshabilitada = screen.getByRole('tab', { name: 'Facturas' });
    expect(deshabilitada).toBeDisabled();
    expect(deshabilitada).toHaveClass('cursor-not-allowed', 'opacity-50');

    const inicial = screen.getByRole('tab', { name: 'Cuentas' });
    inicial.focus();
    fireEvent.keyDown(inicial, { key: 'ArrowRight' });
    const siguiente = screen.getByRole('tab', { name: 'Ajustes' });
    expect(siguiente).toHaveFocus();
    expect(siguiente).toHaveAttribute('aria-selected', 'true');
  });

  test('en modo controlado delega el cambio en onValueChange', () => {
    const onValueChange = vi.fn();
    render(
      <Tabs value='cuentas' onValueChange={onValueChange}>
        <Tabs.List aria-label='Controlado'>
          <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
          <Tabs.Tab value='facturas'>Facturas</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value='cuentas'>Contenido de cuentas</Tabs.Panel>
        <Tabs.Panel value='facturas'>Contenido de facturas</Tabs.Panel>
      </Tabs>,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Facturas' }));
    expect(onValueChange).toHaveBeenCalledWith('facturas');
    // Sin nueva prop, la activa sigue siendo la controlada
    expect(screen.getByRole('tab', { name: 'Cuentas' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  test('exporta los sub-componentes como estáticos y por nombre', () => {
    expect(Tabs.List).toBeDefined();
    expect(Tabs.Tab).toBeDefined();
    expect(Tabs.Panel).toBeDefined();
  });

  test('aplica className personalizado en lista y panel', () => {
    render(
      <Tabs defaultValue='cuentas'>
        <Tabs.List aria-label='Con clase' className='list-custom'>
          <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value='cuentas' className='panel-custom'>
          Contenido
        </Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByRole('tablist')).toHaveClass('list-custom');
    expect(screen.getByRole('tabpanel')).toHaveClass('panel-custom');
  });

  test('forwardRef: expone la ref al contenedor raíz', () => {
    const ref = vi.fn();
    render(
      <Tabs ref={ref} defaultValue='cuentas'>
        <Tabs.List aria-label='Con ref'>
          <Tabs.Tab value='cuentas'>Cuentas</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value='cuentas'>Contenido</Tabs.Panel>
      </Tabs>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
