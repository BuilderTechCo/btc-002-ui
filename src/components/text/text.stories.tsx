import type { Meta, StoryObj } from '@storybook/react';
import Text from './text';
import type { TextProps, TextSize, TextWeight, TextTag } from './text.types';

const meta: Meta<TextProps> = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'select',
      options: ['span', 'strong', 'em', 'code', 'small', 'label'] as TextTag[],
      description: 'Etiqueta HTML a renderizar',
      table: { category: 'Contenido', defaultValue: { summary: 'span' } },
    },
    size: {
      control: 'select',
      options: ['caption', 'control', 'body', 'body-l', 'mono'] as TextSize[],
      description:
        'Tamaño tipográfico del DS (no la escala de controles xs-xl)',
      table: { category: 'Apariencia', defaultValue: { summary: 'body' } },
    },
    weight: {
      control: 'select',
      options: ['medium', 'semibold', 'bold'] as TextWeight[],
      description: 'Peso de la fuente',
      table: { category: 'Apariencia' },
    },
    muted: {
      control: 'boolean',
      description: 'Color de texto secundario',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    truncate: {
      control: 'boolean',
      description: 'Trunca el texto en una línea',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del texto',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<TextProps>;

export const Default: Story = {
  args: {
    children: 'Texto inline por defecto (span, body)',
  },
};

export const AsCode: Story = {
  args: {
    as: 'code',
    size: 'mono',
    children: 'pnpm add @buildertechco/ui',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-2 w-96'>
      {(['caption', 'control', 'body', 'body-l', 'mono'] as TextSize[]).map(
        (size) => (
          <Text key={size} size={size}>
            Tamaño {size}: texto de ejemplo.
          </Text>
        ),
      )}
    </div>
  ),
};

export const AllWeights: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-2 w-96'>
      {(['medium', 'semibold', 'bold'] as TextWeight[]).map((weight) => (
        <Text key={weight} weight={weight}>
          Texto con peso {weight}
        </Text>
      ))}
    </div>
  ),
};

export const Muted: Story = {
  args: {
    muted: true,
    size: 'caption',
    children: 'Texto de apoyo en color secundario',
  },
};

export const Truncated: Story = {
  args: {
    truncate: true,
    className: 'w-48',
    children: 'Texto inline muy largo que se trunca en una sola línea',
  },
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
    <div className='flex flex-col gap-btc-2 w-96'>
      <Text>Texto inline principal en modo oscuro.</Text>
      <Text muted size='caption'>
        Texto de apoyo en color secundario.
      </Text>
      <Text as='code' size='mono'>
        pnpm add @buildertechco/ui
      </Text>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    as: 'span',
    size: 'body',
    children: 'Texto configurable',
  },
};
