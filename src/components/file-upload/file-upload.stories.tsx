import type { Meta, StoryObj } from '@storybook/react';
import FileUpload from './file-upload';
import type { FileUploadProps } from './file-upload.types';

const meta: Meta<FileUploadProps> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label del campo',
      table: { category: 'Contenido' },
    },
    helpText: {
      control: 'text',
      description: 'Texto de ayuda (oculto cuando hay invalid)',
      table: { category: 'Contenido' },
    },
    invalidMessage: {
      control: 'text',
      description: 'Mensaje de invalid (role=alert)',
      table: { category: 'Estado' },
    },
    invalid: {
      control: 'boolean',
      description: 'Estado de invalid',
      table: { category: 'Estado' },
    },
    accept: {
      control: 'text',
      description: 'Tipos aceptados (atributo accept del input file)',
      table: { category: 'Contenido' },
    },
    multiple: {
      control: 'boolean',
      description: 'Permitir seleccionar varios archivos',
      table: { category: 'Contenido' },
    },
    maxFiles: {
      control: 'number',
      description: 'Número máximo de archivos (validación de cliente)',
      table: { category: 'Contenido' },
    },
    maxSizeBytes: {
      control: 'number',
      description: 'Tamaño máximo por archivo en bytes (validación de cliente)',
      table: { category: 'Contenido' },
    },
    browseLabel: {
      control: 'text',
      description: 'Texto del botón examinar',
      table: { category: 'Contenido', defaultValue: { summary: 'Examinar' } },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'Estado' },
    },
    onFilesChange: {
      action: 'filesChange',
      description: 'Callback con la lista de archivos (nunca el evento)',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<FileUploadProps>;

export const Default: Story = {
  args: {
    label: 'Documentos',
    helpText: 'Arrastra archivos o usa el botón Examinar',
  },
};

export const SingleFile: Story = {
  args: {
    label: 'Avatar',
    accept: 'image/png,image/jpeg',
    helpText: 'PNG o JPG',
  },
};

export const WithLimits: Story = {
  args: {
    label: 'Documentos',
    accept: '.pdf,.doc,.docx',
    multiple: true,
    maxFiles: 3,
    maxSizeBytes: 5 * 1024 * 1024,
    helpText: 'Máximo 3 archivos, 5 MB cada uno',
  },
};

export const WithError: Story = {
  args: {
    label: 'Documentos',
    invalid: true,
    invalidMessage: 'No se pudieron procesar los archivos',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Deshabilitado',
    disabled: true,
  },
};

export const CustomBrowseLabel: Story = {
  args: {
    label: 'Imágenes',
    browseLabel: 'Elegir imágenes',
    accept: 'image/*',
    multiple: true,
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
  render: () => (
    <div className='w-96'>
      <FileUpload
        label='Documentos'
        helpText='Arrastra archivos o usa el botón Examinar'
      />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    label: 'Documentos',
    helpText: 'Arrastra archivos o usa el botón Examinar',
  },
};
