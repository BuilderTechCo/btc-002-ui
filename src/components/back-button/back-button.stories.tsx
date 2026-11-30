import type { Meta, StoryObj } from '@storybook/react';
import BackButton from './back-button';
import type {
  BackButtonEmphasis,
  BackButtonProps,
  BackButtonSize,
} from './back-button.types';

const meta: Meta<BackButtonProps> = {
  title: 'Components/BackButton',
  component: BackButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Texto visible del botón',
      table: { category: 'Contenido', defaultValue: { summary: 'Volver' } },
    },
    icon: {
      control: 'text',
      description: 'Icono (nombre del icono)',
      table: { category: 'Iconos', defaultValue: { summary: 'chevronLeft' } },
    },
    emphasis: {
      control: 'select',
      options: ['quiet', 'outline'],
      description:
        'Peso visual (glosario: variant ghost|outline → quiet|outline)',
      table: { category: 'Apariencia', defaultValue: { summary: 'quiet' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    useHistoryBack: {
      control: 'boolean',
      description: 'Usa history.back() en lugar del href',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
    fallbackHref: {
      control: 'text',
      description: 'Destino de respaldo cuando no hay historial',
      table: { category: 'Estado' },
    },
    href: {
      control: 'text',
      description: 'Si se proporciona, renderiza un enlace real',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita la interacción',
      table: { category: 'Estado' },
    },
    onNavigate: {
      action: 'navigate',
      description: 'Callback de navegación (glosario: onClick → onNavigate)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<BackButtonProps>;

export const Default: Story = {
  args: {
    children: 'Volver',
  },
};

export const WithCustomText: Story = {
  args: {
    children: 'Regresar al inicio',
  },
};

export const EmphasisQuiet: Story = {
  args: {
    children: 'Volver',
    emphasis: 'quiet',
  },
};

export const EmphasisOutline: Story = {
  args: {
    children: 'Volver',
    emphasis: 'outline',
  },
};

export const SizeSm: Story = {
  args: {
    children: 'Volver',
    size: 'sm',
  },
};

export const SizeMd: Story = {
  args: {
    children: 'Volver',
    size: 'md',
  },
};

export const SizeLg: Story = {
  args: {
    children: 'Volver',
    size: 'lg',
  },
};

export const WithCustomIcon: Story = {
  args: {
    children: 'Volver al inicio',
    icon: 'home',
  },
};

export const AsLink: Story = {
  args: {
    children: 'Volver (como enlace)',
    href: '/previous-page',
  },
};

export const WithFallback: Story = {
  args: {
    children: 'Volver con fallback',
    useHistoryBack: true,
    fallbackHref: '/home',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Volver',
    disabled: true,
  },
};

// --- Matrices ---

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['quiet', 'outline'] as BackButtonEmphasis[]).map((emphasis) => (
        <BackButton key={emphasis} emphasis={emphasis} aria-label={emphasis}>
          {emphasis}
        </BackButton>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['sm', 'md', 'lg'] as BackButtonSize[]).map((size) => (
        <BackButton key={size} size={size} aria-label={size}>
          {size}
        </BackButton>
      ))}
    </div>
  ),
};

// --- Dark Mode ---

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['quiet', 'outline'] as BackButtonEmphasis[]).map((emphasis) => (
        <BackButton key={emphasis} emphasis={emphasis} aria-label={emphasis}>
          {emphasis}
        </BackButton>
      ))}
    </div>
  ),
};

// --- Playground (controles interactivos) ---

export const Playground: Story = {
  args: {
    children: 'Volver',
    emphasis: 'quiet',
    size: 'md',
  },
};
