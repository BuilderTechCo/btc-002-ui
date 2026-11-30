import type { Meta, StoryObj } from '@storybook/react';
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardActions,
} from './card';
import type { CardProps, CardPadding } from './card.types';
import { Button } from '../button';
import { Icon } from '../../lib/icon';
import { useState } from 'react';

const paddings: CardPadding[] = ['none', 'sm', 'md', 'lg'];

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    raised: {
      control: 'boolean',
      description: 'Eleva la tarjeta con sombra',
      table: { category: 'Apariencia', defaultValue: { summary: 'false' } },
    },
    bordered: {
      control: 'boolean',
      description: 'Añade borde a la tarjeta',
      table: { category: 'Apariencia', defaultValue: { summary: 'false' } },
    },
    padding: {
      control: 'select',
      options: paddings,
      description: 'Padding interno',
      table: { category: 'Apariencia', defaultValue: { summary: 'md' } },
    },
    children: {
      control: 'text',
      description: 'Contenido de la tarjeta',
      table: { category: 'Contenido' },
    },
  },
};

export default meta;
type Story = StoryObj<CardProps>;

export const Default: Story = {
  args: {
    children: 'Card content',
  },
};

export const Bordered: Story = {
  args: {
    bordered: true,
    children: 'Tarjeta con borde',
  },
};

export const Raised: Story = {
  args: {
    raised: true,
    children: 'Tarjeta elevada',
  },
};

export const RaisedBordered: Story = {
  args: {
    raised: true,
    bordered: true,
    children: 'Tarjeta elevada con borde',
  },
};

export const WithHeader: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Tarjeta</CardTitle>
        <CardDescription>
          Descripción con contexto adicional para la tarjeta.
        </CardDescription>
      </CardHeader>
      <CardContent>Contenido de la tarjeta</CardContent>
    </Card>
  ),
};

export const WithHeaderClosable: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    if (!open)
      return <div className='text-btc-text-muted text-sm'>Card closed</div>;
    return (
      <Card>
        <CardHeader
          onClose={() => setOpen(false)}
          closeAriaLabel='Cerrar tarjeta'
        >
          <CardTitle>Tarjeta cerrable</CardTitle>
          <CardDescription>
            Pulsa la × para cerrar esta tarjeta.
          </CardDescription>
        </CardHeader>
        <CardContent>Contenido de la tarjeta</CardContent>
      </Card>
    );
  },
};

export const WithIcon: Story = {
  args: {
    raised: true,
    bordered: true,
    padding: 'lg',
  },

  render: () => (
    <Card>
      <CardHeader
        leftIcon={
          <Icon name='user' category='nav' size='md' aria-hidden='true' />
        }
      >
        <CardTitle>Perfil de usuario</CardTitle>
        <CardDescription>
          Gestiona la configuración de tu cuenta
        </CardDescription>
      </CardHeader>
      <CardContent>Contenido del perfil</CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card>
      <CardContent>Contenido de la tarjeta</CardContent>
      <CardFooter>
        <CardActions>
          <Button size='sm' emphasis='quiet'>
            Cancelar
          </Button>
          <Button size='sm'>Confirmar</Button>
        </CardActions>
      </CardFooter>
    </Card>
  ),
};

export const NoPadding: Story = {
  args: {
    padding: 'none',
    children: 'Tarjeta sin padding',
  },
};

export const AllSurfaces: Story = {
  render: () => (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-btc-4 max-w-2xl'>
      {(
        [
          { label: 'Base', raised: false, bordered: false },
          { label: 'Bordered', raised: false, bordered: true },
          { label: 'Raised', raised: true, bordered: false },
          { label: 'Raised bordered', raised: true, bordered: true },
        ] as const
      ).map(({ label, raised, bordered }) => (
        <Card key={label} raised={raised} bordered={bordered}>
          <CardHeader>
            <CardTitle>{label}</CardTitle>
          </CardHeader>
          <CardContent>
            raised={String(raised)} · bordered={String(bordered)}
          </CardContent>
        </Card>
      ))}
    </div>
  ),
};

export const AllPaddings: Story = {
  render: () => (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-btc-4 max-w-2xl'>
      {paddings.map((padding) => (
        <Card key={padding} padding={padding} bordered>
          <CardHeader>
            <CardTitle>Padding {padding}</CardTitle>
          </CardHeader>
          <CardContent>Contenido con padding {padding}.</CardContent>
        </Card>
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
    <div className='grid grid-cols-1 md:grid-cols-2 gap-btc-4 max-w-2xl'>
      {(
        [
          { label: 'Base', raised: false, bordered: false },
          { label: 'Raised', raised: true, bordered: true },
        ] as const
      ).map(({ label, raised, bordered }) => (
        <Card key={label} raised={raised} bordered={bordered}>
          <CardHeader>
            <CardTitle>{label}</CardTitle>
          </CardHeader>
          <CardContent>Tarjeta en modo oscuro.</CardContent>
        </Card>
      ))}
    </div>
  ),
};

export const ComplexCard: Story = {
  render: () => (
    <Card raised className='w-[350px]'>
      <CardHeader>
        <CardTitle>Tarjeta compleja</CardTitle>
        <CardDescription>
          Esta tarjeta demuestra todos los sub-componentes juntos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className='text-btc-text-primary'>
          Contenido con múltiples párrafos y elementos.
        </p>
        <div className='mt-btc-4 p-btc-3 bg-btc-raised rounded-btc-md'>
          <strong>Sección destacada</strong> con contexto adicional.
        </div>
      </CardContent>
      <CardFooter className='border-t border-btc-border-default'>
        <CardActions className='justify-end gap-btc-2'>
          <Button emphasis='quiet' size='sm'>
            Cancelar
          </Button>
          <Button size='sm'>Confirmar</Button>
        </CardActions>
      </CardFooter>
    </Card>
  ),
};

export const Playground: Story = {
  args: {
    children: 'Tarjeta de playground',
    raised: false,
    bordered: true,
    padding: 'md',
  },
};
