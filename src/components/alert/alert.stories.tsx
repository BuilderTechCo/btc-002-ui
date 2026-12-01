import type { Meta, StoryObj } from '@storybook/react';
import Alert from './alert';
import type { AlertProps, AlertTone } from './alert.types';

const tones = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

const meta: Meta<AlertProps> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: [...tones],
      description:
        'Color semántico de la alerta (default→neutral, error→danger)',
      table: { category: 'Apariencia', defaultValue: { summary: 'neutral' } },
    },
    title: {
      control: 'text',
      description: 'Título de la alerta',
      table: { category: 'Contenido' },
    },
    children: {
      control: 'text',
      description: 'Cuerpo de la alerta',
      table: { category: 'Contenido' },
    },
    dismissLabel: {
      control: 'text',
      description: 'Texto accesible del botón de cierre',
      table: {
        category: 'Contenido',
        defaultValue: { summary: 'Cerrar alerta' },
      },
    },
    dismissible: {
      control: 'boolean',
      description: 'Muestra el botón de cierre',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    onDismiss: {
      action: 'dismiss',
      description: 'Callback al cerrar la alerta',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<AlertProps>;

export const Default: Story = {
  args: {
    title: 'Cambios guardados',
    children: 'Tu proyecto se guardó correctamente.',
  },
};

export const ToneNeutral: Story = {
  args: {
    tone: 'neutral',
    title: 'Nota del sistema',
    children: 'La sincronización automática está activada.',
  },
};

export const ToneInfo: Story = {
  args: {
    tone: 'info',
    title: 'Nueva versión disponible',
    children: 'Actualiza a la versión 2.0 para acceder a las nuevas funciones.',
  },
};

export const ToneSuccess: Story = {
  args: {
    tone: 'success',
    title: 'Operación completada',
    children: 'Los 3 documentos se firmaron sin errores.',
  },
};

export const ToneWarning: Story = {
  args: {
    tone: 'warning',
    title: 'Espacio de almacenamiento bajo',
    children: 'Te queda menos del 10 % de espacio en disco.',
  },
};

export const ToneDanger: Story = {
  args: {
    tone: 'danger',
    title: 'No se pudo enviar el formulario',
    children: 'Revisa los campos marcados e inténtalo de nuevo.',
  },
};

export const WithAction: Story = {
  args: {
    tone: 'warning',
    title: 'Se detectaron conflictos',
    children: 'Otro usuario modificó el mismo archivo.',
    action: {
      label: 'Ver diferencias',
      onClick: () => undefined,
    },
  },
};

export const Dismissible: Story = {
  args: {
    tone: 'info',
    dismissible: true,
    title: 'Aviso',
    children: 'Esta alerta se cierra con el botón de la derecha.',
  },
};

export const DismissibleCustomLabel: Story = {
  args: {
    tone: 'warning',
    dismissible: true,
    dismissLabel: 'Descartar aviso',
    title: 'Aviso personalizado',
    children:
      'El botón de cierre expone el aria-label definido en dismissLabel.',
  },
};

export const AllTones: Story = {
  render: () => (
    <div className='flex w-96 flex-col gap-btc-4'>
      {([...tones] as AlertTone[]).map((tone) => (
        <Alert key={tone} tone={tone} title={`Alerta ${tone}`}>
          Cuerpo de la alerta con tone {tone}.
        </Alert>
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
    <div className='flex w-96 flex-col gap-btc-4'>
      {([...tones] as AlertTone[]).map((tone) => (
        <Alert key={tone} tone={tone} title={`Alerta ${tone}`}>
          Cuerpo de la alerta con tone {tone}.
        </Alert>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    tone: 'info',
    title: 'Alerta',
    children: 'Cuerpo de la alerta.',
    dismissible: false,
  },
};
