import type { Meta, StoryObj } from '@storybook/react';
import { QualificationDistribution } from './qualification-distribution';

const meta: Meta<typeof QualificationDistribution> = {
  title: 'Components/QualificationDistribution',
  component: QualificationDistribution,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof QualificationDistribution>;

export const Default: Story = {
  args: {
    levels: [
      { level: 'A', count: 45 },
      { level: 'B', count: 78 },
      { level: 'C', count: 112 },
      { level: 'D', count: 65 },
      { level: 'Sin calificar', count: 23 },
    ],
    organization: 'BuilderTech',
    href: '/qualification',
  },
};

export const MayormenteCalificados: Story = {
  args: {
    levels: [
      { level: 'A', count: 120 },
      { level: 'B', count: 85 },
      { level: 'C', count: 30 },
      { level: 'D', count: 8 },
      { level: 'Sin calificar', count: 5 },
    ],
    organization: 'HighPerformer',
    href: '/qualification/high',
  },
};

export const NecesitaAtencion: Story = {
  args: {
    levels: [
      { level: 'A', count: 12 },
      { level: 'B', count: 25 },
      { level: 'C', count: 68 },
      { level: 'D', count: 145 },
      { level: 'Sin calificar', count: 42 },
    ],
    organization: 'NeedsWork',
    href: '/qualification/attention',
  },
};

export const SoloNivelA: Story = {
  args: {
    levels: [{ level: 'A', count: 50 }],
    organization: 'EliteOnly',
    href: '/qualification/only-a',
  },
};

export const MuchosSinCalificar: Story = {
  args: {
    levels: [
      { level: 'A', count: 5 },
      { level: 'B', count: 8 },
      { level: 'C', count: 12 },
      { level: 'D', count: 15 },
      { level: 'Sin calificar', count: 180 },
    ],
    organization: 'NewLeads',
    href: '/qualification/unqualified',
  },
};

export const DistribucionUniforme: Story = {
  args: {
    levels: [
      { level: 'A', count: 40 },
      { level: 'B', count: 42 },
      { level: 'C', count: 38 },
      { level: 'D', count: 41 },
      { level: 'Sin calificar', count: 39 },
    ],
    organization: 'BalancedDist',
    href: '/qualification/uniform',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};

export const SinNiveles: Story = {
  args: {
    levels: [],
    organization: 'EmptyOrg',
    href: '/qualification/empty',
  },
};
