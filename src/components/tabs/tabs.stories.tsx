import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Tabs from './tabs';
import type { TabsProps, TabsOrientation } from './tabs.types';
import { Button } from '../button';

const meta: Meta<TabsProps> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Valor de la pestaña activa (controlado)',
      table: { category: 'Estado' },
    },
    defaultValue: {
      control: 'text',
      description: 'Valor inicial en modo no controlado',
      table: { category: 'Estado', defaultValue: { summary: '""' } },
    },
    onValueChange: {
      action: 'changed',
      description: 'Callback al cambiar la pestaña activa',
      table: { category: 'Eventos' },
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'] as TabsOrientation[],
      description: 'Orientación de la lista de pestañas',
      table: {
        category: 'Apariencia',
        defaultValue: { summary: 'horizontal' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<TabsProps>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue='general' className='w-96'>
      <Tabs.List aria-label='Ajustes del proyecto'>
        <Tabs.Tab value='general'>General</Tabs.Tab>
        <Tabs.Tab value='miembros'>Miembros</Tabs.Tab>
        <Tabs.Tab value='notificaciones'>Notificaciones</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='general'>Ajustes generales del proyecto.</Tabs.Panel>
      <Tabs.Panel value='miembros'>Gestión de miembros y permisos.</Tabs.Panel>
      <Tabs.Panel value='notificaciones'>
        Preferencias de notificaciones.
      </Tabs.Panel>
    </Tabs>
  ),
};

export const Controlled: Story = {
  render: () => {
    function ControlledTabs() {
      const [value, setValue] = useState('resumen');
      return (
        <Tabs value={value} onValueChange={setValue} className='w-96'>
          <Tabs.List aria-label='Estado del proyecto'>
            <Tabs.Tab value='resumen'>Resumen</Tabs.Tab>
            <Tabs.Tab value='tareas'>Tareas</Tabs.Tab>
            <Tabs.Tab value='historial'>Historial</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value='resumen'>
            Avance general del proyecto.
            <div className='mt-btc-4'>
              <Button size='sm' tone='brand' emphasis='outline'>
                Actualizar resumen
              </Button>
            </div>
          </Tabs.Panel>
          <Tabs.Panel value='tareas'>Tareas abiertas y cerradas.</Tabs.Panel>
          <Tabs.Panel value='historial'>Cambios recientes.</Tabs.Panel>
        </Tabs>
      );
    }
    return <ControlledTabs />;
  },
};

export const Horizontal: Story = {
  render: () => (
    <Tabs defaultValue='documentos' orientation='horizontal' className='w-96'>
      <Tabs.List aria-label='Recursos del expediente'>
        <Tabs.Tab value='documentos'>Documentos</Tabs.Tab>
        <Tabs.Tab value='fotos'>Fotos</Tabs.Tab>
        <Tabs.Tab value='planos'>Planos</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='documentos'>
        Listado de documentos del expediente.
      </Tabs.Panel>
      <Tabs.Panel value='fotos'>Galería de fotos del expediente.</Tabs.Panel>
      <Tabs.Panel value='planos'>Planos y trazados aprobados.</Tabs.Panel>
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue='perfil' orientation='vertical' className='w-96'>
      <Tabs.List aria-label='Secciones del perfil'>
        <Tabs.Tab value='perfil'>Perfil</Tabs.Tab>
        <Tabs.Tab value='seguridad'>Seguridad</Tabs.Tab>
        <Tabs.Tab value='sesiones'>Sesiones</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='perfil'>Datos personales y foto.</Tabs.Panel>
      <Tabs.Panel value='seguridad'>Contraseña y 2FA.</Tabs.Panel>
      <Tabs.Panel value='sesiones'>Dispositivos conectados.</Tabs.Panel>
    </Tabs>
  ),
};

export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue='disponibles' className='w-96'>
      <Tabs.List aria-label='Módulos'>
        <Tabs.Tab value='disponibles'>Disponibles</Tabs.Tab>
        <Tabs.Tab value='premium' disabled>
          Premium
        </Tabs.Tab>
        <Tabs.Tab value='archivados'>Archivados</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='disponibles'>Módulos activos del plan.</Tabs.Panel>
      <Tabs.Panel value='premium'>Requiere plan premium.</Tabs.Panel>
      <Tabs.Panel value='archivados'>Módulos archivados.</Tabs.Panel>
    </Tabs>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Tabs defaultValue='documentos' className='w-96'>
      <Tabs.List aria-label='Recursos del expediente'>
        <Tabs.Tab value='documentos'>Documentos</Tabs.Tab>
        <Tabs.Tab value='fotos'>Fotos</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='documentos'>
        Listado de documentos del expediente.
        <div className='mt-btc-4 flex items-center gap-btc-2'>
          <Button size='sm' iconStart='upload' iconStartCategory='action'>
            Subir documento
          </Button>
          <Button size='sm' tone='brand' emphasis='quiet'>
            Ver todos
          </Button>
        </div>
      </Tabs.Panel>
      <Tabs.Panel value='fotos'>Galería de fotos del expediente.</Tabs.Panel>
    </Tabs>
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
    <Tabs defaultValue='general' className='w-96'>
      <Tabs.List aria-label='Ajustes en modo oscuro'>
        <Tabs.Tab value='general'>General</Tabs.Tab>
        <Tabs.Tab value='miembros'>Miembros</Tabs.Tab>
        <Tabs.Tab value='notificaciones'>Notificaciones</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='general'>Ajustes generales del proyecto.</Tabs.Panel>
      <Tabs.Panel value='miembros'>Gestión de miembros y permisos.</Tabs.Panel>
      <Tabs.Panel value='notificaciones'>
        Preferencias de notificaciones.
      </Tabs.Panel>
    </Tabs>
  ),
};

export const Playground: Story = {
  args: { defaultValue: 'uno', orientation: 'horizontal' },
  render: (args) => (
    <Tabs {...args} className='w-96'>
      <Tabs.List aria-label='Playground'>
        <Tabs.Tab value='uno'>Uno</Tabs.Tab>
        <Tabs.Tab value='dos'>Dos</Tabs.Tab>
        <Tabs.Tab value='tres'>Tres</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value='uno'>Contenido uno.</Tabs.Panel>
      <Tabs.Panel value='dos'>Contenido dos.</Tabs.Panel>
      <Tabs.Panel value='tres'>Contenido tres.</Tabs.Panel>
    </Tabs>
  ),
};
