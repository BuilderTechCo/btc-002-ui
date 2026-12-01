import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Breadcrumbs from './breadcrumbs';
import type { BreadcrumbItem } from './breadcrumbs.types';

const items: BreadcrumbItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Torre Norte', href: '/proyectos/torre-norte' },
  { label: 'Presupuesto' },
];

describe('breadcrumbs', () => {
  test('renderiza nav con aria-label por defecto', () => {
    render(<Breadcrumbs items={items} />);
    expect(
      screen.getByRole('navigation', { name: 'Miga de pan' }),
    ).toBeInTheDocument();
  });

  test('permite personalizar la etiqueta accesible', () => {
    render(<Breadcrumbs items={items} aria-label='Ruta del proyecto' />);
    expect(
      screen.getByRole('navigation', { name: 'Ruta del proyecto' }),
    ).toBeInTheDocument();
  });

  test('renderiza los elementos como enlaces y el último como página actual', () => {
    render(<Breadcrumbs items={items} />);
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute(
      'href',
      '/',
    );
    const actual = screen.getByText('Presupuesto');
    expect(actual).toHaveAttribute('aria-current', 'page');
    expect(actual).not.toHaveAttribute('href');
  });

  test('renderiza la lista con un listitem por elemento y separador', () => {
    render(<Breadcrumbs items={items} />);
    // 4 elementos + 3 separadores (los separadores van aria-hidden)
    expect(screen.getAllByRole('listitem', { hidden: true })).toHaveLength(7);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  test('el último elemento lleva separadores solo entre elementos', () => {
    render(<Breadcrumbs items={items} />);
    const itemsRendered = screen.getAllByRole('listitem', { hidden: true });
    expect(itemsRendered.at(-1)).toHaveTextContent('Presupuesto');
    expect(itemsRendered[0]).toHaveTextContent('Inicio');
  });

  test('los enlaces intermedios aplican la clase de enlace', () => {
    render(<Breadcrumbs items={items} />);
    const enlace = screen.getByRole('link', { name: 'Proyectos' });
    expect(enlace).toHaveClass('text-btc-text-secondary');
    expect(enlace).not.toHaveClass('font-medium');
    // El elemento actual (último, sin href) mantiene la clase de current
    const actual = screen.getByText('Presupuesto');
    expect(actual).toHaveClass('font-medium', 'text-btc-text-primary');
  });

  test('maxItems colapsa los intermedios en puntos suspensivos', () => {
    const largos: BreadcrumbItem[] = [
      { label: 'Inicio', href: '/' },
      { label: 'Proyectos', href: '/proyectos' },
      { label: 'Torre Norte', href: '/proyectos/torre-norte' },
      { label: 'Plantas', href: '/proyectos/torre-norte/plantas' },
      { label: 'Presupuesto' },
    ];
    render(<Breadcrumbs items={largos} maxItems={3} />);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Presupuesto')).toBeInTheDocument();
    expect(screen.getByText('…')).toBeInTheDocument();
    // Los intermedios colapsados no se renderizan
    expect(screen.queryByText('Torre Norte')).not.toBeInTheDocument();
    expect(screen.queryByText('Plantas')).not.toBeInTheDocument();
  });

  describe.each([2, 3, 5] as const)('maxItems=%i', (maxItems) => {
    test('conserva el primer y el último elemento', () => {
      const largos: BreadcrumbItem[] = [
        { label: 'Inicio', href: '/' },
        { label: 'Proyectos', href: '/proyectos' },
        { label: 'Torre Norte', href: '/proyectos/torre-norte' },
        { label: 'Plantas', href: '/proyectos/torre-norte/plantas' },
        { label: 'Presupuesto' },
      ];
      render(<Breadcrumbs items={largos} maxItems={maxItems} />);
      expect(screen.getByText('Inicio')).toBeInTheDocument();
      expect(screen.getByText('Presupuesto')).toBeInTheDocument();
    });
  });

  test('admite un separador personalizado', () => {
    render(
      <Breadcrumbs
        items={items}
        separator={<span aria-hidden='true'>/</span>}
      />,
    );
    // 3 separadores entre 4 elementos
    expect(screen.getAllByText('/')).toHaveLength(3);
    expect(screen.queryByText('…')).not.toBeInTheDocument();
  });

  test('aplica className personalizado en el nav', () => {
    render(
      <Breadcrumbs items={items} className='custom-class' aria-label='Clase' />,
    );
    expect(screen.getByRole('navigation', { name: 'Clase' })).toHaveClass(
      'custom-class',
    );
  });

  test('acepta props nativas del elemento nav', () => {
    render(
      <Breadcrumbs items={items} data-section='header' aria-label='Ruta' />,
    );
    expect(screen.getByRole('navigation', { name: 'Ruta' })).toHaveAttribute(
      'data-section',
      'header',
    );
  });

  test('forwardRef: expone la ref al elemento nav', () => {
    const ref = vi.fn();
    render(<Breadcrumbs ref={ref} items={items} aria-label='Con ref' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
