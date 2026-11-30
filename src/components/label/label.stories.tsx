import type { Meta, StoryObj } from '@storybook/react';
import Label from './label';
import type { LabelProps, LabelSize } from './label.types';

const sizes: LabelSize[] = ['sm', 'md', 'lg'];

const meta: Meta<LabelProps> = {
  title: 'Components/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Texto del label',
      table: { category: 'Contenido' },
    },
    hint: {
      control: 'text',
      description: 'Texto de apoyo (se oculta cuando invalid)',
      table: { category: 'Contenido' },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'Tamaño tipográfico',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    required: {
      control: 'boolean',
      description: 'Marca el campo como requerido',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de validación inválida',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    htmlFor: {
      control: 'text',
      description: 'Id del control asociado',
      table: { category: 'Estado' },
    },
  },
};

export default meta;
type Story = StoryObj<LabelProps>;

export const Default: Story = {
  args: {
    children: 'Correo electrónico',
  },
};

export const Required: Story = {
  args: {
    children: 'Correo electrónico',
    required: true,
  },
};

export const WithHint: Story = {
  args: {
    children: 'Contraseña',
    hint: 'Mínimo 8 caracteres',
  },
};

export const Invalid: Story = {
  args: {
    children: 'Correo electrónico',
    invalid: true,
    hint: 'Introduce un correo válido',
  },
};

export const SizeSm: Story = {
  args: { children: 'Pequeño', size: 'sm' },
};
export const SizeMd: Story = {
  args: { children: 'Mediano (default)', size: 'md' },
};
export const SizeLg: Story = {
  args: { children: 'Grande', size: 'lg' },
};

export const AllSizes: Story = {
  render: () => (
    <div className='space-y-btc-4'>
      {sizes.map((size) => (
        <Label key={size} size={size}>
          size={size}
        </Label>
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
    <div className='space-y-btc-4'>
      <Label htmlFor='dark-name' required>
        Nombre
      </Label>
      <Label htmlFor='dark-email' hint='Solo texto de apoyo'>
        Correo
      </Label>
      <Label htmlFor='dark-password' invalid>
        Contraseña
      </Label>
    </div>
  ),
};

export const WithHtmlFor: Story = {
  render: () => (
    <div className='w-64'>
      <Label htmlFor='email-input'>Correo electrónico</Label>
      <input
        id='email-input'
        type='email'
        className='w-full mt-btc-1 px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface'
        placeholder='tu@ejemplo.com'
      />
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <form className='w-72 space-y-btc-4' onSubmit={(e) => e.preventDefault()}>
      <div>
        <Label htmlFor='name' required>
          Nombre completo
        </Label>
        <input
          id='name'
          type='text'
          className='w-full mt-btc-1 px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface'
          placeholder='John Doe'
          required
        />
      </div>
      <div>
        <Label htmlFor='email' required>
          Correo electrónico
        </Label>
        <input
          id='email'
          type='email'
          className='w-full mt-btc-1 px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface'
          placeholder='john@example.com'
          required
        />
      </div>
      <div>
        <Label htmlFor='bio' hint='Cuéntanos sobre ti'>
          Bio
        </Label>
        <textarea
          id='bio'
          className='w-full mt-btc-1 px-btc-3 py-btc-2 border border-btc-border-default rounded-btc-md text-btc-control bg-btc-surface min-h-[80px]'
          placeholder='Tu bio...'
        />
      </div>
      <div>
        <Label htmlFor='password' invalid>
          Contraseña
        </Label>
        <input
          id='password'
          type='password'
          className='w-full mt-btc-1 px-btc-3 py-btc-2 border border-btc-error rounded-btc-md text-btc-control bg-btc-surface'
          placeholder='••••••••'
        />
      </div>
    </form>
  ),
};

export const Playground: Story = {
  args: {
    children: 'Etiqueta',
    size: 'md',
    required: false,
    invalid: false,
    hint: 'Texto de apoyo',
  },
};
