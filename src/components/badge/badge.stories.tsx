import type { Meta, StoryObj } from '@storybook/react';
import Badge from './badge';
import type {
  BadgeProps,
  BadgeTone,
  BadgeEmphasis,
  BadgeSize,
} from './badge.types';

const tones: BadgeTone[] = [
  'brand',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
];
const emphases: BadgeEmphasis[] = ['strong', 'soft', 'outline'];
const sizes: BadgeSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta: Meta<BadgeProps> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: tones,
      description: 'Color semántico del badge',
      table: { category: 'Apariencia', defaultValue: { summary: 'neutral' } },
    },
    emphasis: {
      control: 'select',
      options: emphases,
      description: 'Peso visual',
      table: { category: 'Apariencia', defaultValue: { summary: 'strong' } },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'Tamaño del badge',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del badge',
      table: { category: 'Contenido' },
    },
    icon: {
      control: 'text',
      description: 'Nombre del icono (ej: "check")',
      table: { category: 'Iconos' },
    },
    iconCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono',
      table: { category: 'Iconos', defaultValue: { summary: 'status' } },
    },
    removable: {
      control: 'boolean',
      description: 'Muestra el botón de quitar',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    removeLabel: {
      control: 'text',
      description: 'Texto accesible del botón de quitar',
      table: { category: 'Estado', defaultValue: { summary: 'Eliminar' } },
    },
    onRemove: {
      action: 'remove',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<BadgeProps>;

export const Default: Story = {
  args: { children: 'Badge neutro' },
};

export const ToneBrand: Story = {
  args: { tone: 'brand', children: 'Marca' },
};
export const ToneNeutral: Story = {
  args: { tone: 'neutral', children: 'Neutral' },
};
export const ToneSuccess: Story = {
  args: { tone: 'success', children: 'Éxito' },
};
export const ToneWarning: Story = {
  args: { tone: 'warning', children: 'Aviso' },
};
export const ToneDanger: Story = {
  args: { tone: 'danger', children: 'Peligro' },
};
export const ToneInfo: Story = {
  args: { tone: 'info', children: 'Info' },
};

export const EmphasisStrong: Story = {
  args: { emphasis: 'strong', children: 'Fuerte (default)' },
};
export const EmphasisSoft: Story = {
  args: { emphasis: 'soft', children: 'Suave' },
};
export const EmphasisOutline: Story = {
  args: { emphasis: 'outline', children: 'Outline' },
};

export const SizeXs: Story = { args: { size: 'xs', children: 'Extra Small' } };
export const SizeSm: Story = { args: { size: 'sm', children: 'Small' } };
export const SizeMd: Story = {
  args: { size: 'md', children: 'Medium (default)' },
};
export const SizeLg: Story = { args: { size: 'lg', children: 'Large' } };
export const SizeXl: Story = { args: { size: 'xl', children: 'Extra Large' } };

export const WithIcon: Story = {
  args: { icon: 'check', children: 'Con icono' },
};

export const Removable: Story = {
  args: { removable: true, children: 'Removible' },
};

export const AllTones: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-2'>
      {tones.map((tone) => (
        <Badge key={tone} tone={tone} emphasis='strong'>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-2'>
      {emphases.map((emphasis) => (
        <Badge key={emphasis} emphasis={emphasis}>
          {emphasis}
        </Badge>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-center gap-btc-2'>
      {sizes.map((size) => (
        <Badge key={size} size={size}>
          {size}
        </Badge>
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
    <div className='flex flex-wrap gap-btc-2'>
      {tones.map((tone) => (
        <Badge key={tone} tone={tone} emphasis='strong'>
          {tone}
        </Badge>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    children: 'Badge',
    tone: 'neutral',
    emphasis: 'strong',
    size: 'md',
  },
};
