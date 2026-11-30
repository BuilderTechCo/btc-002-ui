import type { Meta, StoryObj } from '@storybook/react';
import { ResearchQueue } from './research-queue';

const meta: Meta<typeof ResearchQueue> = {
  title: 'Components/ResearchQueue',
  component: ResearchQueue,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ResearchQueue>;

export const Default: Story = {
  args: {
    states: [
      {
        id: 'queued',
        label: 'En cola',
        count: 12,
        preview: { company: 'Acme Corp', domain: 'acme.com' },
        retryLabel: 'Reintentar',
      },
      {
        id: 'in-progress',
        label: 'En progreso',
        count: 5,
        preview: { company: 'TechStart', domain: 'techstart.io' },
      },
      {
        id: 'completed',
        label: 'Completados',
        count: 28,
        preview: { company: 'Global Inc', domain: 'global.com' },
      },
      {
        id: 'failed',
        label: 'Fallidos',
        count: 3,
        preview: { company: 'Legacy Co', domain: 'legacy.net' },
        retryLabel: 'Reintentar',
      },
    ],
  },
};

export const ColaLlena: Story = {
  args: {
    states: [
      {
        id: 'queued',
        label: 'En cola',
        count: 47,
        preview: { company: 'StartupXYZ', domain: 'startupxyz.com' },
        retryLabel: 'Reintentar',
      },
      {
        id: 'in-progress',
        label: 'En progreso',
        count: 8,
        preview: { company: 'DataFlow', domain: 'dataflow.ai' },
      },
      {
        id: 'completed',
        label: 'Completados',
        count: 156,
        preview: { company: 'CloudNine', domain: 'cloudnine.io' },
      },
      {
        id: 'failed',
        label: 'Fallidos',
        count: 12,
        preview: { company: 'OldTech', domain: 'oldtech.biz' },
        retryLabel: 'Reintentar',
      },
    ],
  },
};

export const ColaVacia: Story = {
  args: {
    states: [
      { id: 'queued', label: 'En cola', count: 0 },
      { id: 'in-progress', label: 'En progreso', count: 0 },
      { id: 'completed', label: 'Completados', count: 0 },
      { id: 'failed', label: 'Fallidos', count: 0 },
    ],
  },
};

export const SoloPendientes: Story = {
  args: {
    states: [
      {
        id: 'queued',
        label: 'Pendientes',
        count: 23,
        preview: { company: 'NextGen', domain: 'nextgen.dev' },
      },
    ],
  },
};

export const ConFallosCriticos: Story = {
  args: {
    states: [
      {
        id: 'queued',
        label: 'En cola',
        count: 8,
        preview: { company: 'Acme', domain: 'acme.com' },
      },
      {
        id: 'failed',
        label: 'Errores críticos',
        count: 15,
        preview: { company: 'BrokenSys', domain: 'broken.sys' },
        retryLabel: 'Reintentar ahora',
      },
    ],
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
