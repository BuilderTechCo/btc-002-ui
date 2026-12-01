import type { Meta, StoryObj } from '@storybook/react';
import Box from './box';
import type {
  BoxProps,
  BoxPadding,
  BoxRadius,
  BoxBackground,
  BoxBorderColor,
  BoxTag,
} from './box.types';

const meta: Meta<BoxProps> = {
  title: 'Components/Box',
  component: Box,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'select',
      options: [
        'div',
        'section',
        'article',
        'aside',
        'header',
        'footer',
        'nav',
        'main',
      ] as BoxTag[],
      description: 'Etiqueta HTML a renderizar',
      table: { category: 'Contenido', defaultValue: { summary: 'div' } },
    },
    padding: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 6, 8, 12, 16] as BoxPadding[],
      description: 'Padding en los cuatro lados (0 = sin clase)',
      table: { category: 'Apariencia' },
    },
    paddingX: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 6, 8, 12, 16] as BoxPadding[],
      description: 'Padding horizontal (0 = sin clase)',
      table: { category: 'Apariencia' },
    },
    paddingY: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 6, 8, 12, 16] as BoxPadding[],
      description: 'Padding vertical (0 = sin clase)',
      table: { category: 'Apariencia' },
    },
    radius: {
      control: 'select',
      options: ['none', 'xs', 'md', 'full'] as BoxRadius[],
      description: 'Radio de esquina (escala canónica del DS)',
      table: { category: 'Apariencia' },
    },
    raised: {
      control: 'boolean',
      description: 'Eleva la superficie con shadow-btc-2',
      table: { category: 'Apariencia', defaultValue: { summary: 'false' } },
    },
    background: {
      control: 'select',
      options: ['app', 'surface', 'raised'] as BoxBackground[],
      description: 'Fondo del contenedor',
      table: { category: 'Apariencia' },
    },
    border: {
      control: 'boolean',
      description: 'Dibuja un borde de 1px',
      table: { category: 'Apariencia', defaultValue: { summary: 'false' } },
    },
    borderColor: {
      control: 'select',
      options: ['subtle', 'default', 'strong'] as BoxBorderColor[],
      description: 'Color del borde (requiere border)',
      table: { category: 'Apariencia', defaultValue: { summary: 'default' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del contenedor',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<BoxProps>;

export const Default: Story = {
  args: {
    children: 'Contenedor sin estilos adicionales',
  },
};

export const CardStyle: Story = {
  args: {
    padding: 4,
    radius: 'md',
    raised: true,
    background: 'surface',
    border: true,
    className: 'w-64',
    children: 'Tarjeta con fondo, borde, sombra y padding',
  },
};

export const AllPaddings: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3'>
      {([1, 2, 3, 4, 6, 8, 12, 16] as BoxPadding[]).map((padding) => (
        <Box
          key={padding}
          padding={padding}
          border
          borderColor='subtle'
          className='w-64'
        >
          <span className='text-btc-caption'>padding: {padding}</span>
        </Box>
      ))}
    </div>
  ),
};

export const AllRadii: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-3'>
      {(['none', 'xs', 'md', 'full'] as BoxRadius[]).map((radius) => (
        <Box
          key={radius}
          radius={radius}
          padding={3}
          background='surface'
          border
          className='w-24 text-center'
        >
          <span className='text-btc-caption'>{radius}</span>
        </Box>
      ))}
    </div>
  ),
};

export const Backgrounds: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-64'>
      {(['app', 'surface', 'raised'] as BoxBackground[]).map((background) => (
        <Box key={background} background={background} border padding={3}>
          background: {background}
        </Box>
      ))}
    </div>
  ),
};

export const Raised: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-btc-6 p-btc-4'>
      <Box padding={3} background='surface' border>
        Sin sombra (raised=false)
      </Box>
      <Box padding={3} background='surface' raised>
        Con sombra shadow-btc-2 (raised)
      </Box>
    </div>
  ),
};

export const SemanticSections: Story = {
  render: () => (
    <Box as='section' padding={4} className='w-96'>
      <Box as='header' padding={2} border borderColor='subtle'>
        header: título de la sección
      </Box>
      <Box as='article' padding={2} className='mt-btc-2'>
        article: contenido principal
      </Box>
      <Box as='footer' padding={2} background='raised' className='mt-btc-2'>
        footer: pie de la sección
      </Box>
    </Box>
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
    <div className='flex flex-wrap gap-btc-4'>
      <Box padding={4} radius='md' background='surface' border className='w-48'>
        Superficie con borde
      </Box>
      <Box padding={4} radius='md' raised background='surface' className='w-48'>
        Superficie elevada
      </Box>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    padding: 4,
    radius: 'md',
    raised: false,
    background: 'surface',
    border: true,
    children: 'Caja configurable',
  },
};
