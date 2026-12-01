import type { Meta, StoryObj } from '@storybook/react';
import Pagination from './pagination';
import type { PaginationProps, PaginationSize } from './pagination.types';

const meta: Meta<PaginationProps> = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    page: {
      control: 'number',
      description: 'Página actual (1-based)',
      table: { category: 'Estado' },
    },
    total: {
      control: 'number',
      description: 'Número total de páginas',
      table: { category: 'Contenido' },
    },
    onChange: {
      action: 'changed',
      description: 'Callback al cambiar de página; recibe la página',
      table: { category: 'Eventos' },
    },
    siblingCount: {
      control: 'number',
      description: 'Páginas vecinas visibles alrededor de la actual',
      table: { category: 'Contenido', defaultValue: { summary: '1' } },
    },
    showFirstLast: {
      control: 'boolean',
      description: 'Mostrar botones de primera y última página',
      table: { category: 'Contenido', defaultValue: { summary: 'true' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as PaginationSize[],
      description: 'Tamaño de los botones',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
  },
};

export default meta;
type Story = StoryObj<PaginationProps>;

export const Default: Story = {
  args: {
    page: 3,
    total: 10,
  },
};

export const FirstPage: Story = {
  args: {
    page: 1,
    total: 10,
  },
};

export const ManyPages: Story = {
  args: {
    page: 12,
    total: 30,
  },
};

export const SizeXs: Story = {
  args: {
    page: 2,
    total: 8,
    size: 'xs',
  },
};

export const SizeSm: Story = {
  args: {
    page: 2,
    total: 8,
    size: 'sm',
  },
};

export const SizeMd: Story = {
  args: {
    page: 3,
    total: 10,
    size: 'md',
  },
};

export const SizeLg: Story = {
  args: {
    page: 2,
    total: 6,
    size: 'lg',
  },
};

export const SizeXl: Story = {
  args: {
    page: 2,
    total: 6,
    size: 'xl',
  },
};

export const NoFirstLast: Story = {
  args: {
    page: 4,
    total: 8,
    showFirstLast: false,
  },
};

export const WideSiblings: Story = {
  args: {
    page: 8,
    total: 20,
    siblingCount: 2,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col items-start gap-btc-4'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as PaginationSize[]).map((size) => (
        <Pagination key={size} page={4} total={12} size={size} />
      ))}
    </div>
  ),
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => <Pagination page={3} total={10} />,
};

export const Playground: Story = {
  args: {
    page: 3,
    total: 10,
    siblingCount: 1,
    showFirstLast: true,
    size: 'md',
  },
};
