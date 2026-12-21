import { describe, expect, vi, afterEach, test } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BackButton from './back-button';

describe('backButton', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(window.history, 'length');
  });

  test('renderiza con props por defecto (texto Volver e icono)', () => {
    render(<BackButton />);
    const button = screen.getByRole('button', { name: /volver/i });
    expect(button).toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-node-access -- SVG icon verification requires direct DOM access; no Testing Library query exists for nested SVG elements
    expect(button.querySelector('svg')).toBeInTheDocument();
  });

  test('invoca onNavigate al hacer click (glosario: onClick → onNavigate)', () => {
    const onNavigate = vi.fn();
    render(<BackButton onNavigate={onNavigate}>Volver</BackButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  describe.each(['quiet', 'outline'] as const)('emphasis=%s', (emphasis) => {
    test('aplica las clases del peso visual (variant ghost|outline → quiet|outline)', () => {
      const { unmount } = render(
        <BackButton emphasis={emphasis} aria-label={`Volver ${emphasis}`} />,
      );
      const button = screen.getByRole('button', {
        name: new RegExp(`volver ${emphasis}`, 'i'),
      });
      if (emphasis === 'quiet')
        expect(button).toHaveClass('bg-btc-action-ghost-bg');
      if (emphasis === 'outline')
        expect(button).toHaveClass('bg-btc-action-primary-outline-bg');
      unmount();
    });
  });

  describe.each(['sm', 'md', 'lg'] as const)('size=%s', (size) => {
    test('aplica la tipografía del tamaño', () => {
      const { unmount } = render(
        <BackButton size={size} aria-label={`Volver ${size}`} />,
      );
      const button = screen.getByRole('button', {
        name: new RegExp(`volver ${size}`, 'i'),
      });
      expect(button).toHaveClass(
        { sm: 'text-btc-caption', md: 'text-btc-control', lg: 'text-btc-body' }[
          size
        ],
      );
      unmount();
    });
  });

  test('usa history.back() cuando hay historial', () => {
    const backSpy = vi
      .spyOn(window.history, 'back')
      .mockImplementation(() => undefined);
    Object.defineProperty(window.history, 'length', {
      value: 3,
      configurable: true,
    });

    const onNavigate = vi.fn();
    render(<BackButton onNavigate={onNavigate}>Volver</BackButton>);
    fireEvent.click(screen.getByRole('button'));

    expect(backSpy).toHaveBeenCalledOnce();
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  test('usa fallbackHref cuando no hay historial y no debe navegar en jsdom', () => {
    Object.defineProperty(window.history, 'length', {
      value: 1,
      configurable: true,
    });

    const onNavigate = vi.fn();
    render(
      <BackButton onNavigate={onNavigate} fallbackHref='/home'>
        Volver
      </BackButton>,
    );

    // El componente intenta window.location.href = fallbackHref; jsdom no
    // navega, así que solo verificamos que el callback se invocó.
    fireEvent.click(screen.getByRole('button'));
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  test('con href y disabled declara el estado y previene la navegación', () => {
    const onNavigate = vi.fn();
    render(
      <BackButton href='/disabled' disabled onNavigate={onNavigate}>
        Volver deshabilitado
      </BackButton>,
    );
    const link = screen.getByRole('link', { name: 'Volver deshabilitado' });
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });

    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
    link.dispatchEvent(clickEvent);
    expect(clickEvent.defaultPrevented).toBe(true);
    expect(onNavigate).not.toHaveBeenCalled();
  });

  test('con href renderiza un enlace real y onNavigate no previene la navegación', () => {
    const onNavigate = vi.fn();
    render(
      <BackButton href='/previous-page' onNavigate={onNavigate}>
        Volver
      </BackButton>,
    );

    const link = screen.getByRole('link', { name: /volver/i });
    expect(link).toHaveAttribute('href', '/previous-page');

    const backSpy = vi
      .spyOn(window.history, 'back')
      .mockImplementation(() => undefined);
    fireEvent.click(link);
    expect(backSpy).not.toHaveBeenCalled();
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  test('useHistoryBack=false delega en fallbackHref', () => {
    const backSpy = vi
      .spyOn(window.history, 'back')
      .mockImplementation(() => undefined);
    Object.defineProperty(window.history, 'length', {
      value: 3,
      configurable: true,
    });

    render(
      <BackButton useHistoryBack={false} fallbackHref='/home'>
        Volver
      </BackButton>,
    );
    fireEvent.click(screen.getByRole('button'));

    expect(backSpy).not.toHaveBeenCalled();
  });

  test('deshabilita el botón con disabled', () => {
    render(<BackButton disabled aria-label='Volver' />);
    expect(screen.getByRole('button', { name: /volver/i })).toBeDisabled();
  });

  test('aplica className personalizado', () => {
    render(<BackButton className='custom-class' aria-label='Volver' />);
    expect(screen.getByRole('button', { name: /volver/i })).toHaveClass(
      'custom-class',
    );
  });

  test('renderiza children personalizados', () => {
    render(
      <BackButton>
        <span>Regresar</span>
      </BackButton>,
    );
    expect(screen.getByText('Regresar')).toBeInTheDocument();
  });

  test('forwardRef: expone la ref al elemento botón', () => {
    const ref = vi.fn();
    render(<BackButton ref={ref}>Volver</BackButton>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  test('forwardRef: con href expone la ref al elemento ancla', () => {
    const ref = vi.fn();
    render(
      <BackButton href='/previous-page' ref={ref}>
        Volver
      </BackButton>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLAnchorElement));
  });

  test('acepta props nativas del botón (aria-describedby)', () => {
    render(<BackButton aria-describedby='help-1'>Volver</BackButton>);
    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-describedby',
      'help-1',
    );
  });
});
