import type { Meta, StoryObj } from '@storybook/react';
import { TopProspects } from './top-prospects';

const meta: Meta<typeof TopProspects> = {
  title: 'Components/TopProspects',
  component: TopProspects,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TopProspects>;

export const Default: Story = {
  args: {
    items: [
      { company: 'Acme Corp', score: 98, lastActivity: 'hace 30 min' },
      { company: 'TechStart Inc', score: 94, lastActivity: 'hace 2 h' },
      { company: 'Global Industries', score: 91, lastActivity: 'hace 4 h' },
      { company: 'DataFlow Systems', score: 87, lastActivity: 'hace 6 h' },
      { company: 'CloudNine Solutions', score: 83, lastActivity: 'hace 8 h' },
      { company: 'NextGen Labs', score: 79, lastActivity: 'hace 1 d' },
      { company: 'StartupXYZ', score: 75, lastActivity: 'hace 1 d' },
      { company: 'Legacy Co', score: 71, lastActivity: 'hace 2 d' },
      { company: 'OldTech Ltd', score: 68, lastActivity: 'hace 3 d' },
      { company: 'Mystery Ventures', score: 65, lastActivity: 'hace 5 d' },
    ],
    href: '/prospects/top',
  },
};

export const Top10Completo: Story = {
  args: {
    items: [
      { company: 'Alpha Corp', score: 100, lastActivity: 'ahora' },
      { company: 'Beta Systems', score: 99, lastActivity: 'hace 15 min' },
      { company: 'Gamma Inc', score: 97, lastActivity: 'hace 1 h' },
      { company: 'Delta Labs', score: 95, lastActivity: 'hace 2 h' },
      { company: 'Epsilon Co', score: 93, lastActivity: 'hace 3 h' },
      { company: 'Zeta Solutions', score: 91, lastActivity: 'hace 4 h' },
      { company: 'Eta Ventures', score: 89, lastActivity: 'hace 6 h' },
      { company: 'Theta Group', score: 87, lastActivity: 'hace 8 h' },
      { company: 'Iota Labs', score: 85, lastActivity: 'hace 1 d' },
      { company: 'Kappa Industries', score: 83, lastActivity: 'hace 1 d' },
    ],
    href: '/leaderboard',
  },
};

export const SoloTop3: Story = {
  args: {
    items: [
      { company: '🏆 Campeón Absoluto', score: 99, lastActivity: 'hace 5 min' },
      {
        company: '🥈 Excelente Contendor',
        score: 94,
        lastActivity: 'hace 1 h',
      },
      { company: '🥉 Muy Fuerte', score: 89, lastActivity: 'hace 3 h' },
    ],
    href: '/top3',
  },
};

export const EmpatePuntuaciones: Story = {
  args: {
    items: [
      { company: 'Empate A', score: 85, lastActivity: 'hace 1 h' },
      { company: 'Empate B', score: 85, lastActivity: 'hace 2 h' },
      { company: 'Empate C', score: 85, lastActivity: 'hace 3 h' },
      { company: 'Siguiente', score: 82, lastActivity: 'hace 4 h' },
      { company: 'Otro', score: 78, lastActivity: 'hace 5 h' },
    ],
    href: '/ties',
  },
};

export const ListaVacia: Story = {
  args: {
    items: [],
    href: '/empty',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
