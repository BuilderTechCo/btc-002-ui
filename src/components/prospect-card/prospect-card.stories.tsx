import type { Meta, StoryObj } from '@storybook/react';
import { ProspectCard } from './prospect-card';

const meta: Meta<typeof ProspectCard> = {
  title: 'Components/ProspectCard',
  component: ProspectCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProspectCard>;

export const Default: Story = {
  args: {
    organization: 'BuilderTech',
    score: 87,
    status: 'calificado',
    lastActivity: 'hace 2 h',
    actionLabel: 'Ver detalle',
  },
};

export const ProspectoCalificado: Story = {
  args: {
    organization: 'Acme Corp',
    score: 92,
    status: 'calificado',
    lastActivity: 'hace 30 min',
    actionLabel: 'Avanzar',
  },
};

export const ProspectoNuevo: Story = {
  args: {
    organization: 'TechStart Inc',
    score: 45,
    status: 'nuevo',
    lastActivity: 'hace 1 d',
    actionLabel: 'Investigar',
  },
};

export const ProspectoEnProgreso: Story = {
  args: {
    organization: 'Global Industries',
    score: 67,
    status: 'en-progreso',
    lastActivity: 'hace 4 h',
    actionLabel: 'Continuar',
  },
};

export const ProspectoRiesgo: Story = {
  args: {
    organization: 'Legacy Systems',
    score: 23,
    status: 'riesgo',
    lastActivity: 'hace 3 d',
    actionLabel: 'Recuperar',
  },
};

export const ProspectoPerdido: Story = {
  args: {
    organization: 'Old Solutions',
    score: 8,
    status: 'perdido',
    lastActivity: 'hace 2 sem',
    actionLabel: 'Archivar',
  },
};

export const SinPuntuacion: Story = {
  args: {
    organization: 'Mystery Co',
    status: 'nuevo',
    lastActivity: 'hace 5 min',
    actionLabel: 'Evaluar',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
