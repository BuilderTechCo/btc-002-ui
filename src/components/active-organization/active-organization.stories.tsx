import type { Meta, StoryObj } from '@storybook/react';
import { ActiveOrganization } from './active-organization';

const meta: Meta<typeof ActiveOrganization> = {
  title: 'Components/ActiveOrganization',
  component: ActiveOrganization,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActiveOrganization>;

export const Default: Story = {
  args: {
    organization: 'BuilderTech',
    members: 47,
    companiesManaged: 12,
  },
};

export const OrganizacionGrande: Story = {
  args: {
    organization: 'Enterprise Corp',
    members: 234,
    companiesManaged: 56,
  },
};

export const OrganizacionPequena: Story = {
  args: {
    organization: 'StartupXYZ',
    members: 5,
    companiesManaged: 1,
  },
};

export const SinOrganizacion: Story = {
  args: {
    organization: '—',
    members: 0,
    companiesManaged: 0,
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};

export const NombreLargo: Story = {
  args: {
    organization: 'Global Technology Solutions International Inc.',
    members: 89,
    companiesManaged: 23,
  },
};
