import type { Meta, StoryObj } from '@storybook/react';
import PasswordField from './password-field';
import type {
  PasswordFieldProps,
  PasswordFieldSize,
} from './password-field.types';

const meta: Meta<PasswordFieldProps> = {
  title: 'Components/PasswordField',
  component: PasswordField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del input',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Texto de ayuda (oculto cuando el campo es inválido)',
      table: { category: 'Contenido' },
    },
    errorMessage: {
      control: 'text',
      description: 'Mensaje de error (role=alert)',
      table: { category: 'Estado' },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de validación inválida',
      table: { category: 'Estado' },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as PasswordFieldSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    showToggle: {
      control: 'boolean',
      description: 'Mostrar botón de visibilidad',
      table: { category: 'Contenido', defaultValue: { summary: 'true' } },
    },
    showRequirements: {
      control: 'boolean',
      description: 'Mostrar guía estática de requisitos',
      table: { category: 'Contenido' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onValueChange: {
      action: 'valueChange',
      description: 'Callback con el valor (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<PasswordFieldProps>;

export const Default: Story = {
  args: {
    label: 'Contraseña',
    placeholder: 'Introduce tu contraseña',
    autoComplete: 'current-password',
  },
};

export const WithRequirements: Story = {
  args: {
    label: 'Nueva contraseña',
    placeholder: 'Introduce una contraseña segura',
    autoComplete: 'new-password',
    showRequirements: true,
    helpText: 'Usa una combinación única de caracteres',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Contraseña',
    defaultValue: '1234',
    invalid: true,
    errorMessage: 'La contraseña es incorrecta',
    autoComplete: 'current-password',
  },
};

export const SizeXs: Story = {
  args: { label: 'Extra small', size: 'xs', placeholder: '••••••' },
};
export const SizeSm: Story = {
  args: { label: 'Small', size: 'sm', placeholder: '••••••' },
};
export const SizeMd: Story = {
  args: { label: 'Medium (default)', size: 'md', placeholder: '••••••' },
};
export const SizeLg: Story = {
  args: { label: 'Large', size: 'lg', placeholder: '••••••' },
};
export const SizeXl: Story = {
  args: { label: 'Extra large', size: 'xl', placeholder: '••••••' },
};

export const WithoutToggle: Story = {
  args: {
    label: 'Contraseña',
    showToggle: false,
    autoComplete: 'current-password',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    defaultValue: 'no-editable',
    disabled: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-80'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as PasswordFieldSize[]).map((size) => (
        <PasswordField key={size} size={size} placeholder='••••••' />
      ))}
    </div>
  ),
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='flex flex-col gap-btc-4 w-80'>
      <PasswordField label='Contraseña' autoComplete='current-password' />
      <PasswordField
        label='Contraseña'
        invalid
        errorMessage='La contraseña es incorrecta'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Contraseña',
    placeholder: 'Introduce tu contraseña',
    size: 'md',
    autoComplete: 'current-password',
  },
};
