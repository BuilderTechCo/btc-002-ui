import type { Meta, StoryObj } from '@storybook/react';
import Checkbox from './checkbox';
import type { CheckboxProps } from './checkbox.types';

const meta: Meta<CheckboxProps> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del checkbox',
      table: { category: 'Contenido' },
    },
    description: {
      control: 'text',
      description: 'Descripción secundaria',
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
    indeterminate: {
      control: 'boolean',
      description: 'Estado indeterminado (visual y nativo)',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onCheckedChange: {
      action: 'checkedChange',
      description: 'Callback con el estado checked (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<CheckboxProps>;

export const Default: Story = {
  args: {
    label: 'Aceptar términos',
  },
};

export const Checked: Story = {
  args: {
    label: 'Suscribirse al boletín',
    defaultChecked: true,
  },
};

export const WithDescription: Story = {
  args: {
    label: 'Novedades',
    description: 'Recibe un resumen semanal por correo',
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Seleccionar todos',
    indeterminate: true,
  },
};

export const Invalid: Story = {
  args: {
    label: 'Aceptar términos',
    invalid: true,
    errorMessage: 'Debes aceptar los términos para continuar',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Opción no disponible',
    disabled: true,
  },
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
    <div className='flex flex-col gap-btc-4'>
      <Checkbox label='Aceptar términos' defaultChecked />
      <Checkbox
        label='Novedades'
        description='Recibe un resumen semanal por correo'
      />
      <Checkbox
        label='Aceptar términos'
        invalid
        errorMessage='Debes aceptar los términos para continuar'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Aceptar términos',
  },
};
