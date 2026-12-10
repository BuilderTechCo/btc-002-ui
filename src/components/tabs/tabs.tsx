// @buildertechco/ui - Tabs Component
// Pestañas accesibles (ARIA tabs) compound: Tabs + Tabs.List + Tabs.Tab + Tabs.Panel
// Estado controlado/no controlado, roving tabindex y teclado (flechas, Home, End)

'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import { clsx } from '@/lib/classnames';
import type {
  TabsProps,
  TabsListProps,
  TabsTabProps,
  TabsPanelProps,
  TabsOrientation,
} from './tabs.types';
import { tabsStyles } from './tabs.styles';

/** Registro interno de cada pestaña para teclado y roving tabindex */
interface TabEntry {
  value: string;
  ref: RefObject<HTMLButtonElement | null>;
  disabled: boolean;
}

interface TabsContextValue {
  baseId: string;
  selectedValue: string;
  setValue: (value: string) => void;
  orientation: TabsOrientation;
  tabsRef: RefObject<Map<string, TabEntry>>;
  registerTab: (entry: TabEntry) => void;
  unregisterTab: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within Tabs');
  }
  return context;
}

const TabsRoot = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      value,
      defaultValue = '',
      onValueChange,
      orientation = 'horizontal',
      className = '',
      children,
      ...props
    },
    ref,
  ) => {
    const baseId = useId();
    const tabsRef = useRef<Map<string, TabEntry>>(new Map());
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [firstValue, setFirstValue] = useState<string | null>(null);
    const isControlled = value !== undefined;

    const registerTab = useCallback((entry: TabEntry) => {
      // El Map conserva el orden de inserción: orden real de las pestañas
      tabsRef.current.set(entry.value, entry);
      setFirstValue((prev) => prev ?? entry.value);
    }, []);

    const unregisterTab = useCallback((tabValue: string) => {
      tabsRef.current.delete(tabValue);
    }, []);

    const setValue = useCallback(
      (nextValue: string) => {
        if (!isControlled) setInternalValue(nextValue);
        onValueChange?.(nextValue);
      },
      [isControlled, onValueChange],
    );

    const rawValue = isControlled ? (value ?? '') : internalValue;
    // Si el valor no corresponde a ninguna pestaña registrada, se selecciona
    // la primera: garantiza roving tabindex y aria-selected desde el inicio.
    const selectedValue =
      rawValue !== '' && tabsRef.current.has(rawValue)
        ? rawValue
        : (firstValue ?? rawValue);

    const contextValue: TabsContextValue = {
      baseId,
      selectedValue,
      setValue,
      orientation,
      tabsRef,
      registerTab,
      unregisterTab,
    };

    return (
      <TabsContext.Provider value={contextValue}>
        <div ref={ref} className={className} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);

TabsRoot.displayName = 'Tabs';

/** @deprecated Usa `Tabs.List`. */
export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ className = '', onKeyDown, children, ...props }, ref) => {
    const { orientation, selectedValue, setValue, tabsRef } = useTabs();
    const isVertical = orientation === 'vertical';

    function selectEntry(entries: TabEntry[], index: number) {
      const entry = entries[index];
      if (!entry) return;
      entry.ref.current?.focus();
      setValue(entry.value);
    }

    function handleListKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const entries = Array.from(tabsRef.current.values()).filter(
        (entry) => !entry.disabled,
      );
      if (entries.length === 0) return;

      const focusedIndex = entries.findIndex(
        (entry) => entry.ref.current === document.activeElement,
      );
      const selectedIndex = entries.findIndex(
        (entry) => entry.value === selectedValue,
      );
      const baseIndex =
        focusedIndex !== -1 ? focusedIndex : Math.max(selectedIndex, 0);
      const lastIndex = entries.length - 1;

      switch (event.key) {
        case isVertical ? 'ArrowDown' : 'ArrowRight':
          event.preventDefault();
          selectEntry(entries, baseIndex >= lastIndex ? 0 : baseIndex + 1);
          break;
        case isVertical ? 'ArrowUp' : 'ArrowLeft':
          event.preventDefault();
          selectEntry(entries, baseIndex <= 0 ? lastIndex : baseIndex - 1);
          break;
        case 'Home':
          event.preventDefault();
          selectEntry(entries, 0);
          break;
        case 'End':
          event.preventDefault();
          selectEntry(entries, lastIndex);
          break;
      }
    }

    return (
      <div
        ref={ref}
        role='tablist'
        aria-orientation={orientation}
        onKeyDown={handleListKeyDown}
        className={clsx(
          tabsStyles.list.base,
          isVertical
            ? tabsStyles.list.orientation.vertical
            : tabsStyles.list.orientation.horizontal,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

TabsList.displayName = 'TabsList';

/** @deprecated Usa `Tabs.Tab`. */
export const TabsTab = forwardRef<HTMLButtonElement, TabsTabProps>(
  (
    { value, disabled = false, className = '', onClick, children, ...props },
    forwardedRef,
  ) => {
    const { baseId, selectedValue, setValue, registerTab, unregisterTab } =
      useTabs();
    const tabRef = useRef<HTMLButtonElement | null>(null);
    const isSelected = selectedValue === value;

    useEffect(() => {
      registerTab({ value, ref: tabRef, disabled });
      return () => unregisterTab(value);
    }, [value, disabled, registerTab, unregisterTab]);

    function setRefs(node: HTMLButtonElement | null) {
      tabRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    }

    return (
      <button
        ref={setRefs}
        type='button'
        role='tab'
        id={`${baseId}-tab-${value}`}
        aria-selected={isSelected}
        aria-controls={`${baseId}-panel-${value}`}
        tabIndex={isSelected ? 0 : -1}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setValue(value);
        }}
        className={clsx(
          tabsStyles.tab.base,
          isSelected ? tabsStyles.tab.selected : tabsStyles.tab.unselected,
          disabled && tabsStyles.tab.disabled,
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

TabsTab.displayName = 'TabsTab';

/** @deprecated Usa `Tabs.Panel`. */
export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(
  ({ value, className = '', children, ...props }, ref) => {
    const { baseId, selectedValue } = useTabs();
    const isSelected = selectedValue === value;

    return (
      <div
        ref={ref}
        role='tabpanel'
        id={`${baseId}-panel-${value}`}
        aria-labelledby={`${baseId}-tab-${value}`}
        hidden={!isSelected}
        tabIndex={0}
        className={clsx(tabsStyles.panel, className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);

TabsPanel.displayName = 'TabsPanel';

/**
 * API pública: `Tabs` expone los sub-componentes como estáticos
 * (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`). Los exports por nombre
 * (`TabsList`, `TabsTab`, `TabsPanel`) están `@deprecated`.
 */
export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
});

export default Tabs;
