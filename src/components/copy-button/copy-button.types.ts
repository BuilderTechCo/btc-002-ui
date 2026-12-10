import type { ActionEmphasis } from '@/lib/types';

import type { Size3 } from '@/lib/types';

// @buildertechco/ui - CopyButton Types
// Contrato TypeScript del botón de copiar (glosario v1.0.0):
// `emphasis` (variant → emphasis), `icon` (leftIcon → icon) y `label` (aria-label → label).

import type { ButtonHTMLAttributes } from 'react';

/** Peso visual (glosario: `variant primary|outline|ghost` → `strong|outline|quiet`) */
export type CopyButtonEmphasis = ActionEmphasis;

/** Tamaño (escala heredada sm–md–lg, conservada para no alterar el render) */
export type CopyButtonSize = Size3;

export interface CopyButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'onCopy' | 'onError' | 'aria-label'
> {
  /** Texto a copiar al portapapeles */
  text: string;

  /** Texto accesible del botón (glosario: `label`, sin "Aria") — default "Copiar al portapapeles" */
  label?: string;

  /** Texto visible cuando la copia fue exitosa — default "¡Copiado!" */
  successText?: string;

  /** Icono por defecto (nombre del icono, no ReactNode) — default "copy" */
  icon?: string;

  /** Icono de éxito (nombre del icono) — default "check" */
  successIcon?: string;

  /** Duración del feedback de éxito en ms — default 2000 */
  feedbackDuration?: number;

  /** Texto visible cuando la copia falla — default "¡Error al copiar!" */
  errorText?: string;

  /** Icono de error (nombre del icono) — default "close" */
  errorIcon?: string;

  /** Duración del feedback de error en ms — default 3000 */
  errorDuration?: number;

  /** Peso visual (glosario; default "quiet" — antiguo variant="ghost") */
  emphasis?: CopyButtonEmphasis;

  /** Tamaño (default: "md") */
  size?: CopyButtonSize;

  /** Callback al intentar copiar: recibe el resultado (se conserva `onCopy`) */
  onCopy?: (success: boolean) => void;

  /** Callback cuando el portapapeles rechaza la copia (además del feedback visual) */
  onError?: (error: Error) => void;
}
