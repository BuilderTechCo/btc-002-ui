import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import TextField from './textfield';
import type {
  TextFieldProps,
  TextFieldAppearance,
  TextFieldSize,
} from './textfield.types';

const meta: Meta<TextFieldProps> = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['default', 'filled', 'outline'] as TextFieldAppearance[],
      description: 'Apariencia de la superficie del input (glosario v1.0.0)',
      table: { category: 'Apariencia', defaultValue: { summary: 'default' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] as TextFieldSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
      description: 'Tipo de input',
      table: { category: 'Contenido', defaultValue: { summary: 'text' } },
    },
    label: {
      control: 'text',
      description: 'Label visible del campo',
      table: { category: 'Contenido' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Texto de ayuda (se oculta cuando es inválido)',
      table: { category: 'Contenido' },
    },
    errorMessage: {
      control: 'text',
      description: 'Mensaje de error (role=alert + aria-describedby)',
      table: { category: 'Validación' },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de validación inválido',
      table: { category: 'Validación' },
    },
    required: {
      control: 'boolean',
      description: 'Marca el campo como requerido',
      table: { category: 'Validación' },
    },
    iconStart: {
      control: 'text',
      description: 'Nombre del icono inicial (ej: "mail")',
      table: { category: 'Iconos' },
    },
    iconStartCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono inicial',
      table: { category: 'Iconos' },
    },
    iconEnd: {
      control: 'text',
      description: 'Nombre del icono final (ej: "chevron-down")',
      table: { category: 'Iconos' },
    },
    iconEndCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono final',
      table: { category: 'Iconos' },
    },
    clearable: {
      control: 'boolean',
      description: 'Botón para vaciar el valor',
      table: { category: 'Estado' },
    },
    showPasswordToggle: {
      control: 'boolean',
      description: 'Toggle de visibilidad (solo type=password)',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilitado',
      table: { category: 'Estado' },
    },
    readOnly: {
      control: 'boolean',
      description: 'Solo lectura',
      table: { category: 'Estado' },
    },
    onChange: { action: 'change', table: { category: 'Eventos' } },
  },
};

export default meta;
type Story = StoryObj<TextFieldProps>;

// --- Stories Básicas ---
export const Default: Story = {
  args: { placeholder: 'Escribe texto...' },
};

export const WithLabel: Story = {
  args: {
    label: 'Correo',
    type: 'email',
    placeholder: 'tu@empresa.com',
  },
};

export const AppearanceDefault: Story = {
  args: { appearance: 'default', label: 'Default', placeholder: 'Default' },
};

export const AppearanceFilled: Story = {
  args: { appearance: 'filled', label: 'Filled', placeholder: 'Filled' },
};

export const AppearanceOutline: Story = {
  args: { appearance: 'outline', label: 'Outline', placeholder: 'Outline' },
};

// --- Tamaños ---
export const SizeSm: Story = {
  args: { size: 'sm', label: 'Small', placeholder: 'Small' },
};

export const SizeMd: Story = {
  args: { size: 'md', label: 'Medium (default)', placeholder: 'Medium' },
};

export const SizeLg: Story = {
  args: { size: 'lg', label: 'Large', placeholder: 'Large' },
};

// --- Validación ---
export const Invalid: Story = {
  args: {
    label: 'Correo',
    value: 'correo-invalido',
    invalid: true,
    errorMessage: 'Ingresa un correo válido',
    type: 'email',
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'Contraseña',
    type: 'password',
    helpText: 'Mínimo 8 caracteres',
  },
};

export const Required: Story = {
  args: {
    label: 'Campo requerido',
    placeholder: 'Este campo es obligatorio',
    required: true,
  },
};

// --- Estados ---
export const Disabled: Story = {
  args: { label: 'Deshabilitado', value: 'No editable', disabled: true },
};

export const ReadOnly: Story = {
  args: { label: 'Solo lectura', value: 'Valor precargado', readOnly: true },
};

// --- Iconos ---
export const WithIconStart: Story = {
  args: {
    label: 'Buscar',
    placeholder: 'Buscar...',
    iconStart: 'search',
    iconStartCategory: 'nav',
  },
};

export const WithIconEnd: Story = {
  args: {
    label: 'Sitio web',
    placeholder: 'https://example.com',
    iconEnd: 'external-link',
    iconEndCategory: 'action',
  },
};

// --- Comportamiento ---
export const Clearable: Story = {
  args: {
    label: 'Limpiable',
    placeholder: 'Escribe y limpia',
    clearable: true,
    value: 'Valor precargado',
  },
};

export const PasswordWithToggle: Story = {
  args: {
    label: 'Contraseña',
    type: 'password',
    placeholder: 'Ingresa tu contraseña',
    showPasswordToggle: true,
  },
};

// --- Matrices ---
export const AllAppearances: Story = {
  render: () => (
    <div className='flex w-64 flex-col gap-btc-4'>
      {(['default', 'filled', 'outline'] as TextFieldAppearance[]).map(
        (appearance) => (
          <TextField
            key={appearance}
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
    <div className='flex w-64 flex-col gap-btc-4'>
      {(['sm', 'md', 'lg'] as TextFieldSize[]).map((size) => (
        <TextField key={size} size={size} placeholder={`Tamaño: ${size}`} />
      ))}
    </div>
  ),
};

// --- Dark Mode ---
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='flex w-64 flex-col gap-btc-4'>
      {(['default', 'filled', 'outline'] as TextFieldAppearance[]).map(
        (appearance) => (
          <TextField
            key={appearance}
            appearance={appearance}
            placeholder={`Apariencia: ${appearance}`}
          />
        ),
      )}
    </div>
  ),
};

// --- Ejemplo de formulario ---
export const FormExample: Story = {
  render: () => (
    <form className='w-80 space-y-btc-4'>
      <TextField label='Nombre' placeholder='Nombre' required />
      <TextField label='Apellido' placeholder='Apellido' required />
      <TextField
        label='Correo'
        type='email'
        placeholder='nombre@empresa.com'
        required
      />
      <TextField
        label='Contraseña'
        type='password'
        placeholder='••••••••'
        showPasswordToggle
      />
      <TextField
        label='Buscar proyectos'
        placeholder='Buscar...'
        iconStart='search'
        iconStartCategory='nav'
        clearable
      />
    </form>
  ),
};

// --- Playground ---
export const Playground: Story = {
  args: {
    label: 'Campo de texto',
    placeholder: 'Escribe texto...',
    appearance: 'default',
    size: 'md',
    onChange: fn(),
  },
};
