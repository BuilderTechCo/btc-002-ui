// @buildertechco/ui - Switch Component
// Interruptor accesible role="switch" con track/thumb animados
// Tamaños: sm–md–lg (subconjunto aplicable) | Controlado y no controlado

'use client';

import { forwardRef, useState, type KeyboardEvent } from 'react';
import { clsx } from '@/lib/classnames';
import type { SwitchProps } from './switch.types';
import { switchStyles } from './switch.styles';

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      onCheckedChange,
      disabled = false,
      label,
      hideLabel = false,
      size = 'md',
      id: providedId,
      className = '',
    },
    ref,
  ) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isChecked = checked !== undefined ? checked : internalChecked;

    function toggle() {
      if (disabled) return;
      const next = !isChecked;
      if (checked === undefined) setInternalChecked(next);
      onCheckedChange?.(next);
    }

    // Space/Enter activan el switch; preventDefault evita la activación
    // nativa duplicada del botón al soltar la tecla
    function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    }

    return (
      <button
        ref={ref}
        id={providedId}
        type='button'
        role='switch'
        aria-checked={isChecked}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        className={clsx(switchStyles.base, className)}
      >
        <span
          aria-hidden='true'
          className={clsx(
            switchStyles.track,
            switchStyles.trackSize[size],
            isChecked ? switchStyles.trackOn : switchStyles.trackOff,
          )}
        >
          <span
            className={clsx(
              switchStyles.thumb,
              switchStyles.thumbSize[size],
              isChecked ? switchStyles.thumbTranslate[size] : 'translate-x-0',
            )}
          />
        </span>
        {label && (
          <span
            className={clsx(
              switchStyles.label,
              hideLabel && switchStyles.labelHidden,
            )}
          >
            {label}
          </span>
        )}
      </button>
    );
  },
);

Switch.displayName = 'Switch';

export default Switch;
