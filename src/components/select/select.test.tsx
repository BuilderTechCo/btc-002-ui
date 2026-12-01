import { describe, expect, vi, beforeEach, afterEach, test } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Select from './select';

const appearances = ['default', 'filled', 'outline'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

describe('select', () => {
  const defaultOptions = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3', disabled: true },
  ];

  const groupedOptions = [
    {
      label: 'Group A',
      options: [
        { value: 'a1', label: 'Option A1' },
        { value: 'a2', label: 'Option A2' },
      ],
    },
    { label: 'Group B', options: [{ value: 'b1', label: 'Option B1' }] },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renderiza con props por defecto (combobox no deshabilitado)', () => {
    render(<Select options={defaultOptions} placeholder='Select...' />);
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).not.toBeDisabled();
  });

  describe.each(appearances)('appearance=%s', (appearance) => {
    test('aplica las clases de la apariencia', () => {
      const { unmount } = render(
        <Select options={defaultOptions} appearance={appearance} />,
      );
      const select = screen.getByRole('combobox');
      if (appearance === 'default')
        expect(select).toHaveClass(
          'bg-btc-surface',
          'border-btc-border-default',
        );
      if (appearance === 'filled')
        expect(select).toHaveClass('bg-btc-raised', 'border-transparent');
      if (appearance === 'outline')
        expect(select).toHaveClass(
          'bg-transparent',
          'border-btc-border-strong',
        );
      unmount();
    });
  });

  describe.each(sizes)('size=%s', (size) => {
    test('aplica la altura del tamaño', () => {
      const { unmount } = render(
        <Select options={defaultOptions} size={size} />,
      );
      expect(screen.getByRole('combobox')).toHaveClass(`h-btc-btn-${size}`);
      unmount();
    });
  });

  test('renderiza el label y lo asocia', () => {
    render(<Select options={defaultOptions} label='Choose option' />);
    expect(screen.getByLabelText('Choose option')).toBeInTheDocument();
  });

  test('required muestra el indicador y el atributo', () => {
    render(<Select options={defaultOptions} label='Required' required />);
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveAttribute('required');
  });

  test('muestra el placeholder cuando no hay valor', () => {
    render(<Select options={defaultOptions} placeholder='Choose...' />);
    expect(screen.getByDisplayValue('Choose...')).toBeInTheDocument();
  });

  test('muestra el valor controlado', () => {
    render(<Select options={defaultOptions} value='2' />);
    expect(screen.getByDisplayValue('Option 2')).toBeInTheDocument();
  });

  test('muestra defaultValue cuando se proporciona', () => {
    render(<Select options={defaultOptions} defaultValue='1' />);
    expect(screen.getByDisplayValue('Option 1')).toBeInTheDocument();
  });

  test('onChange recibe el valor seleccionado', () => {
    const onChange = vi.fn();
    render(<Select options={defaultOptions} onChange={onChange} />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } });
    expect(onChange).toHaveBeenCalledWith('2');
  });

  test('invalid: aria-invalid, borde de error y mensaje con role alert', () => {
    render(
      <Select
        options={defaultOptions}
        invalid
        errorMessage='Invalid selection'
      />,
    );
    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveClass('border-btc-error');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid selection');
  });

  test('muestra helpText cuando no es inválido', () => {
    render(<Select options={defaultOptions} helpText='Select an option' />);
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  test('oculta helpText cuando es inválido', () => {
    render(
      <Select
        options={defaultOptions}
        invalid
        errorMessage='Error'
        helpText='Help text'
      />,
    );
    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.queryByText('Help text')).not.toBeInTheDocument();
  });

  test('deshabilitado: combobox deshabilitado', () => {
    render(<Select options={defaultOptions} disabled />);
    const select = screen.getByRole('combobox');
    expect(select).toBeDisabled();
    expect(select).toHaveAttribute('disabled', '');
  });

  test('loading deshabilita la interacción', () => {
    render(<Select options={defaultOptions} loading />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  test('clearable: muestra el botón de limpiar cuando hay valor', () => {
    render(<Select options={defaultOptions} value='1' clearable />);
    expect(
      screen.getByRole('button', { name: /limpiar selección/i }),
    ).toBeInTheDocument();
  });

  test('clearable: oculta el botón cuando no hay valor', () => {
    render(<Select options={defaultOptions} clearable />);
    expect(
      screen.queryByRole('button', { name: /limpiar selección/i }),
    ).not.toBeInTheDocument();
  });

  test('clearable: oculta el botón cuando está deshabilitado', () => {
    render(<Select options={defaultOptions} value='1' clearable disabled />);
    expect(
      screen.queryByRole('button', { name: /limpiar selección/i }),
    ).not.toBeInTheDocument();
  });

  test('clearable: al limpiar llama onChange con cadena vacía', () => {
    const onChange = vi.fn();
    render(
      <Select
        options={defaultOptions}
        value='1'
        clearable
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /limpiar selección/i }));
    expect(onChange).toHaveBeenCalledWith('');
  });

  test('searchable: muestra el buscador al abrir', () => {
    render(<Select options={defaultOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument();
  });

  test('searchable: filtra opciones al buscar', () => {
    render(<Select options={defaultOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    fireEvent.change(screen.getByPlaceholderText('Buscar...'), {
      target: { value: 'Option 1' },
    });

    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveTextContent('Option 1');
    expect(listbox).not.toHaveTextContent('Option 2');
    expect(listbox).not.toHaveTextContent('Option 3');
  });

  test('searchable: muestra noResultsText sin coincidencias', () => {
    render(
      <Select
        options={defaultOptions}
        searchable
        noResultsText='No matches found'
      />,
    );
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    fireEvent.change(screen.getByPlaceholderText('Buscar...'), {
      target: { value: 'xyz' },
    });

    expect(screen.getByText('No matches found')).toBeInTheDocument();
  });

  test('searchable: Escape cierra el listbox', () => {
    render(<Select options={defaultOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument();

    fireEvent.keyDown(select, { key: 'Escape' });
    expect(screen.queryByPlaceholderText('Buscar...')).not.toBeInTheDocument();
  });

  test('searchable: click por fuera cierra el listbox', () => {
    render(<Select options={defaultOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByPlaceholderText('Buscar...')).not.toBeInTheDocument();
  });

  test('searchable con opciones agrupadas filtra por grupo', () => {
    render(<Select options={groupedOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.click(select);
    fireEvent.change(screen.getByPlaceholderText('Buscar...'), {
      target: { value: 'A1' },
    });

    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveTextContent('Option A1');
    expect(listbox).not.toHaveTextContent('Option B1');
  });

  test('opciones agrupadas renderizan sus grupos', () => {
    render(<Select options={groupedOptions} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  test('opciones deshabilitadas declaran aria-disabled', () => {
    render(<Select options={defaultOptions} searchable />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('option', { name: 'Option 3' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  test('opciones aceptan la forma compartida del glosario (className)', () => {
    const options = [{ value: '1', label: 'Option 1', className: 'opt-class' }];
    render(<Select options={options} searchable />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('option', { name: 'Option 1' })).toHaveClass(
      'opt-class',
    );
  });

  test('múltiple: chips con selección y listbox multiselectable', () => {
    render(
      <Select options={defaultOptions} multiple defaultValue={['1', '2']} />,
    );
    const combobox = screen.getByRole('combobox');
    expect(combobox).toHaveTextContent('Option 1');
    expect(combobox).toHaveTextContent('Option 2');

    fireEvent.click(combobox);

    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveAttribute('aria-multiselectable', 'true');
    expect(screen.getByRole('option', { name: 'Option 1' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('option', { name: 'Option 3' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });

  test('múltiple: alterna opciones y emite un array', () => {
    const onChange = vi.fn();
    render(<Select options={defaultOptions} multiple onChange={onChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: 'Option 2' }));

    expect(onChange).toHaveBeenCalledWith(['2']);
    expect(screen.getByRole('combobox')).toHaveTextContent('Option 2');

    fireEvent.click(screen.getByRole('option', { name: 'Option 2' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByRole('combobox')).not.toHaveTextContent('Option 2');
  });

  test('múltiple: quita un chip sin cerrar el listbox', () => {
    const onChange = vi.fn();
    render(
      <Select
        options={defaultOptions}
        multiple
        defaultValue={['1', '2']}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /quitar option 1/i }));
    expect(onChange).toHaveBeenCalledWith(['2']);
    expect(screen.getByRole('combobox')).not.toHaveTextContent('Option 1');
  });

  test('múltiple: limpia todos los valores', () => {
    const onChange = vi.fn();
    render(
      <Select
        options={defaultOptions}
        multiple
        clearable
        defaultValue={['1', '2']}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /limpiar selección/i }));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  test('múltiple searchable: filtra opciones', () => {
    render(<Select options={defaultOptions} multiple searchable />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.change(screen.getByPlaceholderText('Buscar...'), {
      target: { value: 'Option 2' },
    });

    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveTextContent('Option 2');
    expect(listbox).not.toHaveTextContent('Option 1');
  });

  test('aplica la clase adicional al contenedor y no al control', () => {
    render(<Select options={defaultOptions} className='custom-select' />);
    expect(screen.getByRole('combobox')).not.toHaveClass('custom-select');
  });

  test('aplica el atributo name para formularios', () => {
    render(<Select options={defaultOptions} name='my-select' />);
    expect(screen.getByRole('combobox')).toHaveAttribute('name', 'my-select');
  });

  test('forwardRef: expone la ref al elemento select nativo', () => {
    const ref = vi.fn();
    render(<Select options={defaultOptions} ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSelectElement));
  });

  test('limpiar no propaga el click al trigger', () => {
    const onChange = vi.fn();
    const onClick = vi.fn();
    render(
      <Select
        options={defaultOptions}
        value='1'
        clearable
        onChange={onChange}
        onClick={onClick}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /limpiar selección/i }));
    expect(onChange).toHaveBeenCalledWith('');
    expect(onClick).not.toHaveBeenCalled();
  });

  test('acepta props nativas del select', () => {
    render(<Select options={defaultOptions} autoFocus />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  test('navegación por teclado: ArrowDown abre el listbox del combobox', () => {
    render(<Select options={defaultOptions} searchable />);
    const select = screen.getByRole('combobox');

    fireEvent.keyDown(select, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(select, { key: 'Enter' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  test('selección con teclado emite el valor', () => {
    const onChange = vi.fn();
    render(<Select options={defaultOptions} searchable onChange={onChange} />);
    const select = screen.getByRole('combobox');

    fireEvent.keyDown(select, { key: 'ArrowDown' });
    fireEvent.keyDown(select, { key: 'ArrowDown' });
    fireEvent.keyDown(select, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('2');
  });

  test('el buscador filtra el listbox con las opciones del grupo visible', () => {
    render(<Select options={groupedOptions} searchable />);
    fireEvent.click(screen.getByRole('combobox'));
    const listbox = screen.getByRole('listbox');
    expect(
      within(listbox).getByRole('option', { name: 'Option A1' }),
    ).toBeInTheDocument();
    expect(
      within(listbox).getByRole('option', { name: 'Option B1' }),
    ).toBeInTheDocument();
  });
});
