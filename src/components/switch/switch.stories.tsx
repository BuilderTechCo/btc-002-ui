import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Switch from './switch';
import type { SwitchProps, SwitchSize } from './switch.types';

const meta: Meta<SwitchProps> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del switch',
      table: { category: 'Contenido' },
    },
    hideLabel: {
      control: 'boolean',
      description: 'Oculta el label visualmente (sigue accesible)',
      table: { category: 'Contenido' },
    },
    checked: {
      control: 'boolean',
      description: 'Valor controlado',
      table: { category: 'Estado' },
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Valor inicial (no controlado)',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] as SwitchSize[],
      description: 'Tamaño del interruptor (subconjunto aplicable: sm–md–lg)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    onCheckedChange: {
      action: 'checkedChange',
      description: 'Callback con el estado checked (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<SwitchProps>;

export const Default: Story = {
  args: {
    label: 'Notificaciones',
  },
};

export const Checked: Story = {
  args: {
    label: 'Modo oscuro',
    defaultChecked: true,
  },
};

export const WithoutLabel: Story = {
  args: {
    label: 'Compacto',
    hideLabel: true,
  },
};

export const SizeSm: Story = {
  args: { label: 'Small', size: 'sm' },
};
export const SizeMd: Story = {
  args: { label: 'Medium (default)', size: 'md' },
};
export const SizeLg: Story = {
  args: { label: 'Large', size: 'lg' },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    disabled: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4'>
      {(['sm', 'md', 'lg'] as SwitchSize[]).map((size) => (
        <Switch key={size} size={size} label={`Size: ${size}`} />
      ))}
    </div>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [enabled, setEnabled] = useState(false);
    return (
      <Switch
        label={enabled ? 'Activado' : 'Desactivado'}
        checked={enabled}
        onCheckedChange={setEnabled}
      />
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
    <div className='flex flex-col gap-btc-4'>
      <Switch label='Notificaciones' defaultChecked />
      <Switch label='Modo avión' />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Notificaciones',
    size: 'md',
  },
};
