import type { Meta, StoryObj } from '@storybook/react';
import CopyButton from './copy-button';
import type {
  CopyButtonEmphasis,
  CopyButtonProps,
  CopyButtonSize,
} from './copy-button.types';

const meta: Meta<CopyButtonProps> = {
  title: 'Components/CopyButton',
  component: CopyButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Texto a copiar al portapapeles',
      table: { category: 'Contenido' },
    },
    label: {
      control: 'text',
      description: 'Texto accesible y visible por defecto (glosario: `label`)',
      table: {
        category: 'Contenido',
        defaultValue: { summary: 'Copiar al portapapeles' },
      },
    },
    successText: {
      control: 'text',
      description: 'Texto visible tras copiar',
      table: { category: 'Contenido', defaultValue: { summary: '¡Copiado!' } },
    },
    errorText: {
      control: 'text',
      description: 'Texto visible si el portapapeles rechaza la copia',
      table: {
        category: 'Contenido',
        defaultValue: { summary: '¡Error al copiar!' },
      },
    },
    errorIcon: {
      control: 'text',
      description: 'Icono de error (nombre del icono)',
      table: { category: 'Iconos', defaultValue: { summary: 'close' } },
    },
    errorDuration: {
      control: 'number',
      description: 'Duración del feedback de error en ms',
      table: { category: 'Estado', defaultValue: { summary: '3000' } },
    },
    emphasis: {
      control: 'select',
      options: ['strong', 'outline', 'quiet'],
      description: 'Peso visual (glosario: variant → emphasis)',
      table: { category: 'Apariencia', defaultValue: { summary: 'quiet' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    icon: {
      control: 'text',
      description: 'Icono por defecto (nombre del icono)',
      table: { category: 'Iconos', defaultValue: { summary: 'copy' } },
    },
    successIcon: {
      control: 'text',
      description: 'Icono de éxito (nombre del icono)',
      table: { category: 'Iconos', defaultValue: { summary: 'check' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita la interacción',
      table: { category: 'Estado' },
    },
    feedbackDuration: {
      control: 'number',
      description: 'Duración del feedback en ms',
      table: { category: 'Estado', defaultValue: { summary: '2000' } },
    },
    onCopy: {
      action: 'copy',
      description: 'Callback con el resultado de la copia',
      table: { category: 'Eventos' },
    },
    onError: {
      action: 'error',
      description: 'Callback cuando el portapapeles rechaza la copia',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<CopyButtonProps>;

export const Default: Story = {
  args: {
    text: 'Text to copy to clipboard',
  },
};

export const EmphasisStrong: Story = {
  args: {
    text: 'Strong emphasis',
    emphasis: 'strong',
  },
};

export const EmphasisOutline: Story = {
  args: {
    text: 'Outline emphasis',
    emphasis: 'outline',
  },
};

export const EmphasisQuiet: Story = {
  args: {
    text: 'Quiet emphasis (default)',
    emphasis: 'quiet',
  },
};

export const SizeSm: Story = {
  args: {
    text: 'Small size',
    size: 'sm',
  },
};

export const SizeMd: Story = {
  args: {
    text: 'Medium size (default)',
    size: 'md',
  },
};

export const SizeLg: Story = {
  args: {
    text: 'Large size',
    size: 'lg',
  },
};

export const WithLabel: Story = {
  args: {
    text: 'https://example.com/very/long/url/that/gets/copied',
    label: 'Copiar URL',
    successText: 'URL Copiada!',
  },
};

export const WithChildren: Story = {
  args: {
    text: 'BTC-2024-11-28',
    children: 'Copiar ID',
  },
};

export const WithCustomIcons: Story = {
  args: {
    text: 'Custom icons',
    icon: 'copy',
    successIcon: 'check',
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled',
    disabled: true,
  },
};

export const WithCallback: Story = {
  args: {
    text: 'With callback',
    onCopy: (success) => console.warn('Copy result:', success),
  },
};

// --- Matrices ---

export const AllEmphases: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['strong', 'outline', 'quiet'] as CopyButtonEmphasis[]).map(
        (emphasis) => (
          <CopyButton key={emphasis} text={emphasis} emphasis={emphasis} />
        ),
      )}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['sm', 'md', 'lg'] as CopyButtonSize[]).map((size) => (
        <CopyButton key={size} text={size} size={size} />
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
      {(['strong', 'outline', 'quiet'] as CopyButtonEmphasis[]).map(
        (emphasis) => (
          <CopyButton key={emphasis} text={emphasis} emphasis={emphasis} />
        ),
      )}
    </div>
  ),
};

// --- Playground (controles interactivos) ---

export const Playground: Story = {
  args: {
    text: 'Edita este texto y cópialo',
    emphasis: 'quiet',
    size: 'md',
  },
};
