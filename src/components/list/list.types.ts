import type { HTMLAttributes } from 'react';

/** Espaciado vertical entre ítems */
export type ListSpacing = 'none' | 'tight' | 'normal';

/** Marcador de los ítems; por defecto disc (ul) o decimal (ol) */
export type ListMarker = 'disc' | 'decimal' | 'none';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** Renderiza <ol> con numeración en lugar de <ul> (default: false) */
  ordered?: boolean;

  /** Espaciado vertical entre ítems (default: "normal") */
  spacing?: ListSpacing;

  /** Marcador de los ítems; por defecto disc (ul) o decimal (ol) */
  marker?: ListMarker;
}
