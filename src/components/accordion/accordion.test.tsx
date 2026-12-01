import { describe, expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Accordion from './accordion';

describe('accordion', () => {
  test('renderiza los items cerrados por defecto con aria-expanded=false', () => {
    render(
      <Accordion>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: /primero/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('defaultValue abre el item y asocia ids de trigger/content', () => {
    render(
      <Accordion defaultValue={['uno']}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: /primero/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger.id).toMatch(/-trigger-uno$/);

    const content = screen.getByRole('region', { name: /primero/i });
    expect(content).toHaveTextContent('Contenido uno');
    expect(content.id).toMatch(/-content-uno$/);
    expect(trigger.getAttribute('aria-controls')).toBe(content.id);
    expect(content.getAttribute('aria-labelledby')).toBe(trigger.id);
  });

  test('alterna abierto y cerrado en modo single (collapsible por defecto)', () => {
    render(
      <Accordion>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: /primero/i });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region')).not.toHaveAttribute('hidden');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  test('en modo single abrir otro item reemplaza al abierto', () => {
    render(
      <Accordion defaultValue={['uno']}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value='dos'>
          <Accordion.Trigger>Segundo</Accordion.Trigger>
          <Accordion.Content>Contenido dos</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    fireEvent.click(screen.getByRole('button', { name: /segundo/i }));

    expect(screen.queryByRole('region', { name: /primero/i })).toBeNull();
    expect(
      screen.getByRole('region', { name: /segundo/i }),
    ).toBeInTheDocument();
  });

  describe.each(['single', 'multiple'] as const)('type=%s', (type) => {
    test('aplica el comportamiento de apertura', () => {
      render(
        <Accordion type={type} defaultValue={['uno']}>
          <Accordion.Item value='uno'>
            <Accordion.Trigger>Primero</Accordion.Trigger>
            <Accordion.Content>Contenido uno</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value='dos'>
            <Accordion.Trigger>Segundo</Accordion.Trigger>
            <Accordion.Content>Contenido dos</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      fireEvent.click(screen.getByRole('button', { name: /segundo/i }));

      if (type === 'multiple') {
        expect(
          screen.getByRole('region', { name: /primero/i }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole('region', { name: /segundo/i }),
        ).toBeInTheDocument();
      } else {
        expect(screen.queryByRole('region', { name: /primero/i })).toBeNull();
        expect(
          screen.getByRole('region', { name: /segundo/i }),
        ).toBeInTheDocument();
      }
    });
  });

  test('el modo multiple mantiene varios items abiertos', () => {
    render(
      <Accordion type='multiple' defaultValue={['uno']}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value='dos'>
          <Accordion.Trigger>Segundo</Accordion.Trigger>
          <Accordion.Content>Contenido dos</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    fireEvent.click(screen.getByRole('button', { name: /segundo/i }));

    expect(
      screen.getByRole('region', { name: /primero/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /segundo/i }),
    ).toBeInTheDocument();
  });

  test('collapsible=false impide cerrar el item abierto', () => {
    const handleValueChange = vi.fn();
    render(
      <Accordion
        defaultValue={['uno']}
        collapsible={false}
        onValueChange={handleValueChange}
      >
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: /primero/i });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(handleValueChange).not.toHaveBeenCalled();
  });

  test('llama a onValueChange con los nuevos items abiertos', () => {
    const handleValueChange = vi.fn();
    render(
      <Accordion onValueChange={handleValueChange}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    fireEvent.click(screen.getByRole('button', { name: /primero/i }));
    expect(handleValueChange).toHaveBeenCalledWith(['uno']);

    fireEvent.click(screen.getByRole('button', { name: /primero/i }));
    expect(handleValueChange).toHaveBeenLastCalledWith([]);
  });

  test('el value controlado tiene prioridad sobre el estado interno', () => {
    const { rerender } = render(
      <Accordion value={[]}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByRole('button', { name: /primero/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    rerender(
      <Accordion value={['uno']}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    expect(screen.getByRole('button', { name: /primero/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(
      screen.getByRole('region', { name: /primero/i }),
    ).toBeInTheDocument();
  });

  test('el contenedor del item renderiza con borde inferior', () => {
    render(
      <Accordion>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText('Primero').closest('div')).toHaveClass(
      'border-b',
      'border-btc-border-default',
    );
  });

  test('el icono del trigger rota cuando el item está abierto', () => {
    render(
      <Accordion defaultValue={['uno']}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: /primero/i });
    // El icono chevron es un svg decorativo dentro del trigger
    // eslint-disable-next-line testing-library/no-node-access
    const chevron = trigger.querySelector('svg');
    expect(chevron).toHaveClass('rotate-180');
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(
      <Accordion ref={ref}>
        <Accordion.Item value='uno'>
          <Accordion.Trigger>Primero</Accordion.Trigger>
          <Accordion.Content>Contenido uno</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
