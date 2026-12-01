import type { Meta, StoryObj } from '@storybook/react';
import { NoFollowUp } from './no-follow-up';

const meta: Meta<typeof NoFollowUp> = {
  title: 'Components/NoFollowUp',
  component: NoFollowUp,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NoFollowUp>;

export const Default: Story = {
  args: {
    items: [
      { company: 'Acme Corp', daysWithoutActivity: 3 },
      { company: 'TechStart Inc', daysWithoutActivity: 8 },
      { company: 'Global Industries', daysWithoutActivity: 15 },
      { company: 'DataFlow Systems', daysWithoutActivity: 5 },
      { company: 'CloudNine Solutions', daysWithoutActivity: 21 },
    ],
    days: 7,
    href: '/followup',
  },
};

export const CriticosUrgentes: Story = {
  args: {
    items: [
      { company: 'Ghost Lead A', daysWithoutActivity: 45 },
      { company: 'Ghost Lead B', daysWithoutActivity: 32 },
      { company: 'Ghost Lead C', daysWithoutActivity: 28 },
      { company: 'Ghost Lead D', daysWithoutActivity: 19 },
      { company: 'Ghost Lead E', daysWithoutActivity: 14 },
    ],
    days: 7,
    href: '/followup/critical',
  },
};

export const ProximosAVencer: Story = {
  args: {
    items: [
      { company: 'Almost Due A', daysWithoutActivity: 6 },
      { company: 'Almost Due B', daysWithoutActivity: 6 },
      { company: 'Almost Due C', daysWithoutActivity: 5 },
      { company: 'Almost Due D', daysWithoutActivity: 5 },
      { company: 'Almost Due E', daysWithoutActivity: 4 },
    ],
    days: 7,
    href: '/followup/soon',
  },
};

export const SoloUrgentes: Story = {
  args: {
    items: [
      { company: 'Urgente 1', daysWithoutActivity: 20 },
      { company: 'Urgente 2', daysWithoutActivity: 18 },
      { company: 'Urgente 3', daysWithoutActivity: 15 },
    ],
    days: 7,
    href: '/followup/urgent-only',
  },
};

export const SinPendientes: Story = {
  args: {
    items: [],
    days: 7,
    href: '/followup/empty',
  },
};

export const UmbralPersonalizado: Story = {
  args: {
    items: [
      { company: 'Lead A', daysWithoutActivity: 12 },
      { company: 'Lead B', daysWithoutActivity: 9 },
      { company: 'Lead C', daysWithoutActivity: 6 },
      { company: 'Lead D', daysWithoutActivity: 3 },
    ],
    days: 10,
    href: '/followup/custom-threshold',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};

export const ConEnlaceVerTodos: Story = {
  args: {
    items: [
      { company: 'Empresa A', daysWithoutActivity: 10 },
      { company: 'Empresa B', daysWithoutActivity: 8 },
      { company: 'Empresa C', daysWithoutActivity: 5 },
    ],
    days: 7,
    href: '/followup/all',
  },
};
