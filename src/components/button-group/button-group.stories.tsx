import type { Meta, StoryObj } from '@storybook/react';
import ButtonGroup from './button-group';
import type {
  ButtonGroupProps,
  ButtonGroupOrientation,
} from './button-group.types';
import { Button } from '../button';

const meta: Meta<ButtonGroupProps> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'] as ButtonGroupOrientation[],
      description: 'Orientación del grupo',
      table: {
        category: 'Apariencia',
        defaultValue: { summary: 'horizontal' },
      },
    },
    children: {
      control: 'text',
      description: 'Botones del grupo (elementos Button)',
      table: { category: 'Contenido' },
    },
    'aria-label': {
      control: 'text',
      description: 'Nombre accesible del grupo',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<ButtonGroupProps>;

export const Default: Story = {
  render: () => (
    <ButtonGroup aria-label='Acciones del proyecto'>
      <Button tone='brand' emphasis='quiet'>
        Guardar
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Duplicar
      </Button>
      <Button tone='brand' emphasis='strong'>
        Publicar
      </Button>
    </ButtonGroup>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ButtonGroup orientation='horizontal' aria-label='Acciones en fila'>
      <Button tone='brand' emphasis='quiet'>
        Día
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Semana
      </Button>
      <Button tone='brand' emphasis='strong'>
        Mes
      </Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation='vertical' aria-label='Acciones en columna'>
      <Button tone='brand' emphasis='quiet'>
        Guardar
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Duplicar
      </Button>
      <Button tone='brand' emphasis='strong'>
        Publicar
      </Button>
    </ButtonGroup>
  ),
};

export const ManyButtons: Story = {
  render: () => (
    <ButtonGroup aria-label='Vista por periodo'>
      <Button tone='brand' emphasis='quiet'>
        Día
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Semana
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Mes
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Trimestre
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Año
      </Button>
    </ButtonGroup>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <ButtonGroup aria-label='Acciones de documento'>
      <Button
        tone='brand'
        emphasis='quiet'
        iconStart='edit'
        iconStartCategory='action'
      >
        Editar
      </Button>
      <Button
        tone='brand'
        emphasis='quiet'
        iconStart='copy'
        iconStartCategory='action'
      >
        Copiar
      </Button>
      <Button
        tone='brand'
        emphasis='strong'
        iconStart='download'
        iconStartCategory='action'
      >
        Descargar
      </Button>
    </ButtonGroup>
  ),
};

export const SingleButton: Story = {
  render: () => (
    <ButtonGroup aria-label='Acción única'>
      <Button tone='brand' emphasis='strong'>
        Publicar
      </Button>
    </ButtonGroup>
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
    <ButtonGroup aria-label='Acciones en modo oscuro'>
      <Button tone='brand' emphasis='quiet'>
        Guardar
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Duplicar
      </Button>
      <Button tone='brand' emphasis='strong'>
        Publicar
      </Button>
    </ButtonGroup>
  ),
};

export const Playground: Story = {
  args: { orientation: 'horizontal', 'aria-label': 'Grupo configurable' },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button tone='brand' emphasis='quiet'>
        Uno
      </Button>
      <Button tone='brand' emphasis='quiet'>
        Dos
      </Button>
      <Button tone='brand' emphasis='strong'>
        Tres
      </Button>
    </ButtonGroup>
  ),
};
