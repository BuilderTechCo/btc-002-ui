import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Alert from './alert';

const tones = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
const toneBackgrounds = {
  neutral: 'bg-btc-surface',
  info: 'bg-btc-info-bg',
  success: 'bg-btc-success-bg',
  warning: 'bg-btc-warning-bg',
  danger: 'bg-btc-error-bg',
} as const;

describe('alert', () => {
  test('renderiza con role status para el tone neutral por defecto', () => {
    render(<Alert title='Información'>Texto informativo</Alert>);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Información')).toBeInTheDocument();
    expect(screen.getByText('Texto informativo')).toBeInTheDocument();
  });

  test('usa role alert para los tones danger y warning', () => {
    const { rerender } = render(<Alert tone='danger' title='Error' />);
    expect(screen.getByRole('alert')).toBeInTheDocument();

    rerender(<Alert tone='warning' title='Advertencia' />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  test('usa role status para los tones info y success', () => {
    const { rerender } = render(<Alert tone='info' title='Info' />);
    expect(screen.getByRole('status')).toBeInTheDocument();

    rerender(<Alert tone='success' title='Éxito' />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  describe.each(tones)('tone=%s', (tone) => {
    test('aplica la paleta del tone coherente con Toast', () => {
      render(<Alert tone={tone} title={`Alerta ${tone}`} />);
      const root =
        tone === 'warning' || tone === 'danger'
          ? screen.getByRole('alert')
          : screen.getByRole('status');
      expect(root).toHaveClass(toneBackgrounds[tone]);
    });
  });

  test('aplica paleta danger (mapeo error→danger)', () => {
    const { container } = render(<Alert tone='danger' title='Error' />);
    const root = screen.getByRole('alert');
    expect(root).toHaveClass('bg-btc-error-bg');
    expect(root).toHaveClass('border-btc-error/20');
    // Icono del tone con el color correspondiente
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector('.text-btc-error')).not.toBeNull();
  });

  test('el tone neutral usa la paleta de superficie', () => {
    render(<Alert title='Neutra' />);
    const root = screen.getByRole('status');
    expect(root).toHaveClass('bg-btc-surface');
    expect(root).toHaveClass('border-btc-border-default');
  });

  test('dismissible: el botón de cierre llama a onDismiss', () => {
    const handleDismiss = vi.fn();
    render(
      <Alert tone='info' dismissible onDismiss={handleDismiss}>
        Cuerpo
      </Alert>,
    );
    const closeButton = screen.getByRole('button', { name: /cerrar alerta/i });
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton);
    expect(handleDismiss).toHaveBeenCalledTimes(1);
  });

  test('dismissLabel personaliza el aria-label del botón de cierre', () => {
    render(
      <Alert tone='info' dismissible dismissLabel='Descartar aviso'>
        Cuerpo
      </Alert>,
    );
    expect(
      screen.getByRole('button', { name: 'Descartar aviso' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /cerrar alerta/i }),
    ).not.toBeInTheDocument();
  });

  test('no renderiza el botón de cierre cuando no es dismissible', () => {
    render(<Alert tone='info'>Cuerpo</Alert>);
    expect(
      screen.queryByRole('button', { name: /cerrar alerta/i }),
    ).not.toBeInTheDocument();
  });

  test('el botón de acción dispara su onClick', () => {
    const handleAction = vi.fn();
    render(
      <Alert
        tone='warning'
        action={{ label: 'Revisar ahora', onClick: handleAction }}
      >
        Espacio bajo
      </Alert>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Revisar ahora' }));
    expect(handleAction).toHaveBeenCalledTimes(1);
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(<Alert title='Ref' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('propaga className a la raíz', () => {
    render(<Alert className='custom-class' title='Custom' />);
    expect(screen.getByRole('status')).toHaveClass('custom-class');
  });
});
