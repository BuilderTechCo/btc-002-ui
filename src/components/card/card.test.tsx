import { describe, expect, vi, test } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Card from './card';
import {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardActions,
} from './card';
import type { CardProps } from './card.types';

describe('card', () => {
  test('renderiza con props por defecto (sin raised, sin bordered)', () => {
    render(
      <Card role='region' aria-label='Test Card'>
        Card content
      </Card>,
    );
    const card = screen.getByRole('region', { name: 'Test Card' });
    expect(card).toHaveClass('rounded-btc-lg');
    expect(card).toHaveClass('bg-btc-surface');
    expect(card).toHaveClass('border-btc-border-default');
    expect(card).not.toHaveClass('shadow-btc-2');
    expect(card).toHaveClass('p-btc-4');
  });

  describe.each([true, false] as const)('raised=%s', (raised) => {
    describe.each([true, false] as const)('bordered=%s', (bordered) => {
      test('aplica la superficie correcta', () => {
        const { unmount } = render(
          <Card
            raised={raised}
            bordered={bordered}
            role='region'
            aria-label={`Surface ${raised}-${bordered}`}
          >
            Contenido
          </Card>,
        );
        const card = screen.getByRole('region', {
          name: `Surface ${raised}-${bordered}`,
        });
        expect(card).toBeInTheDocument();
        if (raised) expect(card).toHaveClass('shadow-btc-2');
        else expect(card).not.toHaveClass('shadow-btc-2');
        if (bordered && !raised)
          expect(card).toHaveClass('border-btc-border-strong');
        unmount();
      });
    });
  });

  test('raised equivale al antiguo variant=elevated', () => {
    render(
      <Card raised role='region' aria-label='Elevated Card'>
        Elevated
      </Card>,
    );
    const card = screen.getByRole('region', { name: 'Elevated Card' });
    expect(card).toHaveClass('shadow-btc-2');
    expect(card).toHaveClass('border-none');
    expect(card).toHaveClass('bg-btc-surface');
  });

  test('raised + bordered equivale al antiguo variant=elevated-bordered', () => {
    render(
      <Card raised bordered role='region' aria-label='Elevated Bordered Card'>
        Elevated Bordered
      </Card>,
    );
    const card = screen.getByRole('region', {
      name: 'Elevated Bordered Card',
    });
    expect(card).toHaveClass('shadow-btc-2');
    expect(card).toHaveClass('border-btc-border-default');
    expect(card).toHaveClass('bg-btc-surface');
  });

  test('bordered equivale al antiguo variant=outlined', () => {
    render(
      <Card bordered role='region' aria-label='Outlined Card'>
        Outlined
      </Card>,
    );
    const card = screen.getByRole('region', { name: 'Outlined Card' });
    expect(card).toHaveClass('bg-transparent');
    expect(card).toHaveClass('border-btc-border-strong');
  });

  describe.each(['none', 'sm', 'md', 'lg'] as const)(
    'padding=%s',
    (padding) => {
      test('aplica el padding interno', () => {
        const { unmount } = render(
          <Card
            padding={padding}
            role='region'
            aria-label={`Padding ${padding}`}
          >
            Contenido
          </Card>,
        );
        const card = screen.getByRole('region', { name: `Padding ${padding}` });
        if (padding === 'none') {
          expect(card).not.toHaveClass('p-btc-3');
          expect(card).not.toHaveClass('p-btc-4');
          expect(card).not.toHaveClass('p-btc-6');
        } else {
          expect(card).toHaveClass(
            `p-btc-${padding === 'sm' ? '3' : padding === 'md' ? '4' : '6'}`,
          );
        }
        unmount();
      });
    },
  );

  test('aplica className personalizado', () => {
    render(
      <Card className='custom-class' role='region' aria-label='Custom Card'>
        Contenido
      </Card>,
    );
    expect(screen.getByRole('region', { name: 'Custom Card' })).toHaveClass(
      'custom-class',
    );
  });

  test('forwardRef: expone la ref al elemento div', () => {
    const ref = vi.fn();
    render(<Card ref={ref}>Contenido</Card>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  test('acepta props nativas del div', () => {
    const props: CardProps = { id: 'mi-card' };
    render(<Card {...props}>Contenido</Card>);
    expect(screen.getByText('Contenido')).toHaveAttribute('id', 'mi-card');
  });

  test('renderiza la estructura compound completa', () => {
    render(
      <Card bordered padding='md' role='region' aria-label='Compound Card'>
        <CardHeader>
          <CardTitle>Título</CardTitle>
          <CardDescription>Descripción de la tarjeta</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Contenido principal</p>
        </CardContent>
        <CardFooter>
          <CardActions>Acciones</CardActions>
        </CardFooter>
      </Card>,
    );

    expect(screen.getByText('Título')).toBeInTheDocument();
    expect(screen.getByText('Descripción de la tarjeta')).toBeInTheDocument();
    expect(screen.getByText('Contenido principal')).toBeInTheDocument();
    expect(screen.getByText('Acciones')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Compound Card' })).toHaveClass(
      'border-btc-border-strong',
    );
  });

  test('cardHeader separa con divisor sutil', () => {
    render(
      <Card role='region' aria-label='Header Card'>
        <CardHeader>
          <CardTitle>Título</CardTitle>
        </CardHeader>
      </Card>,
    );
    expect(screen.getByRole('region', { name: 'Header Card' })).toContainHTML(
      'border-btc-border-subtle',
    );
  });

  test('cardTitle usa la tipografía de título', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Título</CardTitle>
        </CardHeader>
      </Card>,
    );
    const title = screen.getByRole('heading', { level: 3 });
    expect(title).toHaveClass('font-semibold');
    expect(title).toHaveClass('text-btc-text-primary');
  });

  test('cardDescription usa la tipografía de descripción', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Título</CardTitle>
          <CardDescription>Texto descriptivo</CardDescription>
        </CardHeader>
      </Card>,
    );
    const description = screen.getByText('Texto descriptivo');
    expect(description).toHaveClass('text-btc-caption');
    expect(description).toHaveClass('text-btc-text-primary');
  });

  test('cardHeader con leftIcon lo renderiza', () => {
    render(
      <Card role='region' aria-label='Header with Icon Card'>
        <CardHeader
          leftIcon={
            <span role='img' aria-label='star'>
              ★
            </span>
          }
        >
          <CardTitle>Título con icono</CardTitle>
        </CardHeader>
      </Card>,
    );
    expect(screen.getByRole('img', { name: 'star' })).toBeInTheDocument();
  });

  test('cardHeader con onClose dispara el cierre', () => {
    const handleClose = vi.fn();
    render(
      <Card role='region' aria-label='Closable Header Card'>
        <CardHeader onClose={handleClose} closeAriaLabel='Cerrar tarjeta'>
          <CardTitle>Cerrable</CardTitle>
        </CardHeader>
      </Card>,
    );
    const closeButton = screen.getByRole('button', { name: 'Cerrar tarjeta' });
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  test('los sub-componentes están disponibles como estáticos de Card', () => {
    render(
      <Card>
        <Card.Header>
          <Card.Title>Título estático</Card.Title>
        </Card.Header>
        <Card.Content>Contenido estático</Card.Content>
      </Card>,
    );
    expect(screen.getByText('Título estático')).toBeInTheDocument();
    expect(screen.getByText('Contenido estático')).toBeInTheDocument();
  });
});
