// @buildertechco/ui - TextField Component
// Input accesible con label, invalid, help, iconos, clearable y password toggle.
// Apariencia: default, filled, outline | Tamaños: sm, md, lg

'use client';

import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { TextFieldProps } from './textfield.types';
import { textfieldStyles } from './textfield.styles';

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      placeholder,
      value,
      defaultValue,
      onChange,
      type = 'text',
      appearance = 'default',
      size = 'md',
      invalid = false,
      errorMessage,
      helpText,
      iconStart,
      iconStartCategory = 'action',
      iconEnd,
      iconEndCategory = 'action',
      clearable = false,
      showPasswordToggle = false,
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
    const [showPassword, setShowPassword] = useState(false);
    const [hasValue, setHasValue] = useState(!!(value ?? defaultValue));

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    useEffect(() => {
      if (value !== undefined) {
        setHasValue(value !== '');
      }
    }, [value]);

    const inputType =
      type === 'password' && showPasswordToggle
        ? showPassword
          ? 'text'
          : 'password'
        : type;
    const showClear = clearable && hasValue && !disabled && !readOnly;
    const hasSuffixButton =
      showClear || (type === 'password' && showPasswordToggle);

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      const newValue = e.target.value;
      setHasValue(newValue !== '');
      onChange?.(newValue, e);
    }

    function handleClear() {
      if (inputRef.current) {
        inputRef.current.value = '';
        inputRef.current.focus();
      }
      setHasValue(false);
      onChange?.('', {
        currentTarget: { value: '' },
      } as ChangeEvent<HTMLInputElement>);
    }

    function handlePasswordToggle() {
      setShowPassword((current) => !current);
    }

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={clsx(textfieldStyles.wrapper, className)}>
        {label && (
          <label htmlFor={id} className={textfieldStyles.label}>
            {label}
            {required && (
              <span className={textfieldStyles.requiredMark} aria-hidden='true'>
                *
              </span>
            )}
          </label>
        )}

        <div className={textfieldStyles.fieldWrapper}>
          {iconStart && (
            <div className={textfieldStyles.iconStart}>
              <Icon
                name={iconStart}
                category={iconStartCategory}
                size={textfieldStyles.iconSize[size]}
                aria-hidden='true'
              />
            </div>
          )}

          <input
            ref={inputRef}
            id={id}
            name={name}
            type={inputType}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            aria-readonly={readOnly}
            className={clsx(
              textfieldStyles.input,
              textfieldStyles.appearance[appearance],
              textfieldStyles.size[size],
              iconStart && textfieldStyles.leftPadding[size],
              (iconEnd || hasSuffixButton) &&
                textfieldStyles.rightPadding[size],
              invalid && textfieldStyles.invalid,
            )}
            {...props}
          />

          {showClear && (
            <button
              type='button'
              onClick={handleClear}
              className={textfieldStyles.suffixButton}
              aria-label='Limpiar'
            >
              <Icon
                name='close'
                category='action'
                size={textfieldStyles.iconSize[size]}
                aria-hidden='true'
              />
            </button>
          )}

          {type === 'password' && showPasswordToggle && (
            <button
              type='button'
              onClick={handlePasswordToggle}
              className={textfieldStyles.suffixButton}
              aria-label={
                showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
              }
            >
              <Icon
                name={showPassword ? 'eyeOff' : 'eye'}
                category='action'
                size={textfieldStyles.iconSize[size]}
                aria-hidden='true'
              />
            </button>
          )}

          {iconEnd &&
            !showClear &&
            !(type === 'password' && showPasswordToggle) && (
              <div className={textfieldStyles.iconEnd}>
                <Icon
                  name={iconEnd}
                  category={iconEndCategory}
                  size={textfieldStyles.iconSize[size]}
                  aria-hidden='true'
                />
              </div>
            )}
        </div>

        {invalid && errorMessage && (
          <p id={errorId} className={textfieldStyles.errorMessage} role='alert'>
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={textfieldStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

TextField.displayName = 'TextField';

export default TextField;
