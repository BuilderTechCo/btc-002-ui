// @buildertechco/ui - Accordion Component
// Acordeón accesible (ARIA) compound: Accordion + Accordion.Item + Accordion.Trigger + Accordion.Content
// Modo single (reemplaza) o multiple (añade/quita), con soporte controlado/no controlado
// Compuesto directo, sin Collapse aparte (glosario, decisiones de forma D1)

'use client';

import { createContext, forwardRef, useContext, useId, useState } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './accordion.types';
import { accordionStyles } from './accordion.styles';

interface AccordionContextValue {
  baseId: string;
  openValues: string[];
  toggle: (value: string) => void;
}

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(
  null,
);

function useAccordion(): AccordionContextValue {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion components must be used within Accordion');
  }
  return context;
}

function useAccordionItem(): AccordionItemContextValue {
  const context = useContext(AccordionItemContext);
  if (!context) {
    throw new Error(
      'Accordion.Trigger and Accordion.Content must be used within Accordion.Item',
    );
  }
  return context;
}

const AccordionRoot = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      type = 'single',
      collapsible = true,
      value,
      defaultValue,
      onValueChange,
      className = '',
      ...props
    },
    ref,
  ) => {
    const baseId = useId();
    const [internalValue, setInternalValue] = useState<string[]>(
      defaultValue ?? [],
    );

    const isControlled = value !== undefined;
    const openValues = isControlled ? value : internalValue;

    function toggle(itemValue: string) {
      const isOpen = openValues.includes(itemValue);
      let next: string[];

      if (type === 'multiple') {
        if (isOpen) {
          // Sin collapsible no se permite cerrar el último item abierto
          if (!collapsible && openValues.length <= 1) return;
          next = openValues.filter((v) => v !== itemValue);
        } else {
          next = [...openValues, itemValue];
        }
      } else {
        if (isOpen) {
          if (!collapsible) return;
          next = [];
        } else {
          next = [itemValue];
        }
      }

      if (!isControlled) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    }

    const contextValue: AccordionContextValue = {
      baseId,
      openValues,
      toggle,
    };

    return (
      <AccordionContext.Provider value={contextValue}>
        <div ref={ref} className={clsx(className)} {...props} />
      </AccordionContext.Provider>
    );
  },
);

AccordionRoot.displayName = 'Accordion';

/** @deprecated Usa `Accordion.Item`. */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, className = '', ...props }, ref) => {
    const { openValues } = useAccordion();
    const isOpen = openValues.includes(value);

    const itemContextValue: AccordionItemContextValue = { value, isOpen };

    return (
      <AccordionItemContext.Provider value={itemContextValue}>
        <div
          ref={ref}
          data-state={isOpen ? 'open' : 'closed'}
          className={clsx(accordionStyles.item, className)}
          {...props}
        />
      </AccordionItemContext.Provider>
    );
  },
);

AccordionItem.displayName = 'AccordionItem';

/** @deprecated Usa `Accordion.Trigger`. */
export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(({ className = '', onClick, children, ...props }, ref) => {
  const { baseId, toggle } = useAccordion();
  const { value, isOpen } = useAccordionItem();

  return (
    <button
      ref={ref}
      type='button'
      id={`${baseId}-trigger-${value}`}
      aria-expanded={isOpen}
      aria-controls={`${baseId}-content-${value}`}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggle(value);
      }}
      className={clsx(accordionStyles.trigger, className)}
      {...props}
    >
      {children}
      <Icon
        name='chevronDown'
        category='nav'
        size='sm'
        aria-hidden='true'
        className={clsx(
          accordionStyles.triggerIcon,
          accordionStyles.state(isOpen),
        )}
      />
    </button>
  );
});

AccordionTrigger.displayName = 'AccordionTrigger';

/** @deprecated Usa `Accordion.Content`. */
export const AccordionContent = forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(({ className = '', ...props }, ref) => {
  const { baseId } = useAccordion();
  const { value, isOpen } = useAccordionItem();

  return (
    <div
      ref={ref}
      id={`${baseId}-content-${value}`}
      role='region'
      aria-labelledby={`${baseId}-trigger-${value}`}
      hidden={!isOpen}
      className={clsx(accordionStyles.content, className)}
      {...props}
    />
  );
});

AccordionContent.displayName = 'AccordionContent';

/**
 * API pública: `Accordion` expone los sub-componentes como estáticos
 * (`Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`).
 * Los exports por nombre desde el barrel están `@deprecated`.
 */
export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});

export default Accordion;
