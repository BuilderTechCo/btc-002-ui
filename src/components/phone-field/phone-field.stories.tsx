import type { Meta, StoryObj } from '@storybook/react';
import PhoneField from './phone-field';
import type { PhoneFieldProps, PhoneFieldSize } from './phone-field.types';

const meta: Meta<PhoneFieldProps> = {
  title: 'Components/PhoneField',
  component: PhoneField,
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
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as PhoneFieldSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    countryCode: {
      control: 'text',
      description: 'Prefijo visual no editable (ej: +34)',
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
type Story = StoryObj<PhoneFieldProps>;

export const Default: Story = {
  args: {
    label: 'Teléfono',
    placeholder: '600 000 000',
  },
};

export const WithCountryCode: Story = {
  args: {
    label: 'Teléfono',
    countryCode: '+34',
    placeholder: '600 000 000',
    helpText: 'Introduce el número sin prefijo',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Teléfono',
    countryCode: '+34',
    defaultValue: '600 00',
    invalid: true,
    errorMessage: 'El número está incompleto',
  },
};

export const SizeXs: Story = {
  args: { label: 'Extra small', size: 'xs', placeholder: '600 000 000' },
};
export const SizeSm: Story = {
  args: { label: 'Small', size: 'sm', placeholder: '600 000 000' },
};
export const SizeMd: Story = {
  args: { label: 'Medium (default)', size: 'md', placeholder: '600 000 000' },
};
export const SizeLg: Story = {
  args: { label: 'Large', size: 'lg', placeholder: '600 000 000' },
};
export const SizeXl: Story = {
  args: { label: 'Extra large', size: 'xl', placeholder: '600 000 000' },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    defaultValue: '600 000 000',
    disabled: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-80'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as PhoneFieldSize[]).map((size) => (
        <PhoneField key={size} size={size} placeholder={`Size: ${size}`} />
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
      <PhoneField label='Teléfono' placeholder='600 000 000' />
      <PhoneField
        label='Teléfono'
        invalid
        errorMessage='El número está incompleto'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Teléfono',
    placeholder: '600 000 000',
    size: 'md',
  },
};
