import type { Meta, StoryObj } from '@storybook/react';
import Image from './image';
import type {
  ImageProps,
  ImageRatio,
  ImageFit,
  ImageRadius,
} from './image.types';

const DEMO_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23E1E8E5'/%3E%3Crect x='120' y='120' width='360' height='160' rx='16' fill='%23365A4E'/%3E%3Ccircle cx='300' cy='200' r='44' fill='%23E84B29'/%3E%3C/svg%3E";

const meta: Meta<ImageProps> = {
  title: 'Components/Image',
  component: Image,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'text',
      description: 'URL de la imagen',
      table: { category: 'Contenido' },
    },
    alt: {
      control: 'text',
      description: 'Texto alternativo (obligatorio)',
      table: { category: 'Contenido' },
    },
    fit: {
      control: 'select',
      options: ['cover', 'contain', 'fill', 'none'] as ImageFit[],
      description: 'Ajuste de la imagen dentro de su contenedor',
      table: { category: 'Apariencia', defaultValue: { summary: 'cover' } },
    },
    ratio: {
      control: 'select',
      options: ['auto', '1/1', '4/3', '16/9', '21/9'] as ImageRatio[],
      description: 'Proporción del contenedor',
      table: { category: 'Apariencia', defaultValue: { summary: 'auto' } },
    },
    radius: {
      control: 'select',
      options: ['md', 'full'] as ImageRadius[],
      description: 'Radio de esquina (escala canónica del DS)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    caption: {
      control: 'text',
      description: 'Caption debajo de la imagen (envuelve en figure)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<ImageProps>;

export const Default: Story = {
  args: {
    src: DEMO_IMAGE,
    alt: 'Vista exterior de la obra en curso',
    className: 'w-96',
  },
};

export const AllRatios: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-96'>
      {(['1/1', '4/3', '16/9', '21/9'] as Exclude<ImageRatio, 'auto'>[]).map(
        (ratio) => (
          <Image
            key={ratio}
            src={DEMO_IMAGE}
            alt={`Ejemplo de proporción ${ratio}`}
            ratio={ratio}
          />
        ),
      )}
    </div>
  ),
};

export const FitContain: Story = {
  args: {
    src: DEMO_IMAGE,
    alt: 'Plano arquitectónico digitalizado',
    fit: 'contain',
    ratio: '4/3',
    className: 'w-96 bg-btc-raised',
  },
};

export const RadiusFull: Story = {
  args: {
    src: DEMO_IMAGE,
    alt: 'Detalle de acabados con esquinas totalmente redondeadas',
    ratio: '1/1',
    radius: 'full',
    className: 'w-48',
  },
};

export const WithCaption: Story = {
  args: {
    src: DEMO_IMAGE,
    alt: 'Avance de obra correspondiente a la semana 12',
    ratio: '16/9',
    className: 'w-96',
    caption: 'Semana 12: cierre de estructura del primer bloque.',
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
    <div className='flex flex-wrap items-center gap-btc-4'>
      <Image
        src='https://picsum.photos/seed/btc-dark-1/300/300'
        alt='Imagen cuadrada en modo oscuro'
        ratio='1/1'
        className='w-32'
      />
      <Image
        src='https://picsum.photos/seed/btc-dark-2/300/300'
        alt='Imagen circular en modo oscuro'
        ratio='1/1'
        radius='full'
        className='w-32'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    src: DEMO_IMAGE,
    alt: 'Imagen configurable desde los controles',
    fit: 'cover',
    ratio: '16/9',
    radius: 'md',
    className: 'w-96',
  },
};
