import type { Meta, StoryObj } from '@storybook/react';
import { ProspectingFunnel } from './prospecting-funnel';

const meta: Meta<typeof ProspectingFunnel> = {
  title: 'Components/ProspectingFunnel',
  component: ProspectingFunnel,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProspectingFunnel>;

export const Default: Story = {
  args: {
    stages: [
      { id: 'descubrir', label: 'Descubrir', count: 150, rate: '100%' },
      { id: 'contactar', label: 'Contactar', count: 120, rate: '80%' },
      { id: 'calificar', label: 'Calificar', count: 85, rate: '71%' },
      { id: 'propuesta', label: 'Propuesta', count: 45, rate: '53%' },
      { id: 'cerrar', label: 'Cerrar', count: 28, rate: '62%' },
    ],
  },
};

export const FunnelCompleto: Story = {
  args: {
    stages: [
      { id: 'leads', label: 'Leads', count: 500, rate: '100%' },
      { id: 'mql', label: 'MQL', count: 320, rate: '64%' },
      { id: 'sql', label: 'SQL', count: 180, rate: '56%' },
      { id: 'oportunidad', label: 'Oportunidad', count: 95, rate: '53%' },
      { id: 'propuesta', label: 'Propuesta', count: 50, rate: '53%' },
      { id: 'negociacion', label: 'Negociación', count: 25, rate: '50%' },
      { id: 'ganado', label: 'Ganado', count: 15, rate: '60%' },
    ],
  },
};

export const FunnelMinimo: Story = {
  args: {
    stages: [
      { id: 'inicio', label: 'Inicio', count: 50, rate: '100%' },
      { id: 'fin', label: 'Fin', count: 12, rate: '24%' },
    ],
  },
};

export const UnaEtapa: Story = {
  args: {
    stages: [{ id: 'solo', label: 'Solo etapa', count: 42, rate: '100%' }],
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};

export const SinDatos: Story = {
  args: {
    stages: [],
  },
};
