import { describe, expect, test, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FileUpload from './file-upload';

function makeFile(name: string, sizeBytes: number, type = 'text/plain') {
  return new File(['x'.repeat(sizeBytes)], name, { type });
}

describe('fileUpload', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renderiza la dropzone con nombre accesible, label y ayuda', () => {
    render(<FileUpload label='Documentos' helpText='PDF o JPG hasta 10 MB' />);
    const dropzone = screen.getByRole('button', { name: 'Documentos' });
    expect(dropzone).toBeInTheDocument();
    expect(dropzone).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('Documentos')).toBeInTheDocument();
    expect(screen.getByText('PDF o JPG hasta 10 MB')).toBeInTheDocument();
  });

  test('abre el selector de archivos al hacer clic', () => {
    const clickSpy = vi
      .spyOn(HTMLInputElement.prototype, 'click')
      .mockImplementation(() => undefined);
    const { container } = render(<FileUpload label='Documentos' />);
    fireEvent.click(screen.getByRole('button', { name: 'Documentos' }));
    expect(clickSpy).toHaveBeenCalledTimes(1);
    // Acceso deliberado al contenedor: el input file está oculto y sin label
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector('input[type="file"]')).not.toBeNull();
  });

  test('abre el selector con Enter y Space', () => {
    const clickSpy = vi
      .spyOn(HTMLInputElement.prototype, 'click')
      .mockImplementation(() => undefined);
    render(<FileUpload label='Documentos' />);
    const dropzone = screen.getByRole('button', { name: 'Documentos' });

    fireEvent.keyDown(dropzone, { key: 'Enter' });
    fireEvent.keyDown(dropzone, { key: ' ' });
    expect(clickSpy).toHaveBeenCalledTimes(2);
  });

  test('añade los archivos seleccionados, muestra la lista y notifica onFilesChange', () => {
    const handleFilesChange = vi.fn();
    render(<FileUpload label='Documentos' onFilesChange={handleFilesChange} />);
    // El input file está oculto y sin label: acceso deliberado al DOM
    // eslint-disable-next-line testing-library/no-node-access
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;

    fireEvent.change(input, {
      target: { files: [makeFile('contrato.pdf', 2048)] },
    });

    expect(handleFilesChange).toHaveBeenCalledWith([
      expect.objectContaining({ name: 'contrato.pdf' }),
    ]);
    expect(screen.getByText('contrato.pdf')).toBeInTheDocument();
    expect(screen.getByText('2 KB')).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Quitar contrato.pdf' }),
    ).toBeInTheDocument();
  });

  test('quita un archivo con su botón de quitar', () => {
    const handleFilesChange = vi.fn();
    render(<FileUpload label='Documentos' onFilesChange={handleFilesChange} />);
    // El input file está oculto y sin label: acceso deliberado al DOM
    // eslint-disable-next-line testing-library/no-node-access
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    fireEvent.change(input, {
      target: { files: [makeFile('a.pdf', 10), makeFile('b.pdf', 10)] },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Quitar a.pdf' }));
    expect(handleFilesChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'b.pdf' }),
    ]);
    expect(screen.queryByText('a.pdf')).not.toBeInTheDocument();
    expect(screen.getByText('b.pdf')).toBeInTheDocument();
  });

  test('rechaza archivos por encima de maxFiles y muestra la validación de cliente', () => {
    const handleFilesChange = vi.fn();
    render(
      <FileUpload
        label='Documentos'
        maxFiles={1}
        onFilesChange={handleFilesChange}
      />,
    );
    // El input file está oculto y sin label: acceso deliberado al DOM
    // eslint-disable-next-line testing-library/no-node-access
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { files: [makeFile('a.pdf', 10)] } });
    fireEvent.change(input, { target: { files: [makeFile('b.pdf', 10)] } });

    expect(screen.getByRole('alert')).toHaveTextContent('Máximo 1 archivo.');
    expect(screen.queryByText('b.pdf')).not.toBeInTheDocument();
    expect(handleFilesChange).toHaveBeenCalledTimes(1);
  });

  test('rechaza archivos por encima de maxSizeBytes y muestra la validación de cliente', () => {
    const handleFilesChange = vi.fn();
    render(
      <FileUpload
        label='Documentos'
        maxSizeBytes={1024}
        onFilesChange={handleFilesChange}
      />,
    );
    // El input file está oculto y sin label: acceso deliberado al DOM
    // eslint-disable-next-line testing-library/no-node-access
    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    fireEvent.change(input, {
      target: { files: [makeFile('grande.pdf', 4096)] },
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Cada archivo debe pesar como máximo 1 KB.',
    );
    expect(screen.queryByText('grande.pdf')).not.toBeInTheDocument();
    expect(handleFilesChange).not.toHaveBeenCalled();
  });

  test('añade archivos soltados sobre la dropzone', () => {
    const handleFilesChange = vi.fn();
    render(<FileUpload label='Documentos' onFilesChange={handleFilesChange} />);
    const dropzone = screen.getByRole('button', { name: 'Documentos' });

    fireEvent.drop(dropzone, {
      dataTransfer: { files: [makeFile('soltado.pdf', 512)] },
    });

    expect(handleFilesChange).toHaveBeenCalledWith([
      expect.objectContaining({ name: 'soltado.pdf' }),
    ]);
    expect(screen.getByText('soltado.pdf')).toBeInTheDocument();
  });

  test('no abre el selector cuando está deshabilitado', () => {
    const clickSpy = vi
      .spyOn(HTMLInputElement.prototype, 'click')
      .mockImplementation(() => undefined);
    render(<FileUpload label='Documentos' disabled />);
    const dropzone = screen.getByRole('button', { name: 'Documentos' });

    fireEvent.click(dropzone);
    fireEvent.keyDown(dropzone, { key: 'Enter' });
    expect(clickSpy).not.toHaveBeenCalled();
    expect(dropzone).toHaveAttribute('aria-disabled', 'true');
  });

  test('muestra el invalidMessage cuando invalid está activo', () => {
    render(
      <FileUpload
        label='Documentos'
        invalid
        invalidMessage='Error al procesar los archivos'
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Error al procesar los archivos',
    );
  });

  test('forwardRef: expone la ref al elemento contenedor', () => {
    const ref = vi.fn();
    render(<FileUpload label='Documentos' ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
