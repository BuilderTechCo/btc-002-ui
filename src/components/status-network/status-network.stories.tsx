import type { Meta, StoryObj } from '@storybook/react';
import StatusNetwork from './status-network';
import type {
  StatusNetworkProps,
  StatusNetworkStatus,
  StatusNetworkSize,
} from './status-network.types';

const statuses = ['operational', 'degraded', 'outage', 'maintenance'] as const;
const sizes = ['sm', 'md'] as const;

const meta: Meta<StatusNetworkProps> = {
  title: 'Components/StatusNetwork',
  component: StatusNetwork,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: [...statuses],
      description:
        'Estado de la red o del servicio (semántica de dominio; mapea a success/warning/danger/info)',
      table: {
        category: 'Contenido',
        defaultValue: { summary: 'operational' },
      },
    },
    title: {
      control: 'text',
      description: 'Título del estado (por defecto, el título del estado)',
      table: { category: 'Contenido' },
    },
    message: {
      control: 'text',
      description: 'Mensaje opcional que complementa el estado',
      table: { category: 'Contenido' },
    },
    size: {
      control: 'select',
      options: [...sizes],
      description: 'Tamaño del indicador (tipografía del título)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
  },
};

export default meta;
type Story = StoryObj<StatusNetworkProps>;

export const Default: Story = {
  args: {
    status: 'operational',
    message: 'Todos los sistemas funcionan con normalidad.',
  },
};

export const Operational: Story = {
  args: {
    status: 'operational',
    message: 'Todos los sistemas funcionan con normalidad.',
  },
};

export const Degraded: Story = {
  args: {
    status: 'degraded',
    message: 'Latencia elevada en la región eu-oeste.',
  },
};

export const Outage: Story = {
  args: {
    status: 'outage',
    title: 'Interrupción total',
    message: 'Estamos trabajando para restablecer el servicio.',
  },
};

export const Maintenance: Story = {
  args: {
    status: 'maintenance',
    message: 'Ventana de mantenimiento programado hasta las 18:00 UTC.',
  },
};

export const AllStatuses: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3'>
      {([...statuses] as StatusNetworkStatus[]).map((status) => (
        <StatusNetwork key={status} status={status} />
      ))}
    </div>
  ),
};

export const SmallSize: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3'>
      <StatusNetwork size='sm' status='operational' />
      <StatusNetwork
        size='sm'
        status='degraded'
        message='Revisado hace 2 minutos'
      />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3'>
      {([...sizes] as StatusNetworkSize[]).map((size) => (
        <StatusNetwork key={size} size={size} status='operational' />
      ))}
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div className='flex w-80 flex-col gap-btc-4'>
      <StatusNetwork
        status='operational'
        title='API principal'
        message='99,98 % de disponibilidad en 30 días'
      />
      <StatusNetwork
        status='degraded'
        title='CDN de documentos'
        message='Rendimiento reducido'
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
    <div className='flex flex-col gap-btc-3'>
      {([...statuses] as StatusNetworkStatus[]).map((status) => (
        <StatusNetwork key={status} status={status} />
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    status: 'operational',
    size: 'md',
    message: 'Todos los sistemas funcionan con normalidad.',
  },
};
