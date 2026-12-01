import type { Meta, StoryObj } from '@storybook/react';
import TextArea from './textarea';
import type { TextAreaProps, TextAreaSize } from './textarea.types';

const meta: Meta<TextAreaProps> = {
  title: 'Components/TextArea',
  component: TextArea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del textarea',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Texto de ayuda (oculto cuando el campo es inválido)',
      table: { category: 'Contenido' },
    },
    errorMessage: {
      control: 'text',
      description: 'Mensaje de error (role=alert)',
      table: { category: 'Estado' },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de validación inválida',
      table: { category: 'Estado' },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'] as TextAreaSize[],
      description: 'Tamaño (altura + padding + tipografía)',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'both'],
      description: 'Dirección de redimensionado',
      table: { category: 'Apariencia', defaultValue: { summary: 'vertical' } },
    },
    showCount: {
      control: 'boolean',
      description: 'Contador de caracteres (solo visual)',
      table: { category: 'Contenido' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onChange: {
      action: 'change',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<TextAreaProps>;

export const Default: Story = {
  args: {
    placeholder: 'Escribe aquí...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Comentario',
    placeholder: 'Cuéntanos más...',
    helpText: 'Máximo 500 caracteres',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Descripción',
    value: '',
    invalid: true,
    errorMessage: 'La descripción es obligatoria',
  },
};

export const SizeXs: Story = {
  args: { label: 'Extra small', size: 'xs', defaultValue: 'Texto' },
};
export const SizeSm: Story = {
  args: { label: 'Small', size: 'sm', defaultValue: 'Texto' },
};
export const SizeMd: Story = {
  args: { label: 'Medium (default)', size: 'md', defaultValue: 'Texto' },
};
export const SizeLg: Story = {
  args: { label: 'Large', size: 'lg', defaultValue: 'Texto' },
};
export const SizeXl: Story = {
  args: { label: 'Extra large', size: 'xl', defaultValue: 'Texto' },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    defaultValue: 'Texto de solo lectura',
    disabled: true,
  },
};

export const WithCount: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Preséntate en 200 caracteres',
    showCount: true,
    maxLength: 200,
  },
};

export const NoResize: Story = {
  args: {
    label: 'Sin redimensionado',
    placeholder: 'resize none',
    resize: 'none',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex flex-col gap-btc-4 w-80'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as TextAreaSize[]).map((size) => (
        <TextArea key={size} size={size} placeholder={`Size: ${size}`} />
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
    <div className='flex flex-col gap-btc-4 w-80'>
      <TextArea label='Comentario' placeholder='Escribe aquí...' />
      <TextArea
        label='Descripción'
        invalid
        errorMessage='La descripción es obligatoria'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Comentario',
    placeholder: 'Escribe aquí...',
    size: 'md',
    resize: 'vertical',
  },
};
