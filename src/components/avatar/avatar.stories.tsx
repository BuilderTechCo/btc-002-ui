import type { Meta, StoryObj } from '@storybook/react';
import Avatar from './avatar';
import type { AvatarProps, AvatarSize, AvatarRadius } from './avatar.types';

const meta: Meta<AvatarProps> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Nombre para generar las iniciales y el alt por defecto',
      table: { category: 'Contenido' },
    },
    src: {
      control: 'text',
      description: 'URL de la imagen',
      table: { category: 'Contenido' },
    },
    alt: {
      control: 'text',
      description: 'Texto alternativo de la imagen (por defecto usa name)',
      table: { category: 'Contenido' },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as AvatarSize[],
      description: 'Tamaño del avatar',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    radius: {
      control: 'select',
      options: ['full', 'md'] as AvatarRadius[],
      description: 'Radio de esquina: "full" persona, "md" organización',
      table: { category: 'Apariencia', defaultValue: { summary: 'full' } },
    },
  },
};

export default meta;
type Story = StoryObj<AvatarProps>;

export const Default: Story = {
  args: {
    name: 'Ana Pérez',
  },
};

export const WithImage: Story = {
  args: {
    name: 'Carlos Gómez',
    src: 'https://i.pravatar.cc/150?u=btc-carlos',
  },
};

export const ImageFallback: Story = {
  name: 'Image fallback a iniciales',
  args: {
    name: 'Lucía Fernández',
    src: 'https://example.com/imagen-inexistente.jpg',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-center gap-btc-4'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as AvatarSize[]).map((size) => (
        <Avatar key={size} name={`Ana ${size}`} size={size} />
      ))}
    </div>
  ),
};

export const AllRadii: Story = {
  render: () => (
    <div className='flex items-center gap-btc-4'>
      {(['full', 'md'] as AvatarRadius[]).map((radius) => (
        <Avatar key={radius} name='Ana Pérez' radius={radius} />
      ))}
    </div>
  ),
};

export const Organization: Story = {
  args: {
    name: 'BuilderTech',
    radius: 'md',
  },
};

export const TeamExample: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-3 w-64'>
      {[
        { name: 'Ana Pérez', role: 'Arquitecta' },
        { name: 'Carlos Gómez', role: 'Jefe de obra' },
        { name: 'Lucía Fernández', role: 'Prospección' },
      ].map(({ name, role }) => (
        <div key={name} className='flex items-center gap-btc-3'>
          <Avatar name={name} size='md' />
          <div className='flex flex-col'>
            <span className='text-btc-control font-medium text-btc-text-primary'>
              {name}
            </span>
            <span className='text-btc-caption text-btc-text-secondary'>
              {role}
            </span>
          </div>
        </div>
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
  render: () => (
    <div className='flex items-center gap-btc-4'>
      <Avatar name='Ana Pérez' />
      <Avatar name='BuilderTech' radius='md' />
      <Avatar
        name='Carlos Gómez'
        src='https://i.pravatar.cc/150?u=btc-carlos-dark'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    name: 'Ana Pérez',
    size: 'md',
    radius: 'full',
  },
};
