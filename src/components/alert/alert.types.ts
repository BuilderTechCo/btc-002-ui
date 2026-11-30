import type { HTMLAttributes, ReactNode } from 'react';

/** Color semántico de la alerta (glosario v1.0.0: `tone`; `default`→`neutral`, `error`→`danger`) */
export type AlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** Acción principal de la alerta */
export interface AlertActionProps {
  /** Texto visible de la acción */
  label: string;

  /** Callback al activar la acción */
  onClick: () => void;
}

export interface AlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  /** Color semántico de la alerta */
  tone?: AlertTone; // default: "neutral"

  /** Título de la alerta */
  title?: ReactNode;

  /** Cuerpo de la alerta */
  children?: ReactNode;

  /** Muestra el botón de cierre */
  dismissible?: boolean; // default: false

  /** Callback al cerrar (el consumidor decide si desmonta la alerta) */
  onDismiss?: () => void;

  /** Texto accesible del botón de cierre (glosario: sufijo `*Label`, sin "Aria") */
  dismissLabel?: string; // default: "Cerrar alerta"

  /** Acción principal de la alerta */
  action?: AlertActionProps;
}
