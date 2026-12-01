import type { Meta, StoryObj } from '@storybook/react';
import Sidebar from './sidebar';
import type { SidebarProps } from './sidebar.types';
import { NavLink } from '../nav-link';
import { Button } from '../button';

const meta: Meta<SidebarProps> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Etiqueta accesible del nav interior',
      table: {
        category: 'Contenido',
        defaultValue: { summary: 'Navegación lateral' },
      },
    },
    collapsed: {
      control: 'boolean',
      description: 'Ancho colapsado tokenizado',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    children: {
      control: 'text',
      description: 'Enlaces y acciones del nav (NavLink, Button…)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<SidebarProps>;

export const Default: Story = {
  render: () => (
    <div className='flex h-80 overflow-hidden rounded-btc-md border border-btc-border-default'>
      <Sidebar>
        <NavLink href='#/dashboard' leftIcon='dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='#/crm' leftIcon='crm'>
          CRM
        </NavLink>
        <NavLink href='#/proyectos' leftIcon='components'>
          Proyectos
        </NavLink>
        <NavLink href='#/ajustes' leftIcon='settings'>
          Ajustes
        </NavLink>
      </Sidebar>
      <main className='flex-1 p-btc-4 text-btc-control text-btc-text-secondary'>
        Contenido principal
      </main>
    </div>
  ),
};

export const Collapsed: Story = {
  render: () => (
    <div className='flex h-80 overflow-hidden rounded-btc-md border border-btc-border-default'>
      <Sidebar collapsed label='Navegación compacta'>
        <NavLink href='#/dashboard' leftIcon='dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='#/crm' leftIcon='crm'>
          CRM
        </NavLink>
        <NavLink href='#/proyectos' leftIcon='components'>
          Proyectos
        </NavLink>
      </Sidebar>
      <main className='flex-1 p-btc-4 text-btc-control text-btc-text-secondary'>
        Contenido principal
      </main>
    </div>
  ),
};

export const WithFooterAction: Story = {
  render: () => (
    <div className='flex h-80 overflow-hidden rounded-btc-md border border-btc-border-default'>
      <Sidebar label='Navegación con acciones'>
        <NavLink href='#/dashboard' leftIcon='dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='#/proyectos' leftIcon='components'>
          Proyectos
        </NavLink>
        <div className='mt-auto pt-btc-4'>
          <Button
            tone='brand'
            emphasis='quiet'
            fullWidth
            iconStart='logout'
            iconStartCategory='nav'
          >
            Salir
          </Button>
        </div>
      </Sidebar>
      <main className='flex-1 p-btc-4 text-btc-control text-btc-text-secondary'>
        Contenido principal
      </main>
    </div>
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
    <div className='flex h-80 overflow-hidden rounded-btc-md border border-btc-border-default'>
      <Sidebar>
        <NavLink href='#/dashboard' leftIcon='dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='#/crm' leftIcon='crm'>
          CRM
        </NavLink>
        <NavLink href='#/proyectos' leftIcon='components'>
          Proyectos
        </NavLink>
      </Sidebar>
      <main className='flex-1 p-btc-4 text-btc-control text-btc-text-secondary'>
        Contenido principal
      </main>
    </div>
  ),
};

export const Playground: Story = {
  args: { label: 'Navegación configurable', collapsed: false },
  render: (args) => (
    <div className='flex h-80 overflow-hidden rounded-btc-md border border-btc-border-default'>
      <Sidebar {...args}>
        <NavLink href='#/dashboard' leftIcon='dashboard' active>
          Dashboard
        </NavLink>
        <NavLink href='#/crm' leftIcon='crm'>
          CRM
        </NavLink>
      </Sidebar>
      <main className='flex-1 p-btc-4 text-btc-control text-btc-text-secondary'>
        Contenido principal
      </main>
    </div>
  ),
};
