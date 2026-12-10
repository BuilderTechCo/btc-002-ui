import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './spinner';
import type { SpinnerProps, SpinnerSize } from './spinner';

const sizes: SpinnerSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta: Meta<SpinnerProps> = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
      description: 'Tamaño del spinner (token xs–xl)',
      table: { category: 'Contenido' },
    },
    color: {
      control: 'text',
      description: 'Color CSS; por defecto hereda currentColor',
      table: { category: 'Contenido' },
    },
    'aria-label': {
      control: 'text',
      description: 'Etiqueta accesible; sin ella el spinner es decorativo',
      table: { category: 'Accesibilidad' },
    },
    className: {
      control: 'text',
      description: 'Clases adicionales (p. ej. text-btc-brand)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<SpinnerProps>;

export const Default: Story = {
  args: {
    size: 'md',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      {sizes.map((size) => (
        <Spinner key={size} size={size} aria-label={`Cargando (${size})`} />
      ))}
    </div>
  ),
};

export const Labelled: Story = {
  args: {
    size: 'lg',
    'aria-label': 'Cargando datos',
  },
};
