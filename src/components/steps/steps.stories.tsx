import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Steps from './steps';
import type { StepsProps, StepsOrientation, StepItem } from './steps.types';

const meta: Meta<StepsProps> = {
  title: 'Components/Steps',
  component: Steps,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    steps: {
      description: 'Definición de los pasos, en orden',
      table: { category: 'Contenido' },
    },
    current: {
      control: 'number',
      description: 'Índice del paso actual (0-based)',
      table: { category: 'Estado', defaultValue: { summary: '0' } },
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'] as StepsOrientation[],
      description: 'Orientación del indicador',
      table: {
        category: 'Apariencia',
        defaultValue: { summary: 'horizontal' },
      },
    },
    clickable: {
      control: 'boolean',
      description: 'Pasos completados navegables',
      table: { category: 'Estado', defaultValue: { summary: 'false' } },
    },
    onStepClick: {
      action: 'step-clicked',
      description: 'Callback al pulsar un paso completado',
      table: { category: 'Eventos' },
    },
    'aria-label': {
      control: 'text',
      description: 'Etiqueta accesible del nav',
      table: { category: 'Contenido', defaultValue: { summary: 'Pasos' } },
    },
  },
};

export default meta;
type Story = StoryObj<StepsProps>;

const checkoutSteps: StepItem[] = [
  { label: 'Carrito', description: 'Revisar productos' },
  { label: 'Envío', description: 'Dirección y método' },
  { label: 'Pago', description: 'Método de pago' },
  { label: 'Confirmación', description: 'Revisar y confirmar' },
];

export const Default: Story = {
  args: {
    steps: checkoutSteps,
    current: 1,
  },
};

export const FirstStep: Story = {
  args: {
    steps: checkoutSteps,
    current: 0,
  },
};

export const Clickable: Story = {
  render: () => {
    function ClickableSteps() {
      const [current, setCurrent] = useState(2);
      return (
        <div className='w-96'>
          <Steps
            steps={checkoutSteps}
            current={current}
            clickable
            onStepClick={setCurrent}
          />
          <p className='mt-btc-4 text-btc-caption text-btc-text-secondary'>
            Paso actual: {current + 1} de {checkoutSteps.length}. Vuelve a un
            paso completado para editarlo.
          </p>
        </div>
      );
    }
    return <ClickableSteps />;
  },
};

export const Horizontal: Story = {
  args: {
    steps: checkoutSteps,
    current: 2,
    orientation: 'horizontal',
  },
};

export const Vertical: Story = {
  args: {
    steps: checkoutSteps,
    current: 1,
    orientation: 'vertical',
  },
};

export const Completed: Story = {
  args: {
    steps: checkoutSteps,
    current: 3,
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
  render: () => <Steps steps={checkoutSteps} current={1} />,
};

export const Playground: Story = {
  args: {
    steps: checkoutSteps,
    current: 1,
    orientation: 'horizontal',
    clickable: false,
  },
};
