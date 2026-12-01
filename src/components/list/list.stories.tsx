import type { Meta, StoryObj } from '@storybook/react';
import List from './list';
import type { ListProps, ListSpacing, ListMarker } from './list.types';
import { Paragraph } from '../paragraph';

const meta: Meta<ListProps> = {
  title: 'Components/List',
  component: List,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ordered: {
      control: 'boolean',
      description: 'Renderiza <ol> con numeración en lugar de <ul>',
      table: { category: 'Contenido', defaultValue: { summary: 'false' } },
    },
    spacing: {
      control: 'select',
      options: ['none', 'tight', 'normal'] as ListSpacing[],
      description: 'Espaciado vertical entre ítems',
      table: { category: 'Apariencia', defaultValue: { summary: 'normal' } },
    },
    marker: {
      control: 'select',
      options: ['disc', 'decimal', 'none'] as ListMarker[],
      description: 'Marcador de los ítems (por defecto según ordered)',
      table: { category: 'Apariencia' },
    },
    children: {
      control: 'text',
      description: 'Ítems de la lista (elementos <li>)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<ListProps>;

export const Default: Story = {
  args: {
    children: (
      <>
        <li>Inspección inicial</li>
        <li>Presupuesto aprobado</li>
        <li>Ejecución de obra</li>
      </>
    ),
  },
};

export const Ordered: Story = {
  args: {
    ordered: true,
    children: (
      <>
        <li>Registra la obra</li>
        <li>Añade los participantes</li>
        <li>Programa la primera visita</li>
      </>
    ),
  },
};

export const AllSpacings: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-6 w-72'>
      {(['none', 'tight', 'normal'] as ListSpacing[]).map((spacing) => (
        <div key={spacing}>
          <Paragraph size='caption' muted>
            spacing: {spacing}
          </Paragraph>
          <List spacing={spacing}>
            <li>Ítem uno</li>
            <li>Ítem dos</li>
            <li>Ítem tres</li>
          </List>
        </div>
      ))}
    </div>
  ),
};

export const AllMarkers: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-6 w-72'>
      {(['disc', 'decimal', 'none'] as ListMarker[]).map((marker) => (
        <div key={marker}>
          <Paragraph size='caption' muted>
            marker: {marker}
          </Paragraph>
          <List marker={marker}>
            <li>Ítem uno</li>
            <li>Ítem dos</li>
          </List>
        </div>
      ))}
    </div>
  ),
};

export const WithNestedContent: Story = {
  render: () => (
    <List ordered className='w-80'>
      <li>
        <Paragraph size='body'>Prepara la documentación</Paragraph>
        <List spacing='tight' marker='none'>
          <li>
            <Paragraph size='caption' muted>
              Licencia de obra
            </Paragraph>
          </li>
          <li>
            <Paragraph size='caption' muted>
              Planos actualizados
            </Paragraph>
          </li>
        </List>
      </li>
      <li>
        <Paragraph size='body'>Coordina con el equipo</Paragraph>
      </li>
    </List>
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
    <div className='flex flex-col gap-btc-6 w-72'>
      <List>
        <li>Lista con viñetas en modo oscuro</li>
        <li>Segundo ítem</li>
      </List>
      <List ordered>
        <li>Lista ordenada en modo oscuro</li>
        <li>Segundo paso</li>
      </List>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    spacing: 'normal',
    children: (
      <>
        <li>Ítem configurable uno</li>
        <li>Ítem configurable dos</li>
      </>
    ),
  },
};
