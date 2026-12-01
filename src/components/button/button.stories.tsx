import type { Meta, StoryObj } from '@storybook/react';
import Button from './button';
import type {
  ButtonProps,
  ButtonTone,
  ButtonEmphasis,
  ButtonSize,
} from './button.types';

const tones: ButtonTone[] = [
  'brand',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
];
const emphases: ButtonEmphasis[] = ['strong', 'soft', 'outline', 'quiet'];
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta: Meta<ButtonProps> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: tones,
      description: 'Color semántico del botón',
      table: { category: 'Apariencia', defaultValue: { summary: 'brand' } },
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
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Ancho completo',
      table: { category: 'Apariencia' },
    },
    children: {
      control: 'text',
      description: 'Contenido del botón',
      table: { category: 'Contenido' },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita la interacción',
      table: { category: 'Estado' },
    },
    loading: {
      control: 'boolean',
      description: 'Muestra spinner y bloquea la interacción',
      table: { category: 'Estado' },
    },
    onClick: {
      action: 'click',
      table: { category: 'Eventos' },
    },
    iconStart: {
      control: 'text',
      description: 'Nombre del icono inicial (ej: "plus")',
      table: { category: 'Iconos' },
    },
    iconStartCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono inicial',
      table: { category: 'Iconos', defaultValue: { summary: 'action' } },
    },
    iconEnd: {
      control: 'text',
      description: 'Nombre del icono final (ej: "chevronRight")',
      table: { category: 'Iconos' },
    },
    iconEndCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono final',
      table: { category: 'Iconos', defaultValue: { summary: 'action' } },
    },
  },
};

export default meta;
type Story = StoryObj<ButtonProps>;

export const Default: Story = {
  args: { children: 'Botón principal' },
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
export const EmphasisQuiet: Story = {
  args: { emphasis: 'quiet', children: 'Quiet' },
};

export const SizeXs: Story = { args: { size: 'xs', children: 'Extra Small' } };
export const SizeSm: Story = { args: { size: 'sm', children: 'Small' } };
export const SizeMd: Story = {
  args: { size: 'md', children: 'Medium (default)' },
};
export const SizeLg: Story = { args: { size: 'lg', children: 'Large' } };
export const SizeXl: Story = { args: { size: 'xl', children: 'Extra Large' } };

export const Disabled: Story = {
  args: { disabled: true, children: 'Deshabilitado' },
};
export const Loading: Story = {
  args: { loading: true, children: 'Cargando' },
};

export const WithIconStart: Story = {
  args: { iconStart: 'plus', children: 'Nuevo' },
};
export const WithIconEnd: Story = {
  args: { iconEnd: 'chevronRight', children: 'Continuar' },
};
export const WithBothIcons: Story = {
  args: {
    iconStart: 'user',
    iconEnd: 'chevronDown',
    children: 'Usuario',
  },
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Ancho completo' },
  decorators: [
    (Story) => (
      <div className='w-80'>
        <Story />
      </div>
    ),
  ],
};

export const AllTones: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {tones.map((tone) => (
        <Button key={tone} tone={tone} emphasis='strong'>
          {tone}
        </Button>
      ))}
    </div>
  ),
};

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {emphases.map((emphasis) => (
        <Button key={emphasis} emphasis={emphasis}>
          {emphasis}
        </Button>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-end gap-btc-3'>
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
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
    <div className='flex flex-wrap gap-btc-3'>
      {tones.map((tone) => (
        <Button key={tone} tone={tone} emphasis='strong'>
          {tone}
        </Button>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    children: 'Botón',
    tone: 'brand',
    emphasis: 'strong',
    size: 'md',
  },
};
