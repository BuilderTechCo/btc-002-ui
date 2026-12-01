import type { Meta, StoryObj } from '@storybook/react';
import Breadcrumbs from './breadcrumbs';
import type { BreadcrumbsProps, BreadcrumbItem } from './breadcrumbs.types';

const meta: Meta<BreadcrumbsProps> = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: 'Elementos de la miga de pan, del nivel raíz al actual',
      table: { category: 'Contenido' },
    },
    'aria-label': {
      control: 'text',
      description: 'Etiqueta accesible del nav',
      table: {
        category: 'Contenido',
        defaultValue: { summary: 'Miga de pan' },
      },
    },
    maxItems: {
      control: 'number',
      description: 'Máximo de elementos visibles; los intermedios se colapsan',
      table: { category: 'Contenido' },
    },
    separator: {
      description: 'Separador personalizado (por defecto, chevron-right)',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<BreadcrumbsProps>;

const projectItems: BreadcrumbItem[] = [
  { label: 'Inicio', href: '#/' },
  { label: 'Proyectos', href: '#/proyectos' },
  { label: 'Torre Norte', href: '#/proyectos/torre-norte' },
  { label: 'Presupuesto' },
];

export const Default: Story = {
  args: {
    items: projectItems,
  },
};

export const SingleItem: Story = {
  args: {
    items: [{ label: 'Inicio' }],
  },
};

export const Collapsed: Story = {
  args: {
    maxItems: 3,
    items: [
      { label: 'Inicio', href: '#/' },
      { label: 'Proyectos', href: '#/proyectos' },
      { label: 'Torre Norte', href: '#/proyectos/torre-norte' },
      { label: 'Plantas', href: '#/proyectos/torre-norte/plantas' },
      { label: 'Planta 3', href: '#/proyectos/torre-norte/plantas/3' },
      { label: 'Estimaciones' },
    ],
  },
};

export const CustomSeparator: Story = {
  args: {
    items: projectItems,
    separator: <span aria-hidden='true'>/</span>,
  },
};

export const LongLabels: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '#/' },
      { label: 'Organizaciones', href: '#/organizaciones' },
      {
        label: 'Constructora del Valle S.A. de C.V.',
        href: '#/organizaciones/valle',
      },
      { label: 'Contratos y órdenes de cambio' },
    ],
  },
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => <Breadcrumbs items={projectItems} />,
};

export const Playground: Story = {
  args: {
    items: projectItems,
    'aria-label': 'Ruta configurable',
  },
};
