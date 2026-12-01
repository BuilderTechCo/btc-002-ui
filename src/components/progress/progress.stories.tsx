import type { Meta, StoryObj } from '@storybook/react';
import Progress from './progress';
import type {
  ProgressProps,
  ProgressTone,
  ProgressSize,
} from './progress.types';

const tones = ['brand', 'success', 'warning', 'danger', 'info'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const meta: Meta<ProgressProps> = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: [...tones],
      description: 'Color semántico del relleno',
      table: { category: 'Apariencia', defaultValue: { summary: 'brand' } },
    },
    size: {
      control: 'select',
      options: [...sizes],
      description: 'Tamaño de la barra (altura del track)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    value: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Valor actual; sin value la barra es indeterminada',
      table: { category: 'Contenido' },
    },
    max: {
      control: { type: 'number', min: 1 },
      description: 'Valor máximo de la escala',
      table: { category: 'Contenido', defaultValue: { summary: '100' } },
    },
    label: {
      control: 'text',
      description: 'Etiqueta accesible de la barra (aria-label)',
      table: { category: 'Contenido' },
    },
    showValue: {
      control: 'boolean',
      description: 'Muestra el porcentaje junto a la barra (solo determinada)',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
  },
};

export default meta;
type Story = StoryObj<ProgressProps>;

export const Default: Story = {
  args: {
    label: 'Progreso',
    value: 60,
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Cargando datos',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Subida de archivos',
    value: 75,
    showValue: true,
  },
};

export const ToneBrand: Story = {
  args: { label: 'Progreso marca', value: 60, tone: 'brand', showValue: true },
};

export const ToneSuccess: Story = {
  args: {
    label: 'Sincronización completada',
    value: 100,
    tone: 'success',
    showValue: true,
  },
};

export const ToneWarning: Story = {
  args: {
    label: 'Cuota al límite',
    value: 90,
    tone: 'warning',
    showValue: true,
  },
};

export const ToneDanger: Story = {
  args: { label: 'Error de sincronización', value: 30, tone: 'danger' },
};

export const ToneInfo: Story = {
  args: { label: 'Descargando recursos', value: 45, tone: 'info' },
};

export const AllTones: Story = {
  render: () => (
    <div className='flex w-80 flex-col gap-btc-4'>
      {([...tones] as ProgressTone[]).map((tone) => (
        <Progress
          key={tone}
          label={`Progreso ${tone}`}
          value={50}
          tone={tone}
        />
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex w-80 flex-col gap-btc-4'>
      {([...sizes] as ProgressSize[]).map((size) => (
        <Progress
          key={size}
          label={`Progreso ${size}`}
          value={65}
          size={size}
        />
      ))}
    </div>
  ),
};

export const CustomMax: Story = {
  render: () => (
    <div className='flex w-80 flex-col gap-btc-4'>
      <Progress label='Pasos del formulario' value={2} max={4} showValue />
      <Progress label='Consultando red' />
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
    <div className='flex w-80 flex-col gap-btc-4'>
      {([...tones] as ProgressTone[]).map((tone) => (
        <Progress
          key={tone}
          label={`Progreso ${tone}`}
          value={50}
          tone={tone}
        />
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Progreso',
    value: 50,
    max: 100,
    tone: 'brand',
    size: 'md',
    showValue: false,
  },
};
