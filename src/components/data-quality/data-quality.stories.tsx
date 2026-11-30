import type { Meta, StoryObj } from '@storybook/react';
import { DataQuality } from './data-quality';

const meta: Meta<typeof DataQuality> = {
  title: 'Components/DataQuality',
  component: DataQuality,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DataQuality>;

export const Default: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: 100 },
      { field: 'Email', completeness: 95 },
      { field: 'Teléfono', completeness: 78 },
      { field: 'Empresa', completeness: 88 },
      { field: 'Cargo', completeness: 72 },
      { field: 'LinkedIn', completeness: 45 },
      { field: 'Dirección', completeness: 33 },
      { field: 'Notas', completeness: 12 },
    ],
    threshold: 70,
    href: '/data-quality',
  },
};

export const AltaCalidad: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: 100 },
      { field: 'Email', completeness: 99 },
      { field: 'Teléfono', completeness: 95 },
      { field: 'Empresa', completeness: 97 },
      { field: 'Cargo', completeness: 92 },
      { field: 'LinkedIn', completeness: 88 },
      { field: 'Dirección', completeness: 85 },
      { field: 'Notas', completeness: 80 },
    ],
    threshold: 80,
    href: '/data-quality/high',
  },
};

export const CalidadMixta: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: 100 },
      { field: 'Email', completeness: 85 },
      { field: 'Teléfono', completeness: 60 },
      { field: 'Empresa', completeness: 75 },
      { field: 'Cargo', completeness: 40 },
      { field: 'LinkedIn', completeness: 20 },
      { field: 'Dirección', completeness: 10 },
      { field: 'Notas', completeness: 5 },
    ],
    threshold: 60,
    href: '/data-quality/mixed',
  },
};

export const BajaCalidad: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: 70 },
      { field: 'Email', completeness: 45 },
      { field: 'Teléfono', completeness: 25 },
      { field: 'Empresa', completeness: 30 },
      { field: 'Cargo', completeness: 15 },
      { field: 'LinkedIn', completeness: 8 },
      { field: 'Dirección', completeness: 5 },
      { field: 'Notas', completeness: 2 },
    ],
    threshold: 50,
    href: '/data-quality/low',
  },
};

export const SinUmbral: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: 90 },
      { field: 'Email', completeness: 75 },
      { field: 'Teléfono', completeness: 50 },
    ],
    href: '/data-quality/no-threshold',
  },
};

export const ConPorcentajesString: Story = {
  args: {
    fields: [
      { field: 'Nombre', completeness: '95%' },
      { field: 'Email', completeness: '87%' },
      { field: 'Teléfono', completeness: '62%' },
      { field: 'Empresa', completeness: '91%' },
    ],
    threshold: 70,
    href: '/data-quality/string-percent',
  },
};

export const Cargando: Story = {
  args: {
    loading: true,
    retryLabel: 'Reintentar',
  },
};

export const SinCampos: Story = {
  args: {
    fields: [],
    threshold: 70,
    href: '/data-quality/empty',
  },
};
