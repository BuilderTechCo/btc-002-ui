// @buildertechco/ui - Slider Component
// Slider basado en input[type=range] nativo (accesibilidad base) con label y output opcional
// Controlado y no controlado | Sin role="slider": el input nativo ya lo provee | Sin size

'use client';

import { forwardRef, useId, useState, type ChangeEvent } from 'react';
import { clsx } from '@/lib/classnames';
import type { SliderProps } from './slider.types';
import { sliderStyles } from './slider.styles';

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      min = 0,
      max = 100,
      step = 1,
      value,
      defaultValue,
      onValueChange,
      label,
      showValue = false,
      disabled = false,
      id: providedId,
      className = '',
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const [internalValue, setInternalValue] = useState(defaultValue ?? min);
    const effectiveValue = value !== undefined ? value : internalValue;

    // aria-label se aplica al input nativo, no al wrapper
    const { 'aria-label': ariaLabel, ...rest } = props;

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      // Un input deshabilitado no dispara change en el navegador
      if (disabled) return;
      const next = Number(e.currentTarget.value);
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    }

    return (
      <div
        ref={ref}
        className={clsx(sliderStyles.wrapper, className)}
        {...rest}
      >
        {(label || showValue) && (
          <div className={sliderStyles.header}>
            {label && (
              <label htmlFor={id} className={sliderStyles.label}>
                {label}
              </label>
            )}
            {showValue && (
              <output htmlFor={id} className={sliderStyles.output}>
                {effectiveValue}
              </output>
            )}
          </div>
        )}

        <input
          id={id}
          type='range'
          min={min}
          max={max}
          step={step}
          value={effectiveValue}
          disabled={disabled}
          aria-label={label ? undefined : ariaLabel}
          onChange={handleChange}
          className={sliderStyles.input}
        />
      </div>
    );
  },
);

Slider.displayName = 'Slider';

export default Slider;
