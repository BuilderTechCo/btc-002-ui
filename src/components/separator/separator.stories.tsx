import type { Meta, StoryObj } from '@storybook/react';
import Separator from './separator';
import type {
  SeparatorProps,
  SeparatorStroke,
  SeparatorSize,
} from './separator.types';

const strokes: SeparatorStroke[] = ['solid', 'dashed', 'dotted'];
const sizes: SeparatorSize[] = ['sm', 'md'];

const meta: Meta<SeparatorProps> = {
  title: 'Components/Separator',
  component: Separator,
  parameters: {
    // Los separadores horizontales usan w-full/flex-1 y necesitan un
    // contenedor con ancho definido para que las líneas sean visibles.
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Orientación de la línea',
      table: {
        category: 'Apariencia',
        defaultValue: { summary: 'horizontal' },
      },
    },
    stroke: {
      control: 'select',
      options: strokes,
      description: 'Estilo de la línea',
      table: { category: 'Apariencia', defaultValue: { summary: 'solid' } },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'Grosor de la línea (md equivale al antiguo thick)',
      table: { category: 'Apariencia', defaultValue: { summary: 'sm' } },
    },
    decorative: {
      control: 'boolean',
      description: 'Sin rol semántico (role=none)',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
    label: {
      control: 'text',
      description: 'Texto visible centrado (requiere decorative=false)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<SeparatorProps>;

export const Default: Story = {
  args: {},
};

export const StrokeSolid: Story = {
  args: { stroke: 'solid' },
};
export const StrokeDashed: Story = {
  args: { stroke: 'dashed' },
};
export const StrokeDotted: Story = {
  args: { stroke: 'dotted' },
};

export const SizeSm: Story = {
  args: { size: 'sm' },
};
export const SizeMd: Story = {
  args: { size: 'md' },
};

export const WithLabel: Story = {
  args: {
    label: 'Título de sección',
    decorative: false,
  },
};

export const WithLongLabel: Story = {
  args: {
    label: 'Un título de sección mucho más largo que se ajusta',
    decorative: false,
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    className: 'h-32',
  },
};

export const VerticalDashed: Story = {
  args: {
    orientation: 'vertical',
    stroke: 'dashed',
    className: 'h-32',
  },
};

export const VerticalMd: Story = {
  args: {
    orientation: 'vertical',
    size: 'md',
    className: 'h-32',
  },
};

export const AllStrokes: Story = {
  render: () => (
    <div className='space-y-btc-4'>
      {strokes.map((stroke) => (
        <div key={stroke}>
          <p className='text-btc-caption text-btc-text-secondary mb-btc-1'>
            stroke={stroke}
          </p>
          <Separator stroke={stroke} decorative={false} aria-label={stroke} />
        </div>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='space-y-btc-4'>
      {sizes.map((size) => (
        <div key={size}>
          <p className='text-btc-caption text-btc-text-secondary mb-btc-1'>
            size={size}
          </p>
          <Separator size={size} decorative={false} aria-label={size} />
        </div>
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
    <div className='space-y-btc-4'>
      <Separator decorative={false} aria-label='solid' />
      <Separator stroke='dashed' decorative={false} aria-label='dashed' />
      <Separator size='md' decorative={false} aria-label='md' />
    </div>
  ),
};

export const InCard: Story = {
  render: () => (
    <div className='w-80'>
      <div className='p-btc-4 bg-btc-surface border border-btc-border-default rounded-btc-lg space-y-btc-4'>
        <div>
          <h3 className='text-btc-h4 font-semibold text-btc-text-primary'>
            Card Title
          </h3>
          <p className='text-btc-body text-btc-text-secondary mt-btc-1'>
            Some content in the card.
          </p>
        </div>
        <Separator />
        <div>
          <h3 className='text-btc-h4 font-semibold text-btc-text-primary'>
            Another Section
          </h3>
          <p className='text-btc-body text-btc-text-secondary mt-btc-1'>
            More content below the separator.
          </p>
        </div>
        <Separator stroke='dashed' />
        <div>
          <p className='text-btc-body text-btc-text-secondary'>
            Dashed separator above.
          </p>
        </div>
      </div>
    </div>
  ),
};

export const InForm: Story = {
  render: () => (
    <form className='w-80 space-y-btc-4' onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className='block text-btc-control font-medium mb-btc-1'>
          Account Information
        </label>
        <input
          type='text'
          className='w-full px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface'
          placeholder='Username'
        />
      </div>
      <Separator label='Profile' decorative={false} />
      <div>
        <label className='block text-btc-control font-medium mb-btc-1'>
          Display Name
        </label>
        <input
          type='text'
          className='w-full px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface'
          placeholder='John Doe'
        />
      </div>
      <Separator stroke='dashed' />
      <div>
        <label className='block text-btc-control font-medium mb-btc-1'>
          Bio
        </label>
        <textarea
          className='w-full px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface min-h-[80px]'
          placeholder='Tell us about yourself'
        />
      </div>
    </form>
  ),
};

export const Decorative: Story = {
  args: {
    decorative: true,
  },
};

export const NonDecorative: Story = {
  args: {
    decorative: false,
    label: 'Content divider',
  },
};

export const Playground: Story = {
  args: {
    orientation: 'horizontal',
    stroke: 'solid',
    size: 'sm',
    decorative: false,
    label: 'Separador',
  },
};
