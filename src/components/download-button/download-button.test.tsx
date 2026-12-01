import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import DownloadButton from './download-button';

const emphases = ['strong', 'outline', 'quiet'] as const;
const emphasisClasses = {
  strong: 'bg-btc-action-primary',
  outline: 'bg-btc-action-primary-outline-bg',
  quiet: 'bg-btc-action-ghost-bg',
} as const;

describe('downloadButton', () => {
  test('renderiza un ancla con href y children como etiqueta', () => {
    render(
      <DownloadButton href='/files/plan.pdf'>Descargar plan</DownloadButton>,
    );
    const link = screen.getByRole('link', { name: /descargar plan/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/files/plan.pdf');
  });

  test('añade el atributo download con el nombre original por defecto', () => {
    render(<DownloadButton href='/files/plan.pdf'>Descargar</DownloadButton>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('download', '');
  });

  test('soporta nombre de archivo sugerido y desactivar la descarga', () => {
    const { rerender } = render(
      <DownloadButton href='/files/plan.pdf' download='plan-2024.pdf'>
        Descargar
      </DownloadButton>,
    );
    expect(screen.getByRole('link')).toHaveAttribute(
      'download',
      'plan-2024.pdf',
    );

    rerender(
      <DownloadButton href='/pages/terms' download={false}>
        Ver términos
      </DownloadButton>,
    );
    expect(screen.getByRole('link')).not.toHaveAttribute('download');
  });

  test('outline es el emphasis por defecto y aplica sus clases', () => {
    render(<DownloadButton href='/files/plan.pdf'>Descargar</DownloadButton>);
    const link = screen.getByRole('link');
    expect(link).toHaveClass('bg-btc-action-primary-outline-bg');
    expect(link).toHaveClass('border-btc-action-primary-outline-border');
  });

  describe.each(emphases)('emphasis=%s', (emphasis) => {
    test('aplica las clases del peso visual', () => {
      render(
        <DownloadButton href='/a' emphasis={emphasis}>
          Descargar
        </DownloadButton>,
      );
      expect(screen.getByRole('link')).toHaveClass(emphasisClasses[emphasis]);
    });
  });

  test('aplica las clases de size', () => {
    const { rerender } = render(
      <DownloadButton href='/a' size='sm'>
        Descargar
      </DownloadButton>,
    );
    expect(screen.getByRole('link')).toHaveClass('h-btc-btn-sm');

    rerender(
      <DownloadButton href='/a' size='lg'>
        Descargar
      </DownloadButton>,
    );
    expect(screen.getByRole('link')).toHaveClass('h-btc-btn-lg');
  });

  test('renderiza el icono download por defecto al final', () => {
    const { container } = render(
      <DownloadButton href='/a'>Descargar</DownloadButton>,
    );
    // Un único svg decorativo al final (download de category "action")
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(1);
    expect(svgs[0]).toHaveAttribute('aria-hidden', 'true');
  });

  test('respeta iconStart e iconEnd personalizados', () => {
    const { container } = render(
      <DownloadButton href='/a' iconStart='externalLink' iconEnd='check'>
        Descargar
      </DownloadButton>,
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelectorAll('svg')).toHaveLength(2);

    const { container: startOnly } = render(
      <DownloadButton href='/a' iconStart='externalLink'>
        Descargar
      </DownloadButton>,
    );
    // Con iconStart no se añade el icono download por defecto
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(startOnly.querySelectorAll('svg')).toHaveLength(1);
  });

  test('fullWidth aplica w-full', () => {
    render(
      <DownloadButton href='/a' fullWidth>
        Descargar
      </DownloadButton>,
    );
    expect(screen.getByRole('link')).toHaveClass('w-full');
  });

  test('usa el patrón de foco de Button', () => {
    render(<DownloadButton href='/a'>Descargar</DownloadButton>);
    const link = screen.getByRole('link');
    expect(link).toHaveClass(
      'focus-visible:ring-2',
      'focus-visible:ring-btc-border-focus',
      'focus-visible:ring-offset-2',
      'focus-visible:ring-offset-btc-app',
    );
  });

  test('forwardRef: expone la ref al ancla', () => {
    const ref = vi.fn();
    render(
      <DownloadButton href='/a' ref={ref}>
        Descargar
      </DownloadButton>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLAnchorElement));
  });
});
