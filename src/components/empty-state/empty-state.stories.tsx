import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import EmptyState from './empty-state';
import type {
  EmptyStateIllustration,
  EmptyStateProps,
  EmptyStateSize,
} from './empty-state.types';

const meta: Meta<EmptyStateProps> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Título principal',
      table: { category: 'Contenido' },
    },
    description: {
      control: 'text',
      description: 'Descripción',
      table: { category: 'Contenido' },
    },
    illustration: {
      control: 'select',
      options: [
        'default',
        'folder',
        'inbox',
        'users',
        'package',
        'target',
        'building',
        'building2',
      ] as EmptyStateIllustration[],
      description: 'Ilustración (icono de la categoría empty)',
      table: { category: 'Apariencia', defaultValue: { summary: 'default' } },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] as EmptyStateSize[],
      description: 'Tamaño del contenedor',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    centered: {
      control: 'boolean',
      description: 'Centrar el contenido',
      table: { category: 'Apariencia', defaultValue: { summary: 'true' } },
    },
  },
};

export default meta;
type Story = StoryObj<EmptyStateProps>;

// --- Stories Básicas ---
export const Default: Story = {
  args: {
    title: 'No data available',
    description: 'There are no items to display at the moment.',
  },
};

// --- Ilustraciones ---
export const Inbox: Story = {
  args: {
    title: 'Inbox is empty',
    description: 'You have no new messages. Relax and enjoy!',
    illustration: 'inbox',
  },
};

export const NoUsers: Story = {
  args: {
    title: 'No users found',
    description: 'Start by inviting team members to collaborate.',
    illustration: 'users',
    action: { label: 'Invite Users', onClick: fn() },
  },
};

export const NoProjects: Story = {
  args: {
    title: 'No projects yet',
    description: 'Create your first project to get started.',
    illustration: 'folder',
    action: {
      label: 'Create Project',
      onClick: fn(),
      icon: 'plus',
    },
  },
};

export const NoResults: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filter criteria.',
    illustration: 'target',
  },
};

export const NoPackages: Story = {
  args: {
    title: 'No packages',
    description: "You haven't added any packages yet.",
    illustration: 'package',
    action: { label: 'Add Package', onClick: fn() },
  },
};

export const CustomIllustration: Story = {
  args: {
    title: 'Custom',
    description: 'Using a custom illustration (building2).',
    illustration: 'building2',
  },
};

// --- Acciones ---
export const WithSecondaryAction: Story = {
  args: {
    title: 'Empty state',
    description: 'Description with two actions.',
    illustration: 'building',
    action: { label: 'Primary Action', onClick: fn() },
    secondaryAction: { label: 'Secondary Action', onClick: fn() },
  },
};

export const WithOutlineAction: Story = {
  args: {
    title: 'No results',
    description: 'The primary action can use the outline variant.',
    illustration: 'target',
    action: {
      label: 'Adjust filters',
      onClick: fn(),
      variant: 'outline',
    },
  },
};

// --- Tamaños ---
export const SizeSm: Story = {
  args: {
    title: 'Small empty state',
    description: 'Compact version for tight spaces.',
    size: 'sm',
  },
};

export const SizeMd: Story = {
  args: {
    title: 'Medium empty state (default)',
    description: 'Standard version for most contexts.',
    size: 'md',
  },
};

export const SizeLg: Story = {
  args: {
    title: 'Large empty state',
    description: 'Prominent version for important empty states.',
    size: 'lg',
  },
};

// --- Matrices ---
export const AllIllustrations: Story = {
  render: () => (
    <div className='grid grid-cols-2 gap-btc-4'>
      {(
        [
          'default',
          'folder',
          'inbox',
          'users',
          'package',
          'target',
          'building',
          'building2',
        ] as EmptyStateIllustration[]
      ).map((illustration) => (
        <EmptyState
          key={illustration}
          title={illustration}
          illustration={illustration}
        />
      ))}
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4'>
      {(['sm', 'md', 'lg'] as EmptyStateSize[]).map((size) => (
        <EmptyState
          key={size}
          size={size}
          title={`Size: ${size}`}
          description='Compact, standard and prominent versions.'
        />
      ))}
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
    <div className='grid grid-cols-2 gap-btc-4'>
      {(
        [
          'default',
          'folder',
          'inbox',
          'users',
          'package',
          'target',
        ] as EmptyStateIllustration[]
      ).map((illustration) => (
        <EmptyState
          key={illustration}
          title={illustration}
          illustration={illustration}
        />
      ))}
    </div>
  ),
};

// --- Playground ---
export const Playground: Story = {
  args: {
    title: 'No data available',
    description: 'There are no items to display at the moment.',
    illustration: 'default',
    size: 'md',
    centered: true,
  },
};
