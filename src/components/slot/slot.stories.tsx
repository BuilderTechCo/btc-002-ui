import type { Meta, StoryObj } from '@storybook/react';
import Slot from './slot';
import type { SlotProps } from './slot.types';

// Story types for polymorphic Slot component
type SlotStory = StoryObj<SlotProps<'div'>>;

const meta: Meta<SlotProps<'div'>> = {
  title: 'Components/Slot',
  component: Slot,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'text',
      description: 'Elemento o componente a renderizar (ej: "section")',
      table: { category: 'Contenido', defaultValue: { summary: 'div' } },
    },
    children: {
      control: 'text',
      description: 'Contenido del elemento generado',
      table: { category: 'Contenido' },
    },
    className: {
      control: 'text',
      description: 'Clases adicionales del elemento generado',
      table: { category: 'Apariencia' },
    },
  },
};

export default meta;
type Story = SlotStory;

export const Default: Story = {
  args: {
    children: 'Contenido por defecto (renderiza como div)',
  },
};

export const WithCustomProps: Story = {
  args: {
    children: 'Slot con props personalizadas',
    id: 'custom-slot',
    className: 'p-btc-4 bg-btc-surface rounded-btc-md text-center',
  },
};

export const AsSpan: Story = {
  render: () => (
    <Slot className='text-btc-brand font-medium inline'>
      Estilizado como span
    </Slot>
  ),
};

export const AsButton: Story = {
  render: () => (
    <Slot className='px-btc-4 py-btc-2 bg-btc-brand text-white rounded-btc-md hover:opacity-90 inline-block cursor-pointer'>
      Estilizado como botón
    </Slot>
  ),
};

export const AsAnchor: Story = {
  render: () => (
    <a href='https://example.com' target='_blank' rel='noopener noreferrer'>
      <Slot className='text-btc-brand underline hover:no-underline cursor-pointer'>
        Estilizado como ancla
      </Slot>
    </a>
  ),
};

export const AsSection: Story = {
  render: () => (
    <section className='w-80'>
      <Slot className='p-btc-4 bg-btc-surface border border-btc-border-default rounded-btc-lg'>
        <h2 className='text-btc-h4 font-semibold text-btc-text-primary'>
          Contenido de sección
        </h2>
        <p className='text-btc-body text-btc-text-secondary mt-btc-2'>
          Este slot renderiza dentro de un elemento section.
        </p>
      </Slot>
    </section>
  ),
};

export const ForwardRefExample: Story = {
  render: () => (
    <div className='w-80'>
      <p className='text-btc-control text-btc-text-muted mb-btc-2'>
        Slot reenvía la ref al elemento subyacente:
      </p>
      <Slot className='w-full px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface' />
    </div>
  ),
};

export const PolymorphicUsage: Story = {
  render: () => (
    <div className='space-y-btc-4 w-80'>
      <p className='text-btc-control text-btc-text-muted'>
        Ejemplos de estilizado usando Slot como div con className:
      </p>
      <div className='space-y-btc-2'>
        <Slot className='text-btc-h2 font-bold text-btc-text-primary'>
          Encabezado 1
        </Slot>
        <Slot className='text-btc-h3 font-semibold text-btc-text-primary'>
          Encabezado 2
        </Slot>
        <Slot className='text-btc-body text-btc-text-secondary'>
          Texto de párrafo
        </Slot>
        <Slot className='text-btc-caption text-btc-text-muted inline'>
          Texto pequeño
        </Slot>
        <Slot className='text-btc-body font-semibold text-btc-text-primary'>
          Texto en negrita
        </Slot>
        <Slot className='text-btc-body italic text-btc-text-secondary'>
          Texto en cursiva
        </Slot>
      </div>
    </div>
  ),
};

export const WithChildren: Story = {
  render: () => (
    <Slot className='p-btc-6 bg-btc-surface border border-btc-border-default rounded-btc-lg space-y-btc-3'>
      <Slot className='text-btc-h4 font-semibold text-btc-text-primary'>
        Título de tarjeta
      </Slot>
      <Slot className='text-btc-body text-btc-text-secondary'>
        Esta tarjeta usa componentes Slot anidados para el estilizado.
      </Slot>
      <Slot className='px-btc-4 py-btc-2 bg-btc-brand text-white rounded-btc-md hover:opacity-90 self-start cursor-pointer'>
        Botón de acción
      </Slot>
    </Slot>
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
    <Slot className='p-btc-6 bg-btc-surface border border-btc-border-default rounded-btc-lg space-y-btc-3'>
      <Slot className='text-btc-h4 font-semibold text-btc-text-primary'>
        Slot en modo oscuro
      </Slot>
      <Slot className='text-btc-body text-btc-text-secondary'>
        El contenido se adapta al tema oscuro vía tokens btc-*.
      </Slot>
    </Slot>
  ),
};

export const Playground: Story = {
  args: {
    children: 'Contenido del slot',
    className: 'p-btc-4 bg-btc-surface rounded-btc-md',
  },
};
