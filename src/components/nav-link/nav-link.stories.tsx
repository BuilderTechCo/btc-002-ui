import type { Meta, StoryObj } from '@storybook/react';
import NavLink from './nav-link';
import type { NavLinkBadgeTone, NavLinkProps } from './nav-link.types';

const meta: Meta<NavLinkProps> = {
  title: 'Components/NavLink',
  component: NavLink,
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Nombre del icono (ej: "dashboard")',
      table: { category: 'Iconos' },
    },
    iconCategory: {
      control: 'select',
      options: ['nav', 'action', 'status', 'empty'],
      description: 'Categoría del icono',
      table: { category: 'Iconos', defaultValue: { summary: 'nav' } },
    },
    badge: {
      control: 'text',
      description: 'Badge de notificación (texto o número)',
      table: { category: 'Contenido' },
    },
    badgeTone: {
      control: 'select',
      options: [
        'brand',
        'success',
        'warning',
        'danger',
        'info',
      ] as NavLinkBadgeTone[],
      description: 'Tono del badge (glosario v1.0.0)',
      table: { category: 'Apariencia', defaultValue: { summary: 'brand' } },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Alineación del contenido',
      table: { category: 'Apariencia', defaultValue: { summary: 'start' } },
    },
    padding: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del padding',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    active: {
      control: 'boolean',
      description: 'Enlace activo (aria-current=page)',
      table: { category: 'Estado' },
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilitado',
      table: { category: 'Estado' },
    },
  },
};

export default meta;
type Story = StoryObj<NavLinkProps>;

// --- Stories Básicas ---
export const Default: Story = {
  args: {
    children: 'Dashboard',
    href: '/dashboard',
  },
};

export const Active: Story = {
  args: {
    children: 'Dashboard (Active)',
    href: '/dashboard',
    active: true,
  },
};

// --- Badge ---
export const WithBadge: Story = {
  args: {
    children: 'Notifications',
    href: '/notifications',
    badge: 5,
  },
};

export const WithDangerBadge: Story = {
  args: {
    children: 'Errors',
    href: '/errors',
    badge: 12,
    badgeTone: 'danger',
  },
};

export const WithWarningBadge: Story = {
  args: {
    children: 'Warnings',
    href: '/warnings',
    badge: 3,
    badgeTone: 'warning',
  },
};

export const WithSuccessBadge: Story = {
  args: {
    children: 'Approvals',
    href: '/approvals',
    badge: 7,
    badgeTone: 'success',
  },
};

// --- Iconos ---
export const WithIcon: Story = {
  args: {
    children: 'Settings',
    href: '/settings',
    icon: 'settings',
    iconCategory: 'nav',
  },
};

export const WithIconAndBadge: Story = {
  args: {
    children: 'Messages',
    href: '/messages',
    icon: 'message-square',
    iconCategory: 'nav',
    badge: 3,
    badgeTone: 'success',
  },
};

// --- Estados ---
export const Disabled: Story = {
  args: {
    children: 'Disabled Link',
    href: '/disabled',
    disabled: true,
  },
};

// --- Alineación y padding ---
export const AlignCenter: Story = {
  args: {
    children: 'Centered',
    href: '/centered',
    align: 'center',
  },
};

export const AlignEnd: Story = {
  args: {
    children: 'Aligned end',
    href: '/end',
    align: 'end',
  },
};

export const PaddingSm: Story = {
  args: {
    children: 'Small Padding',
    href: '/small',
    padding: 'sm',
  },
};

export const PaddingLg: Story = {
  args: {
    children: 'Large Padding',
    href: '/large',
    padding: 'lg',
  },
};

// --- Matrices ---
export const AllBadgeTones: Story = {
  render: () => (
    <nav className='flex w-64 flex-col gap-btc-1' aria-label='Badge tones'>
      {(
        ['brand', 'success', 'warning', 'danger', 'info'] as NavLinkBadgeTone[]
      ).map((badgeTone) => (
        <NavLink
          key={badgeTone}
          href={`#/${badgeTone}`}
          badge={5}
          badgeTone={badgeTone}
        >
          {badgeTone}
        </NavLink>
      ))}
    </nav>
  ),
};

// --- Dark Mode ---
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <nav className='flex w-64 flex-col gap-btc-1' aria-label='Dark mode'>
      <NavLink href='#/dashboard' icon='dashboard' active>
        Dashboard
      </NavLink>
      <NavLink href='#/projects' icon='folder' badge={3} badgeTone='success'>
        Projects
      </NavLink>
      <NavLink href='#/team' icon='users'>
        Team
      </NavLink>
      <NavLink href='#/settings' icon='settings'>
        Settings
      </NavLink>
      <NavLink
        href='#/billing'
        icon='credit-card'
        badge={1}
        badgeTone='warning'
      >
        Billing
      </NavLink>
    </nav>
  ),
};

// --- Ejemplo de navegación ---
export const NavigationExample: Story = {
  render: () => (
    <nav className='flex w-64 flex-col gap-btc-1' aria-label='Main navigation'>
      <NavLink href='/dashboard' icon='dashboard' iconCategory='nav'>
        Dashboard
      </NavLink>
      <NavLink
        href='/projects'
        icon='folder'
        iconCategory='nav'
        badge={3}
        badgeTone='success'
      >
        Projects
      </NavLink>
      <NavLink href='/team' icon='users' iconCategory='nav' active>
        Team
      </NavLink>
      <NavLink href='/settings' icon='settings' iconCategory='nav'>
        Settings
      </NavLink>
      <NavLink
        href='/billing'
        icon='credit-card'
        iconCategory='nav'
        badgeTone='warning'
        badge={1}
      >
        Billing
      </NavLink>
    </nav>
  ),
};

// --- Playground ---
export const Playground: Story = {
  args: {
    children: 'Dashboard',
    href: '/dashboard',
    icon: 'dashboard',
    badgeTone: 'brand',
    align: 'start',
    padding: 'md',
  },
};
