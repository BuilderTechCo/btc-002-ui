import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Slider from './slider';
import type { SliderProps } from './slider.types';

const meta: Meta<SliderProps> = {
  title: 'Components/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del slider',
      table: { category: 'Contenido' },
    },
    min: {
      control: 'number',
      description: 'Valor mínimo',
      table: { category: 'Contenido', defaultValue: { summary: '0' } },
    },
    max: {
      control: 'number',
      description: 'Valor máximo',
      table: { category: 'Contenido', defaultValue: { summary: '100' } },
    },
    step: {
      control: 'number',
      description: 'Incremento del valor',
      table: { category: 'Contenido', defaultValue: { summary: '1' } },
    },
    showValue: {
      control: 'boolean',
      description: 'Muestra el valor actual junto al label',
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
type Story = StoryObj<SliderProps>;

export const Default: Story = {
  args: {
    label: 'Volumen',
    'aria-label': 'Volumen',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Presupuesto',
    min: 0,
    max: 5000,
    step: 100,
    defaultValue: 1000,
    showValue: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    defaultValue: 40,
    disabled: true,
  },
};

export const CustomRange: Story = {
  args: {
    label: 'Calificación',
    min: 1,
    max: 5,
    step: 1,
    defaultValue: 3,
    showValue: true,
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState(50);
    return (
      <div className='w-64'>
        <Slider
          label='Valor controlado'
          showValue
          value={value}
          onValueChange={setValue}
        />
      </div>
    );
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
    <div className='w-64'>
      <Slider label='Volumen' defaultValue={70} showValue />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Volumen',
    min: 0,
    max: 100,
    step: 1,
  },
};
