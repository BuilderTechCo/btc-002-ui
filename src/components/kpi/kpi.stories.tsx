import type { Meta, StoryObj } from '@storybook/react';
import Kpi from './kpi';
import type { KpiProps, KpiSize, KpiGoodWhen } from './kpi.types';

const meta: Meta<KpiProps> = {
  title: 'Components/Kpi',
  component: Kpi,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Etiqueta del indicador',
      table: { category: 'Contenido' },
    },
    value: {
      control: 'text',
      description: 'Valor principal (texto o nodo)',
      table: { category: 'Contenido' },
    },
    change: {
      control: 'text',
      description:
        'Texto de variación (ej: "+12%"); vacío o ausente → delta neutro',
      table: { category: 'Contenido' },
    },
    goodWhen: {
      control: 'select',
      options: ['up', 'down'] as KpiGoodWhen[],
      description:
        'Dirección favorable del cambio; el tono del delta se deriva',
      table: { category: 'Estado', defaultValue: { summary: 'up' } },
    },
    hint: {
      control: 'text',
      description: 'Texto de ayuda adicional',
      table: { category: 'Contenido' },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] as KpiSize[],
      description: 'Tamaño de la tarjeta',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
  },
};

export default meta;
type Story = StoryObj<KpiProps>;

export const Default: Story = {
  args: {
    label: 'Obras activas',
    value: '14',
  },
};

export const ChangeUp: Story = {
  args: {
    label: 'Ingresos del mes',
    value: '1.200,00 €',
    change: '+12%',
  },
};

export const ChangeDown: Story = {
  args: {
    label: 'Coste por m²',
    value: '482,00 €',
    change: '-4,2%',
  },
};

export const ChangeFlat: Story = {
  args: {
    label: 'Pendientes de cobro',
    value: '9.450 €',
    change: '0%',
    hint: 'Sin cambios esta semana',
  },
};

export const GoodWhenDown: Story = {
  args: {
    label: 'Coste por lead',
    value: '18,40 €',
    change: '+8%',
    goodWhen: 'down',
    hint: 'El alza del coste es desfavorable',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Obras activas',
    value: '14',
    change: '+2',
    hint: 'Actualizado hace 5 minutos',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-72'>
      {(['sm', 'md', 'lg'] as KpiSize[]).map((size) => (
        <Kpi
          key={size}
          size={size}
          label={`Tamaño ${size}`}
          value='1.200,00 €'
          change='+12%'
        />
      ))}
    </div>
  ),
};

export const DashboardExample: Story = {
  render: () => (
    <div className='grid grid-cols-2 gap-btc-4 w-96'>
      <Kpi label='Ingresos' value='84.300 €' change='+8%' />
      <Kpi label='Costes' value='32.100 €' change='+2%' goodWhen='down' />
      <Kpi label='Obras activas' value='14' hint='En 5 municipios' />
      <Kpi
        label='Pendientes de cobro'
        value='9.450 €'
        change='-12%'
        goodWhen='down'
        hint='Sin cambios esta semana'
      />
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
    <div className='grid grid-cols-2 gap-btc-4 w-96'>
      <Kpi label='Ingresos' value='84.300 €' change='+8%' />
      <Kpi label='Costes' value='32.100 €' change='-3%' />
      <Kpi
        label='Coste por lead'
        value='18,40 €'
        change='+8%'
        goodWhen='down'
      />
      <Kpi label='Obras activas' value='14' hint='En 5 municipios' />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Obras activas',
    value: '14',
    size: 'md',
    goodWhen: 'up',
  },
};
