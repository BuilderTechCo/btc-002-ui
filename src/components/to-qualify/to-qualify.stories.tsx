import type { Meta, StoryObj } from '@storybook/react';
import { ToQualify } from './to-qualify';

const meta: Meta<typeof ToQualify> = {
  title: 'Components/ToQualify',
  component: ToQualify,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ToQualify>;

export const Default: Story = {
  args: {
    items: [
      { company: 'Acme Corp', score: 94, lastActivity: 'hace 2 h' },
      { company: 'TechStart Inc', score: 87, lastActivity: 'hace 4 h' },
      { company: 'Global Industries', score: 82, lastActivity: 'hace 6 h' },
      { company: 'DataFlow Systems', score: 76, lastActivity: 'hace 8 h' },
      { company: 'CloudNine Solutions', score: 71, lastActivity: 'hace 1 d' },
      { company: 'NextGen Labs', score: 68, lastActivity: 'hace 1 d' },
      { company: 'StartupXYZ', score: 55, lastActivity: 'hace 2 d' },
      { company: 'Legacy Co', score: 42, lastActivity: 'hace 3 d' },
      { company: 'OldTech Ltd', score: 31, lastActivity: 'hace 5 d' },
      { company: 'Mystery Ventures', score: 18, lastActivity: 'hace 1 sem' },
    ],
    href: '/prospects/to-qualify',
  },
};

export const TodosAltoScore: Story = {
  args: {
    items: [
      { company: 'Prime Target A', score: 98, lastActivity: 'hace 1 h' },
      { company: 'Prime Target B', score: 95, lastActivity: 'hace 3 h' },
      { company: 'Prime Target C', score: 91, lastActivity: 'hace 5 h' },
      { company: 'Prime Target D', score: 89, lastActivity: 'hace 7 h' },
      { company: 'Prime Target E', score: 85, lastActivity: 'hace 1 d' },
    ],
    href: '/prospects/high-value',
  },
};

export const Mixto: Story = {
  args: {
    items: [
      { company: 'Hot Lead', score: 92, lastActivity: 'hace 30 min' },
      { company: 'Warm Lead', score: 68, lastActivity: 'hace 4 h' },
      { company: 'Cool Lead', score: 35, lastActivity: 'hace 2 d' },
      { company: 'Cold Lead', score: 12, lastActivity: 'hace 1 sem' },
    ],
    href: '/prospects/mixed',
  },
};

export const ListaVacia: Story = {
  args: {
    items: [],
    href: '/prospects/empty',
  },
};

export const SoloTop3: Story = {
  args: {
    items: [
      { company: 'Campeón', score: 99, lastActivity: 'ahora' },
      { company: 'Subcampeón', score: 94, lastActivity: 'hace 1 h' },
      { company: 'Tercero', score: 88, lastActivity: 'hace 2 h' },
    ],
    href: '/prospects/top',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
