import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Accordion from './accordion';
import type { AccordionProps } from './accordion.types';

const meta: Meta<AccordionProps> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
      description:
        'Comportamiento de apertura: single reemplaza, multiple añade/quita',
      table: { category: 'Estado', defaultValue: { summary: 'single' } },
    },
    collapsible: {
      control: 'boolean',
      description: 'Permite cerrar los items abiertos',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
    value: {
      control: 'object',
      description: 'Items abiertos (controlado)',
      table: { category: 'Estado' },
    },
    defaultValue: {
      control: 'object',
      description: 'Items abiertos iniciales (no controlado)',
      table: { category: 'Estado' },
    },
    onValueChange: {
      action: 'valueChange',
      description: 'Callback al cambiar los items abiertos',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<AccordionProps>;

export const Default: Story = {
  args: {
    type: 'multiple',
    collapsible: false,
  },

  render: () => (
    <Accordion className='w-96'>
      <Accordion.Item value='descripcion'>
        <Accordion.Trigger>Descripción</Accordion.Trigger>
        <Accordion.Content>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='documentacion'>
        <Accordion.Trigger>Documentación</Accordion.Trigger>
        <Accordion.Content>
          Incluye planos, permisos y actas firmadas del proyecto.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='presupuesto'>
        <Accordion.Trigger>Presupuesto</Accordion.Trigger>
        <Accordion.Content>
          Desglose de partidas por capítulo con totales y retenciones.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type='multiple' defaultValue={['uno']} className='w-96'>
      <Accordion.Item value='uno'>
        <Accordion.Trigger>Primero (abierto)</Accordion.Trigger>
        <Accordion.Content>
          En modo multiple varios items pueden estar abiertos a la vez.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='dos'>
        <Accordion.Trigger>Segundo</Accordion.Trigger>
        <Accordion.Content>
          Abre este item sin cerrar el primero.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const NonCollapsible: Story = {
  render: () => (
    <Accordion collapsible={false} defaultValue={['uno']} className='w-96'>
      <Accordion.Item value='uno'>
        <Accordion.Trigger>Siempre hay uno abierto</Accordion.Trigger>
        <Accordion.Content>
          Con collapsible=false no se puede cerrar el item abierto.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='dos'>
        <Accordion.Trigger>Segundo</Accordion.Trigger>
        <Accordion.Content>Reemplaza al item abierto.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['resumen']);

    return (
      <div className='flex w-96 flex-col gap-btc-4'>
        <Accordion value={value} onValueChange={setValue}>
          <Accordion.Item value='resumen'>
            <Accordion.Trigger>Resumen</Accordion.Trigger>
            <Accordion.Content>
              Estado controlado: el componente externo gestiona los items
              abiertos.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value='detalle'>
            <Accordion.Trigger>Detalle</Accordion.Trigger>
            <Accordion.Content>
              El estado se refleja en el componente padre.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
        <p className='text-btc-caption text-btc-text-secondary'>
          Items abiertos: {value.join(', ') || 'ninguno'}
        </p>
      </div>
    );
  },
};

export const ProjectExample: Story = {
  render: () => (
    <Accordion className='w-96'>
      <Accordion.Item value='ficha-tecnica'>
        <Accordion.Trigger>Ficha técnica</Accordion.Trigger>
        <Accordion.Content>
          Superficie: 240 m² · Plantas: 2 · Año: 2024
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='estado'>
        <Accordion.Trigger>Estado de la obra</Accordion.Trigger>
        <Accordion.Content>
          Estructura completada. Instalación eléctrica en curso (60 %).
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='proveedores'>
        <Accordion.Trigger>Proveedores</Accordion.Trigger>
        <Accordion.Content>
          Cemento: Cemex · Ventanas: Beldray · Electricidad: Legrand
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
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
    <Accordion className='w-96' defaultValue={['documentacion']}>
      <Accordion.Item value='descripcion'>
        <Accordion.Trigger>Descripción</Accordion.Trigger>
        <Accordion.Content>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='documentacion'>
        <Accordion.Trigger>Documentación</Accordion.Trigger>
        <Accordion.Content>
          Incluye planos, permisos y actas firmadas del proyecto.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const Playground: Story = {
  render: (args) => (
    <Accordion {...args} className='w-96'>
      <Accordion.Item value='uno'>
        <Accordion.Trigger>Primero</Accordion.Trigger>
        <Accordion.Content>
          Contenido del primer item del playground.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='dos'>
        <Accordion.Trigger>Segundo</Accordion.Trigger>
        <Accordion.Content>
          Contenido del segundo item del playground.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
  args: {
    type: 'single',
    collapsible: true,
    defaultValue: ['uno'],
  },
};
