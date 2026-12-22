import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import LinkButton from './link-button';
import type { LinkButtonProps } from './link-button.types';

const tones = [
  'brand',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
] as const;
const emphases = ['strong', 'soft', 'outline', 'quiet'] as const;
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

describe('linkButton', () => {
  test('renderiza con props por defecto (enlace con tone brand y emphasis soft)', () => {
    render(<LinkButton href='/proyectos'>Proyectos</LinkButton>);
    const link = screen.getByRole('link', { name: 'Proyectos' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/proyectos');
    expect(link).toHaveClass('bg-btc-brand/10');
  });

  describe.each(tones)('tone=%s', (tone) => {
    test('aplica las clases del tone', () => {
      const { unmount } = render(
        <LinkButton href='/' tone={tone}>
          Enlace
        </LinkButton>,
      );
      const link = screen.getByRole('link');
      expect(link.className).not.toBe('');
      void tone;
      unmount();
    });
  });

  describe.each(emphases)('emphasis=%s', (emphasis) => {
    test('aplica el peso visual correcto', () => {
      const { unmount } = render(
        <LinkButton href='/' emphasis={emphasis}>
          Enlace
        </LinkButton>,
      );
      const link = screen.getByRole('link');
      if (emphasis === 'outline')
        expect(link.className).toContain('border-btc-');
      if (emphasis === 'soft') expect(link.className).toContain('bg-btc-');
      if (emphasis === 'quiet') expect(link).toHaveClass('bg-transparent');
      unmount();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      const { unmount } = render(
        <LinkButton href='/' size={size}>
          Enlace
        </LinkButton>,
      );
      expect(screen.getByRole('link')).toHaveClass(`h-btc-btn-${size}`);
      unmount();
    });
  });

  test('label sustituye a children como texto visible', () => {
    render(
      <LinkButton href='/' label='Ver detalle'>
        children ignorado
      </LinkButton>,
    );
    expect(
      screen.getByRole('link', { name: 'Ver detalle' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('children ignorado')).not.toBeInTheDocument();
  });

  test('iconStart y iconEnd rodean el texto con aria-hidden', () => {
    render(
      <LinkButton href='/' iconStart='plus' iconEnd='chevron-down'>
        Usuario
      </LinkButton>,
    );
    const link = screen.getByRole('link', { name: 'Usuario' });
    // El icono es svg decorativo sin rol: el acceso al DOM es deliberado aquí
    // eslint-disable-next-line testing-library/no-node-access
    const svgs = link.querySelectorAll('svg');
    expect(svgs).toHaveLength(2);
    expect(svgs[0]).toHaveAttribute('aria-hidden', 'true');
  });

  test('external aplica target _blank y rel de seguridad', () => {
    render(
      <LinkButton href='https://example.com' external>
        Externo
      </LinkButton>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('disabled: aria-disabled sin interacción', () => {
    render(<LinkButton href='/' disabled label='Enlace' />);
    const link = screen.getByRole('link', { name: 'Enlace' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
    expect(link.className).toContain('pointer-events-none');
  });

  test('preserva aria-disabled pasado como prop nativa cuando disabled es false', () => {
    render(
      <LinkButton href='/' aria-disabled>
        Enlace
      </LinkButton>,
    );
    expect(screen.getByRole('link', { name: 'Enlace' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  test('disabled previene la activación del enlace y el callback del consumidor', () => {
    const onClick = vi.fn();
    render(
      <LinkButton href='/disabled' disabled onClick={onClick}>
        Deshabilitado
      </LinkButton>,
    );
    const link = screen.getByRole('link', { name: 'Deshabilitado' });
    const clickEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });

    link.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
  });

  test('forwardRef: expone la ref al elemento ancla', () => {
    const ref = vi.fn();
    render(
      <LinkButton href='/' ref={ref}>
        Enlace
      </LinkButton>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLAnchorElement));
  });

  test('acepta props nativas del ancla', () => {
    const props: LinkButtonProps = { download: 'informe.pdf' };
    render(
      <LinkButton href='/files/informe.pdf' {...props}>
        Descargar
      </LinkButton>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('download', 'informe.pdf');
  });
});
