import { describe, expect, vi, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import List from './list';
import type { ListSpacing, ListMarker } from './list.types';

describe('list', () => {
  test('renderiza una ul por defecto', () => {
    render(
      <List>
        <li>Primero</li>
        <li>Segundo</li>
      </List>,
    );
    const list = screen.getByRole('list');
    expect(list.tagName).toBe('UL');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  test('ordered renderiza un elemento ol', () => {
    render(
      <List ordered>
        <li>Paso uno</li>
      </List>,
    );
    expect(screen.getByRole('list').tagName).toBe('OL');
  });

  test('el marcador por defecto es disc para ul y decimal para ol', () => {
    const { unmount } = render(
      <List>
        <li>Viñeta</li>
      </List>,
    );
    expect(screen.getByRole('list')).toHaveClass('list-disc', 'pl-btc-6');
    unmount();

    render(
      <List ordered>
        <li>Número</li>
      </List>,
    );
    expect(screen.getByRole('list')).toHaveClass('list-decimal', 'pl-btc-6');
  });

  describe.each(['disc', 'decimal', 'none'] as ListMarker[])(
    'marker=%s',
    (marker) => {
      test('aplica las clases del marcador', () => {
        render(
          <List marker={marker}>
            <li>Ítem</li>
          </List>,
        );
        const list = screen.getByRole('list');
        if (marker === 'none') expect(list).toHaveClass('list-none');
        else expect(list).toHaveClass(`list-${marker}`, 'pl-btc-6');
      });
    },
  );

  test('marker none aplica list-none sin padding', () => {
    render(
      <List marker='none'>
        <li>Sin marcador</li>
      </List>,
    );
    const list = screen.getByRole('list');
    expect(list).toHaveClass('list-none');
    expect(list).not.toHaveClass('pl-btc-6');
  });

  test('el marcador explícito sobrescribe el default de ordered', () => {
    render(
      <List ordered marker='disc'>
        <li>Viñeta en ol</li>
      </List>,
    );
    expect(screen.getByRole('list')).toHaveClass('list-disc');
    expect(screen.getByRole('list')).not.toHaveClass('list-decimal');
  });

  describe.each(['tight', 'normal'] as ListSpacing[])(
    'spacing=%s',
    (spacing) => {
      test('aplica space-y-btc-*', () => {
        render(
          <List spacing={spacing}>
            <li>Ítem</li>
          </List>,
        );
        expect(screen.getByRole('list')).toHaveClass(
          `space-y-btc-${spacing === 'tight' ? 1 : 2}`,
        );
      });
    },
  );

  test('spacing none no añade clase de espaciado', () => {
    render(
      <List spacing='none'>
        <li>Ítem</li>
      </List>,
    );
    const list = screen.getByRole('list');
    expect(list).not.toHaveClass('space-y-btc-1');
    expect(list).not.toHaveClass('space-y-btc-2');
  });

  test('aplica className personalizado', () => {
    render(
      <List className='custom-class'>
        <li>Con clase</li>
      </List>,
    );
    expect(screen.getByRole('list')).toHaveClass('custom-class');
  });

  test('forwardRef: expone la ref al elemento de lista', () => {
    const ref = vi.fn();
    render(
      <List ref={ref}>
        <li>Con ref</li>
      </List>,
    );
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLUListElement));
  });
});
