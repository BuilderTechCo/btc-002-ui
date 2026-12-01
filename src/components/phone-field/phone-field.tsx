// @buildertechco/ui - PhoneField Component
// Input de teléfono type=tel con prefijo de país visual opcional
// Tamaños: xs–xl (glosario) | Sin validación ni formateo de negocio

'use client';

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import type { PhoneFieldProps } from './phone-field.types';
import { phoneFieldStyles } from './phone-field.styles';

export const PhoneField = forwardRef<HTMLInputElement, PhoneFieldProps>(
  (
    {
      label,
      helpText,
      invalid = false,
      errorMessage,
      size = 'md',
      countryCode,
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

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      onValueChange?.(e.currentTarget.value);
    }

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={clsx(phoneFieldStyles.wrapper, className)}>
        {label && (
          <label htmlFor={id} className={phoneFieldStyles.label}>
            {label}
            {required && (
              <span
                className={phoneFieldStyles.requiredMark}
                aria-hidden='true'
              >
                *
              </span>
            )}
          </label>
        )}

        <div className='relative'>
          {countryCode && (
            <div className={phoneFieldStyles.prefix}>{countryCode}</div>
          )}

          <input
            ref={inputRef}
            id={id}
            name={name}
            type='tel'
            inputMode='tel'
            autoComplete='tel'
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onChange={handleChange}
            className={clsx(
              phoneFieldStyles.field,
              phoneFieldStyles.size[size],
              countryCode && phoneFieldStyles.prefixPadding[size],
              invalid && phoneFieldStyles.invalid,
            )}
            {...props}
          />
        </div>

        {invalid && errorMessage && (
          <p
            id={errorId}
            className={phoneFieldStyles.errorMessage}
            role='alert'
          >
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={phoneFieldStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

PhoneField.displayName = 'PhoneField';

export default PhoneField;
