// @buildertechco/ui - Slot Component
// Primitive de composición (Radix Slot pattern) para composición de componentes

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { DefaultSlotProps, SlotComponent } from './slot.types';
import { slotStyles } from './slot.styles';

// Slot por defecto como div - implementación simple
const SlotInternal = forwardRef<HTMLDivElement, DefaultSlotProps>(
  ({ as: Component = 'div', className = '', children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={clsx(slotStyles.base, className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

SlotInternal.displayName = 'Slot';

// Slot con soporte polimórfico para `as` prop
export const Slot = SlotInternal as SlotComponent;

export default Slot;
