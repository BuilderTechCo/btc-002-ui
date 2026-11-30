import type { HTMLAttributes } from 'react';

/** Padding interno del Card y sangrado de Header/Footer */
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/** @deprecated Usa `raised` + `bordered`. */
export type CardVariant =
  'default' | 'outlined' | 'elevated' | 'elevated-bordered';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** @deprecated Usa `raised` + `bordered`. */
  variant?: CardVariant;

  /** Eleva la tarjeta con sombra (default: false) */
  raised?: boolean;

  /** Añade borde a la tarjeta (default: false) */
  bordered?: boolean;

  /** Padding interno (default: "md") */
  padding?: CardPadding;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Muestra botón de cierre */
  onClose?: () => void;

  /** Texto accesible del botón de cierre (default: "Cerrar") */
  closeAriaLabel?: string;

  /** Icono a la izquierda del título */
  leftIcon?: React.ReactNode;
}
export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;
export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
export type CardContentProps = HTMLAttributes<HTMLDivElement>;
export type CardFooterProps = HTMLAttributes<HTMLDivElement>;
export type CardActionsProps = HTMLAttributes<HTMLDivElement>;
