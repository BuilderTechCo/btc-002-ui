import type {
  ComponentPropsWithRef,
  ElementType,
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react';

/** Props polimórficas del Slot: renderiza el elemento indicado en `as` */
export type SlotProps<T extends ElementType = 'div'> = {
  /** Componente o elemento a renderizar (default: "div") */
  as?: T;

  /** Clases adicionales aplicadas al elemento generado */
  className?: string;

  /** Contenido del elemento generado */
  children?: React.ReactNode;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'children' | 'ref'>;

// Internal type for the default div element
export type DefaultSlotProps = SlotProps<'div'>;

/** Slot con soporte polimórfico para la prop `as` */
export type SlotComponent = ForwardRefExoticComponent<
  PropsWithoutRef<DefaultSlotProps> & RefAttributes<HTMLDivElement>
> &
  (<T extends ElementType>(
    props: SlotProps<T> & { as: T },
    ref: React.Ref<ComponentPropsWithRef<T>['ref']>,
  ) => React.ReactElement | null);
