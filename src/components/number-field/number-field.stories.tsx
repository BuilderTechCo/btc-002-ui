import type { Meta, StoryObj } from '@storybook/react';
import NumberField from './number-field';
import type { NumberFieldProps, NumberFieldSize } from './number-field.types';

const meta: Meta<NumberFieldProps> = {
  title: 'Components/NumberField',
  component: NumberField,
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
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as NumberFieldSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    min: {
      control: 'number',
      description: 'Valor mínimo',
      table: { category: 'Contenido' },
    },
    max: {
      control: 'number',
      description: 'Valor máximo',
      table: { category: 'Contenido' },
    },
    step: {
      control: 'number',
      description: 'Incremento/decremento',
      table: { category: 'Contenido', defaultValue: { summary: '1' } },
    },
    showSteppers: {
      control: 'boolean',
      description: 'Mostrar botones +/−',
      table: { category: 'Contenido' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onValueChange: {
      action: 'valueChange',
      description: 'Callback con el valor parseado (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<NumberFieldProps>;

export const Default: Story = {
  args: {
    label: 'Cantidad',
    placeholder: '0',
  },
};

export const WithSteppers: Story = {
  args: {
    label: 'Cantidad',
    defaultValue: 1,
    min: 1,
    max: 10,
    step: 1,
    showSteppers: true,
    helpText: 'Entre 1 y 10',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Edad',
    value: 300,
    invalid: true,
    errorMessage: 'La edad debe estar entre 0 y 120',
  },
};

export const SizeXs: Story = {
  args: { label: 'Extra small', size: 'xs', placeholder: '0' },
};
export const SizeSm: Story = {
  args: { label: 'Small', size: 'sm', placeholder: '0' },
};
export const SizeMd: Story = {
  args: { label: 'Medium (default)', size: 'md', placeholder: '0' },
};
export const SizeLg: Story = {
  args: { label: 'Large', size: 'lg', placeholder: '0' },
};
export const SizeXl: Story = {
  args: { label: 'Extra large', size: 'xl', placeholder: '0' },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    defaultValue: 5,
    disabled: true,
  },
};

export const WithHelpText: Story = {
  args: {
    label: 'Precio',
    placeholder: '0.00',
    step: 0.01,
    min: 0,
    helpText: 'Introduce un importe en euros',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-80'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as NumberFieldSize[]).map((size) => (
        <NumberField key={size} size={size} placeholder={`Size: ${size}`} />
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
      <NumberField label='Cantidad' placeholder='0' />
      <NumberField
        label='Edad'
        invalid
        errorMessage='La edad debe estar entre 0 y 120'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Cantidad',
    placeholder: '0',
    size: 'md',
    step: 1,
  },
};
