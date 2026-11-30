import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Tooltip from './tooltip';
import type { TooltipProps, TooltipPlacement } from './tooltip.types';
import { Button } from '../button';

const placements = ['top', 'bottom', 'start', 'end'] as const;

const meta: Meta<TooltipProps> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: 'select',
      options: [...placements],
      description: 'Posición del trigger donde se posiciona el tooltip',
      table: { category: 'Apariencia', defaultValue: { summary: 'top' } },
    },
    content: {
      control: 'text',
      description: 'Contenido del tooltip',
      table: { category: 'Contenido' },
    },
    delayMs: {
      control: { type: 'number', min: 0, max: 1000, step: 50 },
      description: 'Delay de apertura en ms al hover o foco',
      table: { category: 'Estado', defaultValue: { summary: '200' } },
    },
    open: {
      control: 'boolean',
      description: 'Apertura controlada (prioridad sobre el estado interno)',
      table: { category: 'Estado' },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Apertura inicial no controlada',
      table: { category: 'Estado' },
    },
    onOpenChange: {
      action: 'openChange',
      description: 'Callback al cambiar la apertura',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<TooltipProps>;

export const Default: Story = {
  render: () => (
    <Tooltip content='Acción principal de la tabla'>
      <Button tone='brand' emphasis='outline'>
        Guardar cambios
      </Button>
    </Tooltip>
  ),
};

export const PlacementTop: Story = {
  render: () => (
    <Tooltip content='Tooltip arriba' placement='top' defaultOpen>
      <Button tone='brand' emphasis='outline'>
        Hover o foco
      </Button>
    </Tooltip>
  ),
};

export const PlacementBottom: Story = {
  render: () => (
    <Tooltip content='Tooltip abajo' placement='bottom' defaultOpen>
      <Button tone='brand' emphasis='outline'>
        Hover o foco
      </Button>
    </Tooltip>
  ),
};

export const PlacementStart: Story = {
  render: () => (
    <Tooltip
      content='Tooltip al inicio (left en LTR)'
      placement='start'
      defaultOpen
    >
      <Button tone='brand' emphasis='outline'>
        Hover o foco
      </Button>
    </Tooltip>
  ),
};

export const PlacementEnd: Story = {
  render: () => (
    <Tooltip
      content='Tooltip al final (right en LTR)'
      placement='end'
      defaultOpen
    >
      <Button tone='brand' emphasis='outline'>
        Hover o foco
      </Button>
    </Tooltip>
  ),
};

export const AllPlacements: Story = {
  render: () => (
    <div className='grid grid-cols-2 place-items-center gap-btc-8 p-btc-8'>
      {([...placements] as TooltipPlacement[]).map((placement) => (
        <Tooltip
          key={placement}
          content={`Tooltip placement=${placement}`}
          placement={placement}
          defaultOpen
        >
          <Button tone='brand' emphasis='outline'>
            {placement}
          </Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const WithDelay: Story = {
  render: () => (
    <Tooltip content='Aparece tras 500 ms' delayMs={500}>
      <Button tone='brand' emphasis='quiet'>
        Mantén el cursor
      </Button>
    </Tooltip>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div className='flex items-center gap-btc-4'>
        <Button
          tone='brand'
          emphasis={open ? 'strong' : 'outline'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Cerrar tooltip' : 'Abrir tooltip'}
        </Button>
        <Tooltip
          content={`Tooltip controlado (${open ? 'abierto' : 'cerrado'})`}
          open={open}
          onOpenChange={setOpen}
          placement='bottom'
        >
          <Button tone='brand' emphasis='quiet'>
            Trigger del tooltip
          </Button>
        </Tooltip>
      </div>
    );
  },
};

export const RichContent: Story = {
  render: () => (
    <Tooltip
      placement='bottom'
      content={
        <span>
          <strong>Importante:</strong> el contenido acepta ReactNode
        </span>
      }
    >
      <Button tone='brand' emphasis='outline'>
        Contenido enriquecido
      </Button>
    </Tooltip>
  ),
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-8 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className='grid grid-cols-2 place-items-center gap-btc-8 p-btc-8'>
      {([...placements] as TooltipPlacement[]).map((placement) => (
        <Tooltip
          key={placement}
          content={`Tooltip ${placement} (dark)`}
          placement={placement}
          defaultOpen
        >
          <Button tone='brand' emphasis='outline'>
            {placement}
          </Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  render: (args) => (
    <div className='p-btc-12'>
      <Tooltip {...args}>
        <Button tone='brand' emphasis='outline'>
          Trigger
        </Button>
      </Tooltip>
    </div>
  ),
  args: {
    content: 'Tooltip del playground',
    placement: 'top',
    delayMs: 200,
    defaultOpen: true,
  },
};
