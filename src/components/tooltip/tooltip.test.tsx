import { createElement } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Tooltip from './tooltip';

const placements = ['top', 'bottom', 'start', 'end'] as const;
const placementClasses = {
  top: 'bottom-full',
  bottom: 'top-full',
  start: 'right-full',
  end: 'left-full',
} as const;

describe('tooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test('no renderiza el tooltip por defecto', () => {
    render(
      <Tooltip content='Texto de ayuda'>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Trigger' })).toBeInTheDocument();
  });

  test('abre tras delayMs al hover y cierra al salir', () => {
    render(
      <Tooltip content='Texto de ayuda'>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });

    fireEvent.mouseEnter(trigger);
    // Justo antes del delay no está abierto
    act(() => {
      vi.advanceTimersByTime(199);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole('tooltip')).toHaveTextContent('Texto de ayuda');

    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  test('respeta delayMs=0 y renderiza role tooltip con contenido', () => {
    render(
      <Tooltip content='Ayuda inmediata' delayMs={0}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    act(() => {
      vi.advanceTimersByTime(0);
    });
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Ayuda inmediata');
    expect(tooltip).toHaveAttribute('id');
  });

  test('abre con el foco del trigger y cierra con blur', () => {
    render(
      <Tooltip content='Ayuda con foco' delayMs={0}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });

    fireEvent.focus(trigger);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.blur(trigger);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  test('cierra con Escape mientras está abierto', () => {
    render(
      <Tooltip content='Ayuda' delayMs={0}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  describe.each(placements)('placement=%s', (placement) => {
    test('aplica las clases de posicionamiento', () => {
      render(
        <Tooltip content='Ayuda' placement={placement} defaultOpen>
          <button type='button'>Trigger</button>
        </Tooltip>,
      );
      expect(screen.getByRole('tooltip')).toHaveClass(
        placementClasses[placement],
      );
    });
  });

  test('el modo controlado tiene prioridad sobre el estado interno', () => {
    const { rerender } = render(
      <Tooltip open={false} content='Controlado' delayMs={0}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    rerender(
      <Tooltip open={true} content='Controlado' delayMs={0}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  test('llama a onOpenChange al abrir y cerrar', () => {
    const handleOpenChange = vi.fn();
    render(
      <Tooltip
        content='Con callback'
        delayMs={0}
        onOpenChange={handleOpenChange}
      >
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(handleOpenChange).toHaveBeenCalledWith(true);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleOpenChange).toHaveBeenCalledWith(false);
  });

  test('el trigger recibe aria-describedby combinado al abrirse', () => {
    render(
      <Tooltip content='Ayuda' delayMs={0}>
        <button type='button' aria-describedby='otro-id'>
          Trigger
        </button>
      </Tooltip>,
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });

    // Cerrado: conserva su propio aria-describedby
    expect(trigger).toHaveAttribute('aria-describedby', 'otro-id');

    fireEvent.mouseEnter(trigger);
    act(() => {
      vi.advanceTimersByTime(0);
    });

    const tooltipId = screen.getByRole('tooltip').id;
    expect(trigger.getAttribute('aria-describedby')).toBe(
      `otro-id ${tooltipId}`,
    );
    expect(tooltipId.length).toBeGreaterThan(0);
  });

  test('el wrapper span expone aria-describedby con children que no son elementos', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda' delayMs={0}>
        Solo texto
      </Tooltip>,
    );
    // Sin elemento trigger focuseable: aviso en desarrollo
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('no es focuseable'),
    );
    const wrapper = screen.getByText('Solo texto');
    expect(wrapper).not.toHaveAttribute('aria-describedby');

    fireEvent.mouseEnter(wrapper);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(wrapper.getAttribute('aria-describedby')).toBe(
      screen.getByRole('tooltip').id,
    );
  });

  test('forwardRef: expone la ref al wrapper', () => {
    const ref = vi.fn();
    render(
      <Tooltip content='Ayuda' ref={ref}>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSpanElement));
  });

  test('limpia el timer pendiente al desmontar', () => {
    const { unmount } = render(
      <Tooltip content='Ayuda'>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    unmount();
    // No debe lanzar errores ni warnings de estado tras desmontar
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  test('avisa en desarrollo si el trigger es un span no focuseable', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda'>
        <span>Trigger</span>
      </Tooltip>,
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('no es focuseable'),
    );
  });

  test('avisa en desarrollo si el trigger es un enlace sin href', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda'>{createElement('a', null, 'Trigger')}</Tooltip>,
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('no es focuseable'),
    );
  });

  test('avisa en desarrollo si el trigger está deshabilitado', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda'>
        <button type='button' disabled>
          Trigger
        </button>
      </Tooltip>,
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('no es focuseable'),
    );
  });

  test('no avisa con un button nativo focuseable', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda'>
        <button type='button'>Trigger</button>
      </Tooltip>,
    );
    expect(warn).not.toHaveBeenCalled();
  });

  test('no avisa con un enlace con href', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda'>
        <a href='/destino'>Trigger</a>
      </Tooltip>,
    );
    expect(warn).not.toHaveBeenCalled();
  });

  test('con tabIndex={0} no avisa y el tooltip es usable solo con teclado', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <Tooltip content='Ayuda con teclado' delayMs={0}>
        <span tabIndex={0}>Trigger</span>
      </Tooltip>,
    );
    expect(warn).not.toHaveBeenCalled();

    const trigger = screen.getByText('Trigger');
    fireEvent.focus(trigger);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Ayuda con teclado');
    expect(trigger.getAttribute('aria-describedby')).toBe(tooltip.id);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
