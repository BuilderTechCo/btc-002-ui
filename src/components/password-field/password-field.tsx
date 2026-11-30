// @buildertechco/ui - PasswordField Component
// Input de contraseña con toggle de visibilidad y lista informativa de requisitos
// Tamaños: xs–xl (glosario) | Sin validación de negocio: los requisitos son solo guía

'use client';

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { PasswordFieldProps } from './password-field.types';
import { passwordFieldStyles } from './password-field.styles';

// Guía estática para el usuario; no valida nada (sin lógica de negocio)
const REQUIREMENTS = [
  'Mínimo 8 caracteres',
  'Al menos una mayúscula',
  'Al menos un número',
  'Al menos un símbolo',
];

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  (
    {
      label,
      helpText,
      invalid = false,
      errorMessage,
      size = 'md',
      onValueChange,
      showToggle = true,
      showRequirements = false,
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
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={clsx(passwordFieldStyles.wrapper, className)}>
        {label && (
          <label htmlFor={id} className={passwordFieldStyles.label}>
            {label}
            {required && (
              <span
                className={passwordFieldStyles.requiredMark}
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
            type={visible ? 'text' : 'password'}
            onChange={(e) => onValueChange?.(e.currentTarget.value)}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            className={clsx(
              passwordFieldStyles.field,
              passwordFieldStyles.size[size],
              showToggle && passwordFieldStyles.togglePadding,
              invalid && passwordFieldStyles.invalid,
            )}
            {...props}
          />

          {showToggle && (
            <button
              type='button'
              onClick={() => setVisible((current) => !current)}
              aria-pressed={visible}
              aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              className={passwordFieldStyles.toggle}
            >
              <Icon
                name={visible ? 'eyeOff' : 'eye'}
                category='action'
                size={passwordFieldStyles.toggleIcon[size]}
                aria-hidden='true'
              />
            </button>
          )}
        </div>

        {showRequirements && (
          <ul
            aria-label='Requisitos de contraseña'
            className={passwordFieldStyles.requirements}
          >
            {REQUIREMENTS.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        )}

        {invalid && errorMessage && (
          <p
            id={errorId}
            className={passwordFieldStyles.errorMessage}
            role='alert'
          >
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={passwordFieldStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

PasswordField.displayName = 'PasswordField';

export default PasswordField;
