import type { Meta, StoryObj } from '@storybook/react';
import { RecentActivity } from './recent-activity';

const meta: Meta<typeof RecentActivity> = {
  title: 'Components/RecentActivity',
  component: RecentActivity,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RecentActivity>;

export const Default: Story = {
  args: {
    events: [
      {
        company: 'Acme Corp',
        action: 'Actualización',
        relativeDate: 'hace 30 min',
        absoluteDate: '2026-11-30 10:30',
      },
      {
        company: 'TechStart Inc',
        action: 'Llamada',
        relativeDate: 'hace 2 h',
        absoluteDate: '2026-11-30 08:45',
      },
      {
        company: 'Global Industries',
        action: 'Email',
        relativeDate: 'hace 4 h',
        absoluteDate: '2026-11-30 06:20',
      },
      {
        company: 'DataFlow Systems',
        action: 'Reunión',
        relativeDate: 'hace 1 d',
        absoluteDate: '2026-11-29 14:00',
      },
      {
        company: 'CloudNine Solutions',
        action: 'Nota',
        relativeDate: 'hace 2 d',
        absoluteDate: '2026-11-28 11:30',
      },
    ],
    href: '/activity',
  },
};

export const MuchaActividad: Story = {
  args: {
    events: [
      {
        company: 'Startup A',
        action: 'Actualización',
        relativeDate: 'hace 5 min',
        absoluteDate: '2026-11-30 11:25',
      },
      {
        company: 'Startup B',
        action: 'Llamada',
        relativeDate: 'hace 15 min',
        absoluteDate: '2026-11-30 11:15',
      },
      {
        company: 'Startup C',
        action: 'Email',
        relativeDate: 'hace 30 min',
        absoluteDate: '2026-11-30 11:00',
      },
      {
        company: 'Startup D',
        action: 'Reunión',
        relativeDate: 'hace 45 min',
        absoluteDate: '2026-11-30 10:45',
      },
      {
        company: 'Startup E',
        action: 'Nota',
        relativeDate: 'hace 1 h',
        absoluteDate: '2026-11-30 10:30',
      },
      {
        company: 'Startup F',
        action: 'Actualización',
        relativeDate: 'hace 2 h',
        absoluteDate: '2026-11-30 09:30',
      },
      {
        company: 'Startup G',
        action: 'Llamada',
        relativeDate: 'hace 3 h',
        absoluteDate: '2026-11-30 08:30',
      },
      {
        company: 'Startup H',
        action: 'Email',
        relativeDate: 'hace 4 h',
        absoluteDate: '2026-11-30 07:30',
      },
      {
        company: 'Startup I',
        action: 'Reunión',
        relativeDate: 'hace 5 h',
        absoluteDate: '2026-11-30 06:30',
      },
      {
        company: 'Startup J',
        action: 'Nota',
        relativeDate: 'hace 6 h',
        absoluteDate: '2026-11-30 05:30',
      },
    ],
    href: '/activity/full',
  },
};

export const SoloLlamadas: Story = {
  args: {
    events: [
      {
        company: 'Cliente VIP',
        action: 'Llamada',
        relativeDate: 'hace 1 h',
        absoluteDate: '2026-11-30 10:30',
      },
      {
        company: 'Prospecto Caliente',
        action: 'Llamada',
        relativeDate: 'hace 3 h',
        absoluteDate: '2026-11-30 08:30',
      },
      {
        company: 'Lead Frío',
        action: 'Llamada',
        relativeDate: 'hace 1 d',
        absoluteDate: '2026-11-29 10:30',
      },
    ],
    href: '/activity/calls',
  },
};

export const SinActividad: Story = {
  args: {
    events: [],
    href: '/activity/empty',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
