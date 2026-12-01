import { describe, expect, test, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Avatar from './avatar';
import type { AvatarSize } from './avatar.types';

describe('avatar', () => {
  test('renderiza las iniciales de las dos primeras palabras del nombre', () => {
    render(<Avatar name='Ana Pérez' />);
    expect(screen.getByText('AP')).toBeInTheDocument();
  });

  test('un nombre de una sola palabra renderiza solo su primera letra', () => {
    render(<Avatar name='Jorge' />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  test('renderiza img con alt del nombre cuando hay src', () => {
    render(<Avatar name='Ana Pérez' src='https://example.com/a.jpg' />);
    const img = screen.getByRole('img', { name: 'Ana Pérez' });
    expect(img).toHaveAttribute('src', 'https://example.com/a.jpg');
    expect(screen.queryByText('AP')).toBeNull();
  });

  test('alt personalizado sobrescribe el nombre', () => {
    render(
      <Avatar
        name='Ana Pérez'
        src='https://example.com/a.jpg'
        alt='Foto de perfil'
      />,
    );
    expect(
      screen.getByRole('img', { name: 'Foto de perfil' }),
    ).toBeInTheDocument();
  });

  test('el error de la imagen hace fallback a las iniciales', () => {
    render(<Avatar name='Ana Pérez' src='https://example.com/broken.jpg' />);
    fireEvent.error(screen.getByRole('img', { name: 'Ana Pérez' }));
    expect(screen.getByText('AP')).toBeInTheDocument();
    expect(screen.queryByRole('img')).toBeNull();
  });

  describe.each([
    ['xs', 'w-6', 'h-6'],
    ['sm', 'w-8', 'h-8'],
    ['md', 'w-10', 'h-10'],
    ['lg', 'w-12', 'h-12'],
    ['xl', 'w-16', 'h-16'],
  ] as [AvatarSize, string, string][])('size=%s', (size, width, height) => {
    test('aplica las clases del tamaño', () => {
      const { unmount } = render(<Avatar name='Ana Pérez' size={size} />);
      expect(screen.getByText('AP')).toHaveClass(width, height);
      unmount();
    });
  });

  test('radius full aplica rounded-btc-full (persona, por defecto)', () => {
    render(<Avatar name='Ana Pérez' />);
    expect(screen.getByText('AP')).toHaveClass('rounded-btc-full');
  });

  test('radius md aplica rounded-btc-md (organización)', () => {
    render(<Avatar name='Builder Tech' radius='md' />);
    const avatar = screen.getByText(/^bt$/i);
    expect(avatar).toHaveClass('rounded-btc-md');
    expect(avatar).not.toHaveClass('rounded-btc-full');
  });

  test('aplica className personalizado', () => {
    render(<Avatar name='Ana Pérez' className='custom-class' />);
    expect(screen.getByText('AP')).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento raíz', () => {
    const ref = vi.fn();
    render(<Avatar ref={ref} name='Ana Pérez' />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSpanElement));
  });
});
