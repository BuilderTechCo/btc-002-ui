// @buildertechco/ui - Checkbox Component
// Checkbox accesible con control visual propio: label, description, invalid y estado indeterminado
// Un único tamaño del sistema | Controlado y no controlado

'use client';

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import type { CheckboxProps } from './checkbox.types';
import { checkboxStyles } from './checkbox.styles';

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      invalid = false,
      errorMessage,
      indeterminate = false,
      onCheckedChange,
      disabled = false,
      checked,
      defaultChecked,
      onChange,
      id: providedId,
      className = '',
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;
    const inputRef = useRef<HTMLInputElement>(null);
    const [internalChecked, setInternalChecked] = useState(
      checked ?? !!defaultChecked,
    );
    const isChecked = checked !== undefined ? checked : internalChecked;
    const showCheck = isChecked && !indeterminate;

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      // Un input deshabilitado no dispara change en el navegador
      if (disabled) return;
      setInternalChecked(e.target.checked);
      onCheckedChange?.(e.target.checked);
      onChange?.(e);
    }

    const describedBy = invalid && errorMessage ? errorId : undefined;

    return (
      <div className={clsx(checkboxStyles.wrapper, className)}>
        <label
          htmlFor={id}
          className={clsx(
            checkboxStyles.row,
            checkboxStyles.state({ disabled }),
          )}
        >
          <input
            ref={(el) => {
              inputRef.current = el;
              // Patrón Table: asignar indeterminado sobre el input nativo
              if (el) el.indeterminate = !!indeterminate;
            }}
            id={id}
            type='checkbox'
            checked={checked}
            defaultChecked={defaultChecked}
            onChange={handleChange}
            disabled={disabled}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            className={checkboxStyles.input}
            {...props}
          />
          <span
            aria-hidden='true'
            className={clsx(
              checkboxStyles.control,
              isChecked || indeterminate
                ? checkboxStyles.controlChecked
                : checkboxStyles.controlUnchecked,
              invalid && checkboxStyles.controlInvalid,
            )}
          >
            {showCheck && (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='3'
                strokeLinecap='round'
                strokeLinejoin='round'
                className={checkboxStyles.icon}
              >
                <path d='M20 6 9 17l-5-5' />
              </svg>
            )}
            {indeterminate && (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='3'
                strokeLinecap='round'
                className={checkboxStyles.icon}
              >
                <path d='M5 12h14' />
              </svg>
            )}
          </span>
          {label && <span className={checkboxStyles.label}>{label}</span>}
        </label>

        {description && (
          <p className={checkboxStyles.description}>{description}</p>
        )}

        {invalid && errorMessage && (
          <p id={errorId} role='alert' className={checkboxStyles.errorMessage}>
            {errorMessage}
          </p>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
