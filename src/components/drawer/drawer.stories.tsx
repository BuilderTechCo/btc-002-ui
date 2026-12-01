import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Drawer from './drawer';
import type { DrawerProps, DrawerPlacement, DrawerSize } from './drawer.types';
import { Button } from '../button';

const placements = ['start', 'end', 'top', 'bottom'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

const meta: Meta<DrawerProps> = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: [...placements],
      description:
        'Posición de la viewport desde la que se ancla el panel (left→start, right→end)',
      table: { category: 'Apariencia', defaultValue: { summary: 'end' } },
    },
    size: {
      control: 'select',
      options: [...sizes],
      description: 'Tamaño del panel (pantalla completa: usa Dialog)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    title: {
      control: 'text',
      description: 'Título del drawer',
      table: { category: 'Contenido' },
    },
    description: {
      control: 'text',
      description: 'Descripción para accesibilidad',
      table: { category: 'Contenido' },
    },
    children: {
      control: 'text',
      description: 'Contenido del drawer',
      table: { category: 'Contenido' },
    },
    open: {
      control: 'boolean',
      description: 'Si el drawer está abierto',
      table: { category: 'Estado' },
    },
    closeOnOverlayClick: {
      control: 'boolean',
      description: 'Cierra al hacer click en el overlay',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
    closeOnEscape: {
      control: 'boolean',
      description: 'Cierra con Escape',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
    onClose: {
      action: 'close',
      description: 'Callback al cerrar',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<DrawerProps>;

function DrawerDemo({
  placement,
  size,
}: {
  placement?: DrawerPlacement;
  size?: DrawerSize;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button tone='brand' emphasis='strong' onClick={() => setOpen(true)}>
        Abrir drawer
      </Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement={placement}
        size={size}
        title='Filtros de búsqueda'
        description='Refina los resultados del listado'
      >
        <div className='flex flex-col gap-btc-4'>
          <p className='text-btc-body text-btc-text-secondary'>
            Contenido de ejemplo del panel deslizable.
          </p>
          <Button
            tone='brand'
            emphasis='outline'
            onClick={() => setOpen(false)}
          >
            Cerrar
          </Button>
        </div>
      </Drawer>
    </>
  );
}

export const Default: Story = {
  render: () => <DrawerDemo />,
};

export const PlacementEnd: Story = {
  render: () => <DrawerDemo placement='end' />,
};

export const PlacementStart: Story = {
  render: () => <DrawerDemo placement='start' size='sm' />,
};

export const PlacementTop: Story = {
  render: () => <DrawerDemo placement='top' size='sm' />,
};

export const PlacementBottomSheet: Story = {
  render: () => <DrawerDemo placement='bottom' size='md' />,
};

export const AllPlacements: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {([...placements] as DrawerPlacement[]).map((placement) => (
        <DrawerDemo key={placement} placement={placement} size='sm' />
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {([...sizes] as DrawerSize[]).map((size) => (
        <DrawerDemo key={size} placement='end' size={size} />
      ))}
    </div>
  ),
};

export const WithoutOverlayClose: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button tone='brand' emphasis='outline' onClick={() => setOpen(true)}>
          Abrir drawer persistente
        </Button>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          closeOnOverlayClick={false}
          title='Confirma los cambios'
          description='Cierra con el botón o con Escape'
        >
          <p className='text-btc-body text-btc-text-secondary'>
            Este drawer no se cierra al hacer click en el overlay.
          </p>
        </Drawer>
      </>
    );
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
    <Drawer
      open={true}
      onClose={() => undefined}
      portal={false}
      placement='end'
      size='md'
      title='Drawer en modo oscuro'
      description='Contenido de ejemplo sobre tema oscuro'
    >
      <p className='text-btc-body text-btc-text-secondary'>
        El panel hereda los tokens del tema oscuro (data-theme="dark").
      </p>
    </Drawer>
  ),
};

export const Playground: Story = {
  args: {
    open: true,
    portal: false,
    placement: 'end',
    size: 'md',
    title: 'Drawer del playground',
    description: 'Usa los controles para explorar la API',
    children: 'Contenido de ejemplo del drawer.',
  },
};
