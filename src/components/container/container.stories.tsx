import type { Meta, StoryObj } from '@storybook/react';
import Container from './container';
import type {
  ContainerProps,
  ContainerMaxWidth,
  ContainerPadding,
} from './container.types';
import { Paragraph } from '../paragraph';
import { Text } from '../text';

const meta: Meta<ContainerProps> = {
  title: 'Components/Container',
  component: Container,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'] as ContainerMaxWidth[],
      description: 'Ancho máximo del contenedor',
      table: { category: 'Apariencia', defaultValue: { summary: 'lg' } },
    },
    centered: {
      control: 'boolean',
      description: 'Centra horizontalmente con mx-auto',
      table: { category: 'Apariencia', defaultValue: { summary: 'true' } },
    },
    padding: {
      control: 'select',
      options: [0, 2, 4, 6, 8] as ContainerPadding[],
      description: 'Padding horizontal (0 = sin padding)',
      table: { category: 'Apariencia', defaultValue: { summary: '4' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del contenedor',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<ContainerProps>;

export const Default: Story = {
  args: {
    children: (
      <Paragraph>
        Contenedor por defecto: ancho máximo lg, centrado y con padding
        horizontal.
      </Paragraph>
    ),
  },
};

export const AllWidths: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-full'>
      {(['sm', 'md', 'lg', 'xl', 'full'] as ContainerMaxWidth[]).map(
        (maxWidth) => (
          <Container key={maxWidth} maxWidth={maxWidth} padding={2}>
            <Paragraph size='caption' muted>
              maxWidth: {maxWidth}
            </Paragraph>
          </Container>
        ),
      )}
    </div>
  ),
};

export const NotCentered: Story = {
  args: {
    centered: false,
    maxWidth: 'sm',
    children: (
      <Paragraph size='caption'>Contenedor alineado al inicio</Paragraph>
    ),
  },
};

export const WithoutPadding: Story = {
  args: {
    padding: 0,
    maxWidth: 'md',
    children: (
      <Paragraph size='caption'>Contenedor sin padding horizontal</Paragraph>
    ),
  },
};

export const PageLayoutExample: Story = {
  render: () => (
    <Container maxWidth='lg' padding={6}>
      <Text as='strong' size='body-l'>
        Título de página
      </Text>
      <Paragraph className='mt-btc-2'>
        Contenido principal dentro del contenedor de página. El ancho máximo y
        el centrado mantienen la línea de texto legible en pantallas grandes.
      </Paragraph>
    </Container>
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
    <Container maxWidth='lg' padding={6}>
      <Paragraph>
        Contenido de página en modo oscuro, centrado dentro del ancho máximo.
      </Paragraph>
    </Container>
  ),
};

export const Playground: Story = {
  args: {
    maxWidth: 'lg',
    centered: true,
    padding: 4,
    children: <Paragraph>Contenedor configurable</Paragraph>,
  },
};
