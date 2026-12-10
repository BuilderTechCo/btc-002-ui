// @buildertechco/ui - Radio Component
// Radio + RadioGroup accesibles: selección única con contexto compartido
// Control visual círculo+punto, label, description, help e invalid a nivel de grupo

'use client';

import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ChangeEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import type { RadioGroupProps, RadioProps } from './radio.types';
import { radioStyles } from './radio.styles';

interface RadioGroupContextValue {
  name: string;
  value?: string;
  disabled: boolean;
  invalid: boolean;
  onSelect: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroup(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}

/** @deprecated Usa `Radio.Group`. */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      label,
      helpText,
      invalid = false,
      errorMessage,
      orientation = 'vertical',
      disabled = false,
      name: providedName,
      required = false,
      className = '',
      children,
    },
    ref,
  ) => {
    const generatedId = useId();
    const labelId = `${generatedId}-label`;
    const errorId = `${generatedId}-error`;
    const helpId = `${generatedId}-help`;
    const generatedName = useId();
    const name = providedName ?? generatedName;
    const [internalValue, setInternalValue] = useState(defaultValue);
    const effectiveValue = value !== undefined ? value : internalValue;

    function handleSelect(next: string) {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    }

    const describedBy =
      [invalid && errorMessage && errorId, helpText && !invalid && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div
        ref={ref}
        role='radiogroup'
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        aria-orientation={orientation}
        aria-required={required || undefined}
        className={clsx(radioStyles.wrapper, className)}
      >
        {label && (
          <span id={labelId} className={radioStyles.label}>
            {label}
            {required && (
              <span className={radioStyles.requiredMark} aria-hidden='true'>
                *
              </span>
            )}
          </span>
        )}

        <div className={radioStyles.options[orientation]}>
          <RadioGroupContext.Provider
            value={{
              name,
              value: effectiveValue,
              disabled,
              invalid,
              onSelect: handleSelect,
            }}
          >
            {children}
          </RadioGroupContext.Provider>
        </div>

        {invalid && errorMessage && (
          <p id={errorId} role='alert' className={radioStyles.errorMessage}>
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={radioStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

RadioGroup.displayName = 'RadioGroup';

/** @deprecated Usa `Radio (raíz)`. */
export const RadioItem = forwardRef<HTMLInputElement, RadioProps>(
  (
    { value, label, description, disabled = false, id: providedId, ...props },
    ref,
  ) => {
    const group = useRadioGroup();
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const fallbackName = useId();
    const descriptionId = description ? `${id}-description` : undefined;

    // Dentro de grupo: checked lo controla el contexto; fuera: input nativo no controlado
    const isChecked = group ? group.value === value : undefined;
    const isDisabled = disabled || (group?.disabled ?? false);
    const showInvalid = group?.invalid ?? false;

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      if (e.target.checked) group?.onSelect(value);
    }

    return (
      <div>
        <label
          htmlFor={id}
          className={clsx(
            radioStyles.itemRow,
            radioStyles.state({ disabled: isDisabled }),
          )}
        >
          <input
            ref={ref}
            id={id}
            type='radio'
            name={group?.name ?? fallbackName}
            value={value}
            checked={isChecked}
            onChange={handleChange}
            disabled={isDisabled}
            aria-describedby={descriptionId}
            className={radioStyles.input}
            {...props}
          />
          <span
            aria-hidden='true'
            className={clsx(
              radioStyles.control,
              isChecked
                ? radioStyles.controlChecked
                : radioStyles.controlUnchecked,
              showInvalid && !isChecked && radioStyles.controlInvalid,
            )}
          >
            {isChecked && <span className={radioStyles.dot} />}
          </span>
          {label && <span className={radioStyles.itemLabel}>{label}</span>}
        </label>

        {description && (
          <p id={descriptionId} className={radioStyles.description}>
            {description}
          </p>
        )}
      </div>
    );
  },
);

RadioItem.displayName = 'RadioItem';

/** Radio con Group adjunto: `<Radio.Group>` (el export `RadioGroup` está `@deprecated`) */
export const Radio = Object.assign(RadioItem, { Group: RadioGroup });

export default Radio;
