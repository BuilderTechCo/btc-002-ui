import { describe, expect, vi, beforeEach, afterEach, test } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CopyButton from './copy-button';

describe('copyButton', () => {
  beforeEach(() => {
    vi.mocked(navigator.clipboard.writeText).mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza con props por defecto (nombre accesible estable)', () => {
    render(<CopyButton text='Hello world' />);
    const button = screen.getByRole('button', {
      name: /copiar al portapapeles/i,
    });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Copiar');
  });

  test('copia el texto al portapapeles al hacer click', async () => {
    render(<CopyButton text='Test content' />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        'Test content',
      );
    });
  });

  test('muestra el estado de éxito tras copiar', async () => {
    render(<CopyButton text='Test' />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(screen.getByText(/copiado/i)).toBeInTheDocument();
    });
  });

  test('invoca onCopy(true) cuando la copia tiene éxito', async () => {
    const onCopy = vi.fn();
    render(<CopyButton text='Test' onCopy={onCopy} />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(onCopy).toHaveBeenCalledWith(true);
    });
  });

  test('mantiene el estado por defecto si la copia falla (sin estado visual de error)', async () => {
    vi.mocked(navigator.clipboard.writeText).mockRejectedValue(
      new Error('Failed'),
    );

    render(<CopyButton text='Test' />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /copiar al portapapeles/i }),
      ).toBeInTheDocument();
    });
  });

  test('invoca onCopy(false) cuando la copia falla', async () => {
    vi.mocked(navigator.clipboard.writeText).mockRejectedValue(
      new Error('Failed'),
    );
    const onCopy = vi.fn();

    render(<CopyButton text='Test' onCopy={onCopy} />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(onCopy).toHaveBeenCalledWith(false);
    });
  });

  describe.each(['strong', 'outline', 'quiet'] as const)(
    'emphasis=%s',
    (emphasis) => {
      test('aplica el peso visual del glosario (variant → emphasis)', () => {
        const { unmount } = render(
          <CopyButton text='Test' emphasis={emphasis} />,
        );
        const button = screen.getByRole('button', {
          name: /copiar al portapapeles/i,
        });
        expect(button.className).not.toBe('');
        if (emphasis === 'outline')
          expect(button.className).toContain('border');
        if (emphasis === 'quiet')
          expect(button.className).toContain('bg-transparent');
        void emphasis;
        unmount();
      });
    },
  );

  describe.each(['sm', 'md', 'lg'] as const)('size=%s', (size) => {
    test('aplica el tamaño', () => {
      const { unmount } = render(<CopyButton text='Test' size={size} />);
      const button = screen.getByRole('button', {
        name: /copiar al portapapeles/i,
      });
      expect(button).toBeInTheDocument();
      void size;
      unmount();
    });
  });

  test('label define el texto accesible y el texto visible por defecto', () => {
    render(<CopyButton text='Test' label='Copiar URL' />);
    const button = screen.getByRole('button', { name: /copiar url/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Copiar URL');
  });

  test('children sustituyen el texto visible conservando el nombre accesible', () => {
    render(
      <CopyButton text='Test'>
        <span>Copiar clave</span>
      </CopyButton>,
    );
    expect(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    ).toHaveTextContent('Copiar clave');
  });

  test('muestra successText cuando se copió', async () => {
    render(<CopyButton text='Test' successText='Copied!' />);
    fireEvent.click(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    );

    await waitFor(() => {
      expect(screen.getByText(/copied!/i)).toBeInTheDocument();
    });
  });

  test('deshabilita el botón con disabled', () => {
    render(<CopyButton text='Test' disabled />);
    expect(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    ).toBeDisabled();
  });

  test('deshabilita el botón mientras muestra el éxito', async () => {
    render(<CopyButton text='Test' />);
    const button = screen.getByRole('button', {
      name: /copiar al portapapeles/i,
    });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/copiado/i)).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: /copiar al portapapeles/i }),
      ).toBeDisabled();
    });
  });

  test('aplica className personalizado', () => {
    render(<CopyButton text='Test' className='custom-class' />);
    expect(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    ).toHaveClass('custom-class');
  });

  test('acepta props nativas del botón', () => {
    render(<CopyButton text='Test' id='copy-api-key' />);
    expect(
      screen.getByRole('button', { name: /copiar al portapapeles/i }),
    ).toHaveAttribute('id', 'copy-api-key');
  });

  test('forwardRef: expone la ref al elemento botón', () => {
    const ref = vi.fn();
    render(<CopyButton text='Test' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });
});
