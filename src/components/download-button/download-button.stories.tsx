import type { Meta, StoryObj } from '@storybook/react';
import DownloadButton from './download-button';
import type {
  DownloadButtonProps,
  DownloadButtonEmphasis,
  DownloadButtonSize,
} from './download-button.types';

const emphases = ['strong', 'outline', 'quiet'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const meta: Meta<DownloadButtonProps> = {
  title: 'Components/DownloadButton',
  component: DownloadButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    emphasis: {
      control: 'select',
      options: [...emphases],
      description:
        'Peso visual (primary→strong, ghost→quiet); tone brand interno',
      table: { category: 'Apariencia', defaultValue: { summary: 'outline' } },
    },
    size: {
      control: 'select',
      options: [...sizes],
      description: 'Tamaño del botón',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    children: {
      control: 'text',
      description: 'Texto visible del enlace',
      table: { category: 'Contenido' },
    },
    download: {
      control: 'text',
      description: 'Nombre sugerido del archivo; true = nombre original',
      table: { category: 'Contenido' },
    },
    iconStart: {
      control: 'text',
      description: 'Nombre del icono inicial (category action)',
      table: { category: 'Contenido' },
    },
    iconEnd: {
      control: 'text',
      description: 'Nombre del icono final; por defecto "download"',
      table: { category: 'Contenido' },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Ancho completo',
      table: { category: 'Apariencia', defaultValue: { summary: 'false' } },
    },
  },
};

export default meta;
type Story = StoryObj<DownloadButtonProps>;

export const Default: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    children: 'Descargar informe',
  },
};

export const EmphasisStrong: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    emphasis: 'strong',
    children: 'Descargar informe',
  },
};

export const EmphasisOutline: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    emphasis: 'outline',
    children: 'Descargar informe (default)',
  },
};

export const EmphasisQuiet: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    emphasis: 'quiet',
    children: 'Descargar informe',
  },
};

export const WithFilename: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    download: 'informe-2024.pdf',
    children: 'Descargar informe',
  },
};

export const WithIconStart: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    iconStart: 'externalLink',
    children: 'Abrir y descargar',
  },
};

export const WithIconEnd: Story = {
  args: {
    href: '/files/informe-proyecto.pdf',
    iconEnd: 'check',
    children: 'Descargar y verificar',
  },
};

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4'>
      {([...emphases] as DownloadButtonEmphasis[]).map((emphasis) => (
        <DownloadButton
          key={emphasis}
          href='/files/plano.dwg'
          emphasis={emphasis}
        >
          Descargar plano ({emphasis})
        </DownloadButton>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4'>
      {([...sizes] as DownloadButtonSize[]).map((size) => (
        <DownloadButton key={size} href='/files/plano.dwg' size={size}>
          Descargar plano ({size})
        </DownloadButton>
      ))}
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className='w-80'>
      <DownloadButton href='/files/plano.dwg' fullWidth>
        Descargar plano arquitectónico completo
      </DownloadButton>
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
    <div className='flex flex-col gap-btc-4'>
      {([...emphases] as DownloadButtonEmphasis[]).map((emphasis) => (
        <DownloadButton
          key={emphasis}
          href='/files/plano.dwg'
          emphasis={emphasis}
        >
          Descargar plano ({emphasis})
        </DownloadButton>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    href: '/files/plano.dwg',
    children: 'Descargar plano',
    emphasis: 'outline',
    size: 'md',
  },
};
