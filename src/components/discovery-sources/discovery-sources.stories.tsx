import type { Meta, StoryObj } from '@storybook/react';
import { DiscoverySources } from './discovery-sources';

const meta: Meta<typeof DiscoverySources> = {
  title: 'Components/DiscoverySources',
  component: DiscoverySources,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DiscoverySources>;

export const Default: Story = {
  args: {
    sources: [
      { label: 'Web orgánico', share: '42%' },
      { label: 'Referidos', share: '28%' },
      { label: 'Outbound', share: '18%' },
      { label: 'Eventos', share: '12%' },
    ],
    otherLabel: 'Otros canales (5%)',
    organization: 'BuilderTech',
    href: '/sources',
  },
};

export const DominioWeb: Story = {
  args: {
    sources: [
      { label: 'Búsqueda orgánica', share: '55%' },
      { label: 'Directo', share: '22%' },
      { label: 'Social', share: '13%' },
      { label: 'Referidos', share: '10%' },
    ],
    organization: 'TechCorp',
    href: '/sources/web',
  },
};

export const Equilibrado: Story = {
  args: {
    sources: [
      { label: 'Outbound', share: '30%' },
      { label: 'Inbound', share: '28%' },
      { label: 'Referidos', share: '22%' },
      { label: 'Eventos', share: '20%' },
    ],
    organization: 'BalancedCo',
    href: '/sources/balanced',
  },
};

export const UnaFuenteDominante: Story = {
  args: {
    sources: [
      { label: 'Partner único', share: '85%' },
      { label: 'Web', share: '10%' },
      { label: 'Otros', share: '5%' },
    ],
    organization: 'PartnerLed',
    href: '/sources/dominant',
  },
};

export const MuchasFuentes: Story = {
  args: {
    sources: [
      { label: 'Google Ads', share: '18%' },
      { label: 'LinkedIn', share: '16%' },
      { label: 'Email marketing', share: '14%' },
      { label: 'SEO', share: '13%' },
      { label: 'Referidos', share: '12%' },
      { label: 'Eventos', share: '10%' },
      { label: 'Directo', share: '9%' },
      { label: 'Social orgánico', share: '8%' },
    ],
    otherLabel: 'Canales menores (7%)',
    organization: 'MultiChannel',
    href: '/sources/many',
  },
};

export const SinDatos: Story = {
  args: {
    sources: [],
    organization: 'NewOrg',
    href: '/sources/empty',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};
