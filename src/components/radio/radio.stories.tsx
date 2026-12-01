import type { Meta, StoryObj } from '@storybook/react';
import Radio, { RadioGroup } from './radio';
import type { RadioGroupOrientation, RadioGroupProps } from './radio.types';

const meta: Meta<RadioGroupProps> = {
  title: 'Components/Radio',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del grupo',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Texto de ayuda (oculto cuando el grupo es inválido)',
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
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'] as RadioGroupOrientation[],
      description: 'Orientación de las opciones',
      table: { category: 'Apariencia', defaultValue: { summary: 'vertical' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita todas las opciones',
      table: { category: 'Estado' },
    },
    required: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onValueChange: {
      action: 'valueChange',
      description: 'Callback con el valor seleccionado (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<RadioGroupProps>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value='estandar' label='Estándar (3-5 días)' />
      <Radio value='express' label='Express (24h)' />
    </RadioGroup>
  ),
  args: {
    label: 'Opción de envío',
  },
};

export const WithDescriptions: Story = {
  render: () => (
    <RadioGroup label='Frecuencia'>
      <Radio
        value='diaria'
        label='Diaria'
        description='Notificación cada día'
      />
      <Radio value='semanal' label='Semanal' description='Resumen los lunes' />
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <RadioGroup label='Tamaño' orientation='horizontal' defaultValue='md'>
      <Radio value='sm' label='S' />
      <Radio value='md' label='M' />
      <Radio value='lg' label='L' />
    </RadioGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <RadioGroup
      label='Opción de envío'
      invalid
      errorMessage='Selecciona una opción de envío'
    >
      <Radio value='estandar' label='Estándar (3-5 días)' />
      <Radio value='express' label='Express (24h)' />
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup label='Opción de envío' disabled defaultValue='estandar'>
      <Radio value='estandar' label='Estándar (3-5 días)' />
      <Radio value='express' label='Express (24h)' />
    </RadioGroup>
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
    <RadioGroup label='Opción de envío' defaultValue='express'>
      <Radio value='estandar' label='Estándar (3-5 días)' />
      <Radio value='express' label='Express (24h)' />
    </RadioGroup>
  ),
};

export const Playground: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value='estandar' label='Estándar (3-5 días)' />
      <Radio value='express' label='Express (24h)' />
    </RadioGroup>
  ),
  args: {
    label: 'Opción de envío',
    orientation: 'vertical',
  },
};
