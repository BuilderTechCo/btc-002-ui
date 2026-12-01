// @buildertechco/ui - TextArea Component
// Textarea accesible espejo de TextField: label con useId, help, invalid y tamaños
// Tamaños: xs–xl (glosario) | Resize: none, vertical, both | Contador visual opcional

'use client';

import { forwardRef, useId, useState, type ChangeEvent } from 'react';
import { clsx } from '@/lib/classnames';
import type { TextAreaProps } from './textarea.types';
import { textAreaStyles } from './textarea.styles';

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      helpText,
      invalid = false,
      errorMessage,
      size = 'md',
      resize = 'vertical',
      showCount = false,
      value,
      defaultValue,
      maxLength,
      disabled = false,
      readOnly = false,
      required = false,
      id: providedId,
      className = '',
      onChange,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;
    const helpId = `${id}-help`;

    // Contador de caracteres: inicial con value/defaultValue, se actualiza al escribir
    const [charCount, setCharCount] = useState(
      () => String(value ?? defaultValue ?? '').length,
    );

    function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
      setCharCount(e.currentTarget.value.length);
      onChange?.(e);
    }

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={clsx(textAreaStyles.wrapper, className)}>
        {label && (
          <label htmlFor={id} className={textAreaStyles.label}>
            {label}
            {required && (
              <span className={textAreaStyles.requiredMark} aria-hidden='true'>
                *
              </span>
            )}
          </label>
        )}

        <textarea
          ref={ref}
          id={id}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onChange={handleChange}
          className={clsx(
            textAreaStyles.field,
            textAreaStyles.size[size],
            textAreaStyles.resize[resize],
            invalid && textAreaStyles.invalid,
          )}
          {...props}
        />

        {showCount && (
          <p aria-hidden='true' className={textAreaStyles.count}>
            {maxLength !== undefined ? `${charCount}/${maxLength}` : charCount}
          </p>
        )}

        {invalid && errorMessage && (
          <p id={errorId} className={textAreaStyles.errorMessage} role='alert'>
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={textAreaStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

TextArea.displayName = 'TextArea';

export default TextArea;
