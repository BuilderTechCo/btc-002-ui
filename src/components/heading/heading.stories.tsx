import type { Meta, StoryObj } from '@storybook/react';
import Heading from './heading';
import type {
  HeadingProps,
  HeadingLevel,
  HeadingSize,
  HeadingWeight,
  HeadingAlign,
} from './heading.types';

const meta: Meta<HeadingProps> = {
  title: 'Components/Heading',
  component: Heading,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: [1, 2, 3, 4, 5, 6] as HeadingLevel[],
      description: 'Nivel semántico (renderiza h1-h6)',
      table: { category: 'Contenido', defaultValue: { summary: '2' } },
    },
    size: {
      control: 'select',
      options: ['display', 'h1', 'h2', 'h3', 'h4'] as HeadingSize[],
      description: 'Tamaño tipográfico del DS (por defecto según el nivel)',
      table: { category: 'Apariencia' },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'] as HeadingAlign[],
      description: 'Alineación del texto',
      table: { category: 'Apariencia' },
    },
    weight: {
      control: 'select',
      options: ['regular', 'medium', 'semibold', 'bold'] as HeadingWeight[],
      description: 'Peso de la fuente',
      table: {
        category: 'Apariencia',
        defaultValue: { summary: 'regular' },
      },
    },
    truncate: {
      control: 'boolean',
      description: 'Trunca el texto en una línea',
      table: {
        category: 'Estado',
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: 'text',
      description: 'Contenido del encabezado',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<HeadingProps>;

export const Default: Story = {
  args: {
    children: 'Encabezado por defecto (h2)',
  },
};

export const SizeDisplay: Story = {
  args: {
    level: 1,
    size: 'display',
    children: 'Título de display',
  },
};

export const AllLevels: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-96'>
      {([1, 2, 3, 4, 5, 6] as HeadingLevel[]).map((level) => (
        <Heading key={level} level={level}>
          Encabezado h{level}
        </Heading>
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-96'>
      {(['display', 'h1', 'h2', 'h3', 'h4'] as HeadingSize[]).map((size) => (
        <Heading key={size} level={3} size={size}>
          Tamaño: {size}
        </Heading>
      ))}
    </div>
  ),
};

export const AllWeights: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-2 w-96'>
      {(['regular', 'medium', 'semibold', 'bold'] as HeadingWeight[]).map(
        (weight) => (
          <Heading key={weight} level={3} weight={weight}>
            Peso: {weight}
          </Heading>
        ),
      )}
    </div>
  ),
};

export const AllAligns: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-96'>
      {(['start', 'center', 'end'] as HeadingAlign[]).map((align) => (
        <Heading key={align} level={3} align={align}>
          Align: {align}
        </Heading>
      ))}
    </div>
  ),
};

export const Truncated: Story = {
  args: {
    level: 3,
    truncate: true,
    className: 'w-64',
    children: 'Un título extremadamente largo que se trunca en una sola línea',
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
    <div className='flex flex-col gap-btc-3 w-96'>
      <Heading level={1}>Portal de obras</Heading>
      <Heading level={2} weight='semibold'>
        Resumen del proyecto
      </Heading>
      <Heading level={3}>Detalle de la sección</Heading>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    level: 2,
    weight: 'regular',
    children: 'Encabezado configurable',
  },
};
