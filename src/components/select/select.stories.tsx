import type { ComponentType } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import Select from './select';
import type {
  SelectProps,
  SelectOption,
  SelectGroup,
  SelectAppearance,
  SelectSize,
} from './select.types';

const meta: Meta<SelectProps> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['default', 'filled', 'outline'] as SelectAppearance[],
      description: 'Apariencia de la superficie del trigger (glosario v1.0.0)',
      table: { category: 'Apariencia', defaultValue: { summary: 'default' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] as SelectSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    label: {
      control: 'text',
      description: 'Label visible del campo',
      table: { category: 'Contenido' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder cuando no hay selección',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Descripción de ayuda',
      table: { category: 'Contenido' },
    },
    noResultsText: {
      control: 'text',
      description: 'Texto cuando no hay resultados en la búsqueda',
      table: { category: 'Contenido' },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de validación inválido',
      table: { category: 'Validación' },
    },
    errorMessage: {
      control: 'text',
      description: 'Mensaje de error (role=alert + aria-describedby)',
      table: { category: 'Validación' },
    },
    required: {
      control: 'boolean',
      description: 'Marca el campo como requerido',
      table: { category: 'Validación' },
    },
    multiple: {
      control: 'boolean',
      description: 'Permitir múltiples selecciones (chips)',
      table: { category: 'Estado' },
    },
    clearable: {
      control: 'boolean',
      description: 'Botón para limpiar la selección',
      table: { category: 'Estado' },
    },
    searchable: {
      control: 'boolean',
      description: 'Búsqueda/filtrado de opciones',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilitado',
      table: { category: 'Estado' },
    },
    loading: {
      control: 'boolean',
      description: 'Estado de carga (deshabilita la interacción)',
      table: { category: 'Estado' },
    },
    onChange: { action: 'change', table: { category: 'Eventos' } },
  },
};

export default meta;
type Story = StoryObj<SelectProps>;

const simpleOptions: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
];

const groupedOptions: SelectGroup[] = [
  {
    label: 'Fruits',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
    ],
  },
  {
    label: 'Vegetables',
    options: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
    ],
  },
];

// --- Stories Básicas ---
export const Default: Story = {
  args: {
    options: simpleOptions,
    placeholder: 'Select an option...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Choose Option',
    options: simpleOptions,
    placeholder: 'Select...',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Preselected',
    options: simpleOptions,
    value: '2',
  },
};

// --- Apariencia ---
export const AppearanceDefault: Story = {
  args: { label: 'Default', options: simpleOptions, appearance: 'default' },
};

export const AppearanceFilled: Story = {
  args: { label: 'Filled', options: simpleOptions, appearance: 'filled' },
};

export const AppearanceOutline: Story = {
  args: { label: 'Outline', options: simpleOptions, appearance: 'outline' },
};

// --- Tamaños ---
export const SizeSm: Story = {
  args: { label: 'Small', options: simpleOptions, size: 'sm' },
};

export const SizeMd: Story = {
  args: { label: 'Medium (default)', options: simpleOptions, size: 'md' },
};

export const SizeLg: Story = {
  args: { label: 'Large', options: simpleOptions, size: 'lg' },
};

// --- Validación ---
export const Invalid: Story = {
  args: {
    label: 'With Error',
    options: simpleOptions,
    invalid: true,
    errorMessage: 'Please select a valid option',
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'With Help',
    options: simpleOptions,
    helpText: 'Choose one of the available options',
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    options: simpleOptions,
    required: true,
  },
};

// --- Estados ---
export const Disabled: Story = {
  args: { label: 'Disabled', options: simpleOptions, disabled: true },
};

export const Loading: Story = {
  args: { label: 'Loading', options: simpleOptions, loading: true },
};

// --- Modos de selección ---
export const Multiple: Story = {
  args: {
    label: 'Multiple Select',
    options: simpleOptions,
    multiple: true,
    defaultValue: ['1', '2'],
    placeholder: 'Select multiple...',
  },
};

export const MultipleSearchable: Story = {
  args: {
    label: 'Multiple & Searchable',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'orange', label: 'Orange' },
      { value: 'grape', label: 'Grape' },
      { value: 'mango', label: 'Mango' },
      { value: 'pineapple', label: 'Pineapple' },
    ],
    multiple: true,
    searchable: true,
    defaultValue: ['apple', 'mango'],
    clearable: true,
  },
};

export const Clearable: Story = {
  args: {
    label: 'Clearable',
    options: simpleOptions,
    value: '1',
    clearable: true,
  },
};

export const Searchable: Story = {
  args: {
    label: 'Searchable',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'orange', label: 'Orange' },
      { value: 'grape', label: 'Grape' },
      { value: 'mango', label: 'Mango' },
      { value: 'pineapple', label: 'Pineapple' },
    ],
    searchable: true,
    placeholder: 'Search fruits...',
  },
};

export const Grouped: Story = {
  args: {
    label: 'Grouped Options',
    options: groupedOptions,
    placeholder: 'Select a category...',
  },
};

export const GroupedSearchable: Story = {
  args: {
    label: 'Grouped & Searchable',
    options: groupedOptions,
    searchable: true,
    placeholder: 'Search all...',
  },
};

export const WithDisabledOptions: Story = {
  args: {
    label: 'Some Disabled',
    options: [
      { value: '1', label: 'Available Option 1' },
      { value: '2', label: 'Disabled Option', disabled: true },
      { value: '3', label: 'Available Option 2' },
      { value: '4', label: 'Another Disabled', disabled: true },
    ],
    placeholder: 'Select...',
  },
};

export const WithOptionIcons: Story = {
  args: {
    label: 'Options with icons',
    options: [
      {
        value: 'user',
        label: 'Users',
        iconStart: 'users',
        iconStartCategory: 'nav',
      },
      {
        value: 'folder',
        label: 'Projects',
        iconStart: 'folder',
        iconStartCategory: 'nav',
      },
      {
        value: 'card',
        label: 'Billing',
        iconStart: 'credit-card',
        iconStartCategory: 'nav',
        iconEnd: 'external-link',
        iconEndCategory: 'action',
      },
    ],
    searchable: true,
    placeholder: 'Select a section...',
  },
};

// --- Matrices ---
export const AllAppearances: Story = {
  render: () => (
    <div className='flex w-72 flex-col gap-btc-4'>
      {(['default', 'filled', 'outline'] as SelectAppearance[]).map(
        (appearance) => (
          <Select
            key={appearance}
            options={simpleOptions}
            appearance={appearance}
            placeholder={`Apariencia: ${appearance}`}
          />
        ),
      )}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex w-72 flex-col gap-btc-4'>
      {(['sm', 'md', 'lg'] as SelectSize[]).map((size) => (
        <Select
          key={size}
          options={simpleOptions}
          size={size}
          placeholder={`Tamaño: ${size}`}
        />
      ))}
    </div>
  ),
};

// --- Dark Mode ---
export const DarkMode: Story = {
  decorators: [
    // Con props en unión (Single | Multiple) el parámetro no se infiere: se anota
    (Story: ComponentType) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='flex w-72 flex-col gap-btc-4'>
      {(['default', 'filled', 'outline'] as SelectAppearance[]).map(
        (appearance) => (
          <Select
            key={appearance}
            options={simpleOptions}
            appearance={appearance}
            placeholder={`Apariencia: ${appearance}`}
          />
        ),
      )}
    </div>
  ),
};

// --- Playground ---
export const Playground: Story = {
  args: {
    label: 'Rol',
    options: simpleOptions,
    placeholder: 'Seleccionar...',
    appearance: 'default',
    size: 'md',
    onChange: fn(),
  },
};
