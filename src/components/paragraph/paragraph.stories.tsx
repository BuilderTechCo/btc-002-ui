import type { Meta, StoryObj } from '@storybook/react';
import Paragraph from './paragraph';
import type {
  ParagraphProps,
  ParagraphSize,
  ParagraphAlign,
} from './paragraph.types';

const meta: Meta<ParagraphProps> = {
  title: 'Components/Paragraph',
  component: Paragraph,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['body-l', 'body', 'control', 'caption'] as ParagraphSize[],
      description:
        'Tamaño tipográfico del DS (no la escala de controles xs-xl)',
      table: { category: 'Apariencia', defaultValue: { summary: 'body' } },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'] as ParagraphAlign[],
      description: 'Alineación del texto',
      table: { category: 'Apariencia' },
    },
    muted: {
      control: 'boolean',
      description: 'Color de texto secundario',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del párrafo',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<ParagraphProps>;

export const Default: Story = {
  args: {
    children:
      'Este es un párrafo con el tamaño body por defecto y el color de texto principal.',
  },
};

export const Muted: Story = {
  args: {
    muted: true,
    children:
      'Este párrafo usa el color de texto secundario para contenido de apoyo.',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-96'>
      {(['body-l', 'body', 'control', 'caption'] as ParagraphSize[]).map(
        (size) => (
          <Paragraph key={size} size={size}>
            Tamaño {size}: texto de ejemplo para comparar escalas.
          </Paragraph>
        ),
      )}
    </div>
  ),
};

export const AllAligns: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-96'>
      {(['start', 'center', 'end'] as ParagraphAlign[]).map((align) => (
        <Paragraph key={align} align={align}>
          Align: {align}
        </Paragraph>
      ))}
    </div>
  ),
};

export const ArticleExample: Story = {
  render: () => (
    <article className='flex flex-col gap-btc-3 w-96'>
      <Paragraph size='body-l'>
        Los reportes mensuales se generan automáticamente al cierre de cada
        período.
      </Paragraph>
      <Paragraph>
        Puedes descargarlos en formato PDF o consultar su histórico desde el
        panel de reportes.
      </Paragraph>
      <Paragraph size='caption' muted>
        Última actualización: hoy a las 09:00.
      </Paragraph>
    </article>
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
    <article className='flex flex-col gap-btc-3 w-96'>
      <Paragraph>
        Párrafo principal en modo oscuro con el color de texto del tema activo.
      </Paragraph>
      <Paragraph muted size='caption'>
        Texto de apoyo en color secundario.
      </Paragraph>
    </article>
  ),
};

export const Playground: Story = {
  args: {
    size: 'body',
    children: 'Párrafo configurable',
  },
};
