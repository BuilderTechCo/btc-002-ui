import type { Meta, StoryObj } from '@storybook/react';
import Skeleton from './skeleton';
import { Separator } from '../separator';
import type { SkeletonKind, SkeletonProps } from './skeleton.types';

const meta: Meta<SkeletonProps> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    // `centered` shrink-wraps el contenedor y los skeletons (width 100%)
    // quedan con ancho 0. `padded` conserva el ancho disponible.
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    kind: {
      control: 'select',
      options: [
        'text',
        'circle',
        'rect',
        'card',
        'table-row',
      ] as SkeletonKind[],
      description: 'Tipo estructural del placeholder (glosario v1.0.0)',
      table: { category: 'Apariencia', defaultValue: { summary: 'text' } },
    },
    width: {
      control: 'text',
      description: 'Ancho (px si es número; por defecto 100%, 40px en circle)',
      table: { category: 'Dimensiones' },
    },
    height: {
      control: 'text',
      description: 'Alto (px si es número)',
      table: { category: 'Dimensiones' },
    },
    lines: {
      control: 'number',
      min: 1,
      max: 10,
      description: 'Número de líneas (solo kind=text)',
      table: { category: 'Contenido', defaultValue: { summary: '1' } },
    },
    animated: {
      control: 'boolean',
      description: 'Animación de pulso',
      table: { category: 'Estado', defaultValue: { summary: 'true' } },
    },
  },
};

export default meta;
type Story = StoryObj<SkeletonProps>;

// --- Stories Básicas ---
export const Default: Story = {
  args: {
    kind: 'text',
  },
};

// Conservada para la spec visual e2e (components-skeleton--text-default)
export const TextDefault: Story = {
  args: {
    kind: 'text',
  },
};

// --- Tipos estructurales ---
export const KindText: Story = {
  args: {
    kind: 'text',
  },
};

export const KindCircle: Story = {
  args: {
    kind: 'circle',
    width: '48px',
    height: '48px',
  },
};

export const KindRect: Story = {
  args: {
    kind: 'rect',
    width: '100%',
    height: '120px',
  },
};

export const KindCard: Story = {
  args: {
    kind: 'card',
    width: '100%',
    height: '200px',
  },
};

export const KindTableRow: Story = {
  args: {
    kind: 'table-row',
    width: '100%',
    height: '48px',
  },
};

// --- Líneas de texto ---
export const TextMultipleLines: Story = {
  args: {
    kind: 'text',
    lines: 3,
  },
};

export const TextManyLines: Story = {
  args: {
    kind: 'text',
    lines: 5,
  },
};

// --- Dimensiones ---
export const RectSquare: Story = {
  args: {
    kind: 'rect',
    width: '100px',
    height: '100px',
  },
};

export const RectWide: Story = {
  args: {
    kind: 'rect',
    width: '300px',
    height: '60px',
  },
};

export const CircleSmall: Story = {
  args: {
    kind: 'circle',
    width: '32px',
    height: '32px',
  },
};

export const CircleLarge: Story = {
  args: {
    kind: 'circle',
    width: '80px',
    height: '80px',
  },
};

export const CardSmall: Story = {
  args: {
    kind: 'card',
    width: '280px',
    height: '160px',
  },
};

// --- Estado ---
export const Static: Story = {
  args: {
    kind: 'rect',
    width: '200px',
    height: '100px',
    animated: false,
  },
};

// --- Matrices ---
export const AllKinds: Story = {
  render: () => (
    <div className='w-96 space-y-btc-4'>
      {(['text', 'circle', 'rect', 'card', 'table-row'] as SkeletonKind[]).map(
        (kind) => (
          <div key={kind} className='flex items-center gap-btc-3'>
            <span className='w-24 text-btc-caption text-btc-text-muted'>
              {kind}
            </span>
            <div className='flex-1'>
              {kind === 'circle' ? (
                <Skeleton kind='circle' width='40px' height='40px' />
              ) : (
                <Skeleton kind={kind} />
              )}
            </div>
          </div>
        ),
      )}
    </div>
  ),
};

// --- Dark Mode ---
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='w-96 space-y-btc-4'>
      <Skeleton kind='text' lines={2} />
      <Skeleton kind='rect' height='120px' />
      <div className='flex items-center gap-btc-3'>
        <Skeleton kind='circle' width='40px' height='40px' />
        <Skeleton kind='text' lines={2} className='flex-1' />
      </div>
      <Skeleton kind='card' height='160px' />
      <Skeleton kind='table-row' />
    </div>
  ),
};

// --- Composiciones ---
export const CardWithContent: Story = {
  render: () => (
    <div className='w-80 space-y-btc-4'>
      <Skeleton kind='rect' width='100%' height='160px' />
      <Skeleton kind='text' lines={1} className='w-3/4' />
      <Skeleton kind='text' lines={3} />
      <div className='flex gap-btc-3 pt-btc-2'>
        <Skeleton kind='circle' width='32px' height='32px' />
        <Skeleton kind='text' lines={2} className='flex-1' />
      </div>
    </div>
  ),
};

export const ArticleLayout: Story = {
  render: () => (
    <div className='w-96 space-y-btc-6'>
      <Skeleton kind='text' lines={1} className='w-1/3' />
      <Skeleton kind='rect' width='100%' height='240px' />
      <Skeleton kind='text' lines={5} />
      <Skeleton kind='text' lines={4} />
      <Skeleton kind='text' lines={3} />
    </div>
  ),
};

export const ProfileCard: Story = {
  render: () => (
    <div className='w-72'>
      <div className='bg-btc-surface border border-btc-border-default rounded-btc-lg p-btc-6 space-y-btc-4'>
        <div className='flex items-center gap-btc-4'>
          <Skeleton kind='circle' width='56px' height='56px' />
          <div className='flex-1 space-y-btc-2'>
            <Skeleton kind='text' lines={1} className='w-1/2' />
            <Skeleton kind='text' lines={1} className='w-1/3' />
          </div>
        </div>
        <Separator />
        <div className='space-y-btc-3'>
          <Skeleton kind='text' lines={1} />
          <Skeleton kind='text' lines={1} className='w-5/6' />
          <Skeleton kind='text' lines={2} />
        </div>
        <Separator />
        <div className='flex gap-btc-3'>
          <Skeleton kind='rect' width='100px' height='36px' />
          <Skeleton kind='rect' width='100px' height='36px' />
        </div>
      </div>
    </div>
  ),
};

export const TableSkeleton: Story = {
  render: () => (
    <div className='w-full max-w-2xl'>
      <div className='overflow-x-auto'>
        <table className='w-full border-collapse'>
          <thead>
            <tr className='border-b border-btc-border-default'>
              <th className='text-left p-btc-3 text-btc-caption font-medium text-btc-text-muted'>
                Name
              </th>
              <th className='text-left p-btc-3 text-btc-caption font-medium text-btc-text-muted'>
                Role
              </th>
              <th className='text-left p-btc-3 text-btc-caption font-medium text-btc-text-muted'>
                Status
              </th>
              <th className='text-left p-btc-3 text-btc-caption font-medium text-btc-text-muted'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {[...Array(4)].map((_, i) => (
              <tr key={i} className='border-b border-btc-border-subtle'>
                <td className='p-btc-3'>
                  <Skeleton kind='text' lines={1} className='w-32' />
                </td>
                <td className='p-btc-3'>
                  <Skeleton kind='text' lines={1} className='w-24' />
                </td>
                <td className='p-btc-3'>
                  <Skeleton kind='rect' width='80px' height='24px' />
                </td>
                <td className='p-btc-3'>
                  <Skeleton kind='rect' width='60px' height='28px' />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ),
};

export const ListSkeleton: Story = {
  render: () => (
    <div className='w-80 space-y-btc-3'>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className='flex items-center gap-btc-3 p-btc-3 bg-btc-surface border border-btc-border-default rounded-btc-md'
        >
          <Skeleton kind='circle' width='40px' height='40px' />
          <div className='flex-1 space-y-btc-1'>
            <Skeleton kind='text' lines={1} className='w-2/3' />
            <Skeleton kind='text' lines={1} className='w-1/2' />
          </div>
          <Skeleton kind='rect' width='80px' height='32px' />
        </div>
      ))}
    </div>
  ),
};

// --- Playground ---
export const Playground: Story = {
  args: {
    kind: 'text',
    lines: 3,
    animated: true,
  },
};
