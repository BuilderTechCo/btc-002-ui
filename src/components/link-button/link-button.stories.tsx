import type { Meta, StoryObj } from '@storybook/react';
import LinkButton from './link-button';
import type {
  LinkButtonProps,
  LinkButtonTone,
  LinkButtonEmphasis,
  LinkButtonSize,
} from './link-button.types';

const meta: Meta<LinkButtonProps> = {
  title: 'Components/LinkButton',
  component: LinkButton,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'],
      description: 'Color semántico del enlace',
      table: { category: 'Apariencia', defaultValue: { summary: 'brand' } },
    },
    emphasis: {
      control: 'select',
      options: ['strong', 'soft', 'outline', 'quiet'],
      description: 'Peso visual',
      table: { category: 'Apariencia', defaultValue: { summary: 'soft' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    label: {
      control: 'text',
      description: 'Texto visible (alternativa a children)',
      table: { category: 'Contenido' },
    },
    iconStart: {
      control: 'text',
      description: 'Nombre del icono inicial',
      table: { category: 'Iconos' },
    },
    iconEnd: {
      control: 'text',
      description: 'Nombre del icono final',
      table: { category: 'Iconos' },
    },
    external: {
      control: 'boolean',
      description: 'Abre en pestaña nueva',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
  },
};

export default meta;
type Story = StoryObj<LinkButtonProps>;

export const Default: Story = {
  args: { href: '/proyectos', label: 'Ver proyectos' },
};

export const ToneBrand: Story = {
  args: { href: '/', tone: 'brand', emphasis: 'strong', label: 'Marca' },
};
export const ToneNeutral: Story = {
  args: { href: '/', tone: 'neutral', emphasis: 'strong', label: 'Neutral' },
};
export const ToneSuccess: Story = {
  args: { href: '/', tone: 'success', emphasis: 'strong', label: 'Éxito' },
};
export const ToneWarning: Story = {
  args: { href: '/', tone: 'warning', emphasis: 'strong', label: 'Aviso' },
};
export const ToneDanger: Story = {
  args: { href: '/', tone: 'danger', emphasis: 'strong', label: 'Peligro' },
};
export const ToneInfo: Story = {
  args: { href: '/', tone: 'info', emphasis: 'strong', label: 'Info' },
};

export const EmphasisStrong: Story = {
  args: { href: '/', emphasis: 'strong', label: 'Fuerte' },
};
export const EmphasisSoft: Story = {
  args: { href: '/', emphasis: 'soft', label: 'Suave (default)' },
};
export const EmphasisOutline: Story = {
  args: { href: '/', emphasis: 'outline', label: 'Outline' },
};
export const EmphasisQuiet: Story = {
  args: { href: '/', emphasis: 'quiet', label: 'Quiet' },
};

export const SizeXs: Story = {
  args: { href: '/', size: 'xs', label: 'Extra Small' },
};
export const SizeSm: Story = {
  args: { href: '/', size: 'sm', label: 'Small' },
};
export const SizeMd: Story = {
  args: { href: '/', size: 'md', label: 'Medium (default)' },
};
export const SizeLg: Story = {
  args: { href: '/', size: 'lg', label: 'Large' },
};
export const SizeXl: Story = {
  args: { href: '/', size: 'xl', label: 'Extra Large' },
};

export const WithIconStart: Story = {
  args: { href: '/', iconStart: 'plus', label: 'Nuevo' },
};
export const WithIconEnd: Story = {
  args: { href: '/', iconEnd: 'chevron-down', label: 'Desplegar' },
};

export const External: Story = {
  args: {
    href: 'https://example.com',
    external: true,
    label: 'Abrir en pestaña nueva',
    iconEnd: 'external-link',
  },
};

export const Disabled: Story = {
  args: { href: '/', disabled: true, label: 'No disponible' },
};

export const AllTones: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {(
        [
          'brand',
          'neutral',
          'success',
          'warning',
          'danger',
          'info',
        ] as LinkButtonTone[]
      ).map((tone) => (
        <LinkButton
          key={tone}
          href='/'
          tone={tone}
          emphasis='strong'
          label={tone}
        />
      ))}
    </div>
  ),
};

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['strong', 'soft', 'outline', 'quiet'] as LinkButtonEmphasis[]).map(
        (emphasis) => (
          <LinkButton
            key={emphasis}
            href='/'
            emphasis={emphasis}
            label={emphasis}
          />
        ),
      )}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-end gap-btc-3'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as LinkButtonSize[]).map((size) => (
        <LinkButton key={size} href='/' size={size} label={size} />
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
      {(
        [
          'brand',
          'neutral',
          'success',
          'warning',
          'danger',
          'info',
        ] as LinkButtonTone[]
      ).map((tone) => (
        <LinkButton
          key={tone}
          href='/'
          tone={tone}
          emphasis='strong'
          label={tone}
        />
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    href: '/',
    label: 'Enlace',
    tone: 'brand',
    emphasis: 'soft',
    size: 'md',
  },
};
