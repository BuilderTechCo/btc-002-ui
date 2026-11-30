import type { Size3 } from '@/lib/types';

// @buildertechco/ui - BackButton Types
// Contrato TypeScript del botón "Volver" (glosario v1.0.0):
// `emphasis` (variant ghost|outline → quiet|outline) y `onNavigate` (onClick → onNavigate).

import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

/** Peso visual (glosario: `variant ghost|outline` → `quiet|outline`) */
export type BackButtonEmphasis = 'quiet' | 'outline';

/** Tamaño (escala heredada sm–md–lg, conservada para no alterar el render) */
export type BackButtonSize = Size3;

/** Elemento renderizado: `<button>` o `<a>` cuando hay `href` */
export type BackButtonRef = HTMLButtonElement | HTMLAnchorElement;

export interface BackButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'onCopy' | 'onCopyCapture'
> {
  /** Texto visible del botón (default: "Volver") */
  children?: ReactNode;

  /** Icono del botón (nombre del icono, no ReactNode) — default "chevronLeft" */
  icon?: string;

  /** Peso visual (glosario; default: "quiet" — antiguo variant="ghost") */
  emphasis?: BackButtonEmphasis;

  /** Tamaño (default: "md") */
  size?: BackButtonSize;

  /** Usa `history.back()` al navegar (default: true) */
  useHistoryBack?: boolean;

  /** Destino de respaldo cuando no hay historial */
  fallbackHref?: string;

  /** Si se proporciona, renderiza un `<a>` con href real */
  href?: string;

  /** Callback de navegación (glosario: `onClick` → `onNavigate`) */
  onNavigate?: (event: MouseEvent<BackButtonRef>) => void;

  /** @deprecated Usa `onNavigate`. */
  onClick?: (event: MouseEvent<BackButtonRef>) => void;
}
