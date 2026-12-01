// @buildertechco/ui - NumberField Component
// Input numérico accesible con steppers opcionales que respetan min/max/step
// Tamaños: xs–xl (glosario) | onValueChange entrega number o undefined

'use client';

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { NumberFieldProps } from './number-field.types';
import { numberFieldStyles } from './number-field.styles';

// Precisión para evitar artefactos de coma flotante al sumar steps decimales
const STEP_PRECISION = 10;

export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(
  (
    {
      label,
      helpText,
      invalid = false,
      errorMessage,
      size = 'md',
      min,
      max,
      step = 1,
      showSteppers = false,
      onValueChange,
      disabled = false,
      readOnly = false,
      required = false,
      name,
      id: providedId,
      className = '',
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;
    const helpId = `${id}-help`;
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    function parseValue(raw: string): number | undefined {
      if (raw === '') return undefined;
      const parsed = Number(raw);
      return Number.isNaN(parsed) ? undefined : parsed;
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      onValueChange?.(parseValue(e.currentTarget.value));
    }

    function handleStep(direction: 1 | -1) {
      const input = inputRef.current;
      if (!input || disabled || readOnly) return;
      const parsed = parseValue(input.value);
      const base = parsed ?? min ?? 0;
      let next = base + direction * step;
      if (min !== undefined) next = Math.max(min, next);
      if (max !== undefined) next = Math.min(max, next);
      next = Number(next.toFixed(STEP_PRECISION));
      input.value = String(next);
      onValueChange?.(next);
    }

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={clsx(numberFieldStyles.wrapper, className)}>
        {label && (
          <label htmlFor={id} className={numberFieldStyles.label}>
            {label}
            {required && (
              <span
                className={numberFieldStyles.requiredMark}
                aria-hidden='true'
              >
                *
              </span>
            )}
          </label>
        )}

        <div className='relative'>
          <input
            ref={inputRef}
            id={id}
            name={name}
            type='number'
            inputMode='decimal'
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onChange={handleChange}
            className={clsx(
              numberFieldStyles.field,
              numberFieldStyles.size[size],
              showSteppers && numberFieldStyles.stepperPadding,
              invalid && numberFieldStyles.invalid,
            )}
            {...props}
          />

          {showSteppers && (
            <div className={numberFieldStyles.steppers}>
              <button
                type='button'
                aria-label='Aumentar valor'
                disabled={disabled || readOnly}
                onClick={() => handleStep(1)}
                className={numberFieldStyles.stepperButton}
              >
                <Icon
                  name='chevronUp'
                  category='nav'
                  size='xs'
                  aria-hidden='true'
                />
              </button>
              <button
                type='button'
                aria-label='Reducir valor'
                disabled={disabled || readOnly}
                onClick={() => handleStep(-1)}
                className={numberFieldStyles.stepperButton}
              >
                <Icon
                  name='chevronDown'
                  category='nav'
                  size='xs'
                  aria-hidden='true'
                />
              </button>
            </div>
          )}
        </div>

        {invalid && errorMessage && (
          <p
            id={errorId}
            className={numberFieldStyles.errorMessage}
            role='alert'
          >
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={numberFieldStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

NumberField.displayName = 'NumberField';

export default NumberField;
