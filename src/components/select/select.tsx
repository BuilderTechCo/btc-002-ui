// @buildertechco/ui - Select Component
// Select nativo accesible + combobox/listbox propio para búsqueda y múltiple.
// Apariencia: default, filled, outline | Tamaños: sm, md, lg | Estados: invalid, disabled, loading

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type {
  SelectGroup,
  SelectOption,
  SelectProps,
  SelectSize,
} from './select.types';
import { selectStyles } from './select.styles';

// Type guard para distinguir SelectGroup de SelectOption
function isSelectGroup(opt: SelectOption | SelectGroup): opt is SelectGroup {
  return 'options' in opt;
}

function flattenOptions(
  options: SelectOption[] | SelectGroup[],
): SelectOption[] {
  const result: SelectOption[] = [];
  for (const opt of options) {
    if (isSelectGroup(opt)) {
      result.push(...opt.options);
    } else {
      result.push(opt);
    }
  }
  return result;
}

function normalizeValues(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
}

function matchesQuery(option: SelectOption, query: string): boolean {
  if (!query) return true;
  const normalized = query.toLowerCase();
  return (
    option.label.toLowerCase().includes(normalized) ||
    option.value.toLowerCase().includes(normalized)
  );
}

interface FilteredGroup {
  label?: string;
  options: { option: SelectOption; index: number }[];
}

function buildFilteredGroups(
  options: SelectOption[] | SelectGroup[],
  query: string,
): FilteredGroup[] {
  const groups: FilteredGroup[] = [];
  let index = 0;

  for (const entry of options) {
    if (isSelectGroup(entry)) {
      const filtered = entry.options
        .filter((option) => matchesQuery(option, query))
        .map((option) => ({ option, index: index++ }));
      if (filtered.length > 0) {
        groups.push({ label: entry.label, options: filtered });
      }
    } else if (matchesQuery(entry, query)) {
      const lastGroup = groups.at(-1);
      if (lastGroup && lastGroup.label === undefined) {
        lastGroup.options.push({ option: entry, index: index++ });
      } else {
        groups.push({ options: [{ option: entry, index: index++ }] });
      }
    }
  }

  return groups;
}

/** Spinner de carga del trigger (markup compartido por las tres ramas) */
const SPINNER_PX: Record<SelectSize, number> = {
  sm: 16,
  md: 18,
  lg: 20,
};

function SelectSpinner({ size }: { size: SelectSize }) {
  return (
    <svg
      className='animate-spin text-btc-text-muted'
      width={SPINNER_PX[size]}
      height={SPINNER_PX[size]}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <circle
        className='opacity-25'
        cx='12'
        cy='12'
        r='10'
        stroke='currentColor'
        strokeWidth='3'
      />
      <path
        className='opacity-75'
        fill='currentColor'
        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
      />
    </svg>
  );
}

function renderOptions(options: SelectOption[] | SelectGroup[]) {
  return options.map((opt, index) => {
    if (isSelectGroup(opt)) {
      return (
        <optgroup key={`group-${index}`} label={opt.label}>
          {opt.options.map((o, i) => (
            <option
              key={`${opt.label}-${i}`}
              value={o.value}
              disabled={o.disabled}
            >
              {o.label}
            </option>
          ))}
        </optgroup>
      );
    }
    return (
      <option key={opt.value} value={opt.value} disabled={opt.disabled}>
        {opt.label}
      </option>
    );
  });
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (props, ref) => {
    const {
      options,
      placeholder = 'Seleccionar...',
      value,
      defaultValue,
      onChange,
      multiple = false,
      clearable = false,
      searchable = false,
      noResultsText = 'Sin resultados',
      size = 'md',
      appearance = 'default',
      placement,
      invalid = false,
      errorMessage,
      label,
      labelId,
      helpText,
      disabled = false,
      loading = false,
      name,
      required = false,
      className = '',
      id: providedId,
      ...rest
    } = props;

    const isMultiple = multiple === true;
    const generatedId = useId();
    const id = providedId ?? generatedId;
    const errorId = `${id}-error`;
    const helpId = `${id}-help`;
    const labelDomId = labelId ?? `${id}-label`;
    const listboxId = `${id}-listbox`;
    const searchId = `${id}-search`;
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const [internalValue, setInternalValue] = useState<string | string[]>(() =>
      isMultiple ? normalizeValues(defaultValue) : (defaultValue ?? ''),
    );
    const selectRef = useRef<HTMLSelectElement | null>(null);
    const triggerRef = useRef<HTMLElement | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    function setSelectNode(node: HTMLSelectElement | null) {
      selectRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }

    const isControlled = value !== undefined;
    const currentValue: string | string[] = isControlled
      ? value
      : internalValue;
    const selectedValues = isMultiple
      ? normalizeValues(currentValue)
      : normalizeValues(currentValue).slice(0, 1);
    const singleValue = isMultiple ? '' : (selectedValues[0] ?? '');
    const allOptions = flattenOptions(options);
    const selectedOption = allOptions.find(
      (option) => option.value === singleValue,
    );
    const selectedOptions = allOptions.filter((option) =>
      selectedValues.includes(option.value),
    );
    const hasSelection = isMultiple
      ? selectedValues.length > 0
      : singleValue !== '';
    const showClear = clearable && hasSelection && !disabled && !loading;
    const isDisabled = disabled || loading;

    // El combobox propio se usa para búsqueda (single) y siempre en múltiple.
    const useCustomCombobox = searchable || isMultiple;
    const useSearchInput = searchable;
    const filteredGroups = useCustomCombobox
      ? buildFilteredGroups(options, searchQuery)
      : [];
    const filteredOptions = filteredGroups.flatMap((group) =>
      group.options.map((entry) => entry.option),
    );
    const activeOption = filteredOptions[activeIndex];
    const activeDescendant =
      isOpen && activeOption ? `${id}-option-${activeIndex}` : undefined;

    const emitChange = onChange as
      ((nextValue: string | string[]) => void) | undefined;

    // Clases del control: base + apariencia + estado inválido
    const controlClasses = clsx(
      selectStyles.control,
      selectStyles.appearance[appearance],
      invalid && selectStyles.invalid,
    );

    function commitValue(nextValue: string | string[]) {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      emitChange?.(nextValue);
    }

    function handleNativeChange(e: ChangeEvent<HTMLSelectElement>) {
      if (isMultiple) {
        const nextValues = Array.from(e.target.selectedOptions).map(
          (option) => option.value,
        );
        commitValue(nextValues);
        return;
      }
      commitValue(e.target.value);
    }

    function focusTrigger() {
      triggerRef.current?.focus();
    }

    function handleClear(e: MouseEvent) {
      e.stopPropagation();
      e.preventDefault();
      commitValue(isMultiple ? [] : '');
      selectRef.current?.focus();
      focusTrigger();
    }

    function openCombobox() {
      if (isDisabled) return;
      setSearchQuery('');
      setActiveIndex(0);
      setIsOpen(true);
    }

    function closeCombobox({ focus = true }: { focus?: boolean } = {}) {
      setIsOpen(false);
      setSearchQuery('');
      if (focus) {
        focusTrigger();
      }
    }

    function selectOption(option: SelectOption) {
      if (option.disabled) return;

      if (isMultiple) {
        const nextValues = selectedValues.includes(option.value)
          ? selectedValues.filter((selected) => selected !== option.value)
          : [...selectedValues, option.value];
        commitValue(nextValues);
        return;
      }

      commitValue(option.value);
      closeCombobox();
    }

    function removeValue(valueToRemove: string, e?: MouseEvent) {
      e?.stopPropagation();
      e?.preventDefault();
      commitValue(
        selectedValues.filter((selected) => selected !== valueToRemove),
      );
      focusTrigger();
    }

    function toggleOpen() {
      if (isDisabled) return;
      if (isOpen) {
        closeCombobox({ focus: false });
      } else {
        openCombobox();
      }
    }

    function moveActiveIndex(delta: number) {
      setActiveIndex((index) =>
        Math.min(
          Math.max(index + delta, 0),
          Math.max(filteredOptions.length - 1, 0),
        ),
      );
    }

    function handleTriggerKeyDown(e: KeyboardEvent<HTMLElement>) {
      if (isDisabled) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) {
          openCombobox();
        } else {
          moveActiveIndex(e.key === 'ArrowDown' ? 1 : -1);
        }
        return;
      }

      if (e.key === 'Home' && isOpen) {
        e.preventDefault();
        setActiveIndex(0);
        return;
      }

      if (e.key === 'End' && isOpen) {
        e.preventDefault();
        setActiveIndex(Math.max(filteredOptions.length - 1, 0));
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!isOpen) {
          openCombobox();
        } else if (activeOption) {
          selectOption(activeOption);
        }
        return;
      }

      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closeCombobox();
        return;
      }

      if (
        e.key === 'Backspace' &&
        isMultiple &&
        !useSearchInput &&
        selectedValues.length > 0
      ) {
        e.preventDefault();
        const lastValue = selectedValues.at(-1);
        if (lastValue !== undefined) removeValue(lastValue);
        return;
      }

      if (e.key === 'Tab' && isOpen) {
        closeCombobox({ focus: false });
      }
    }

    function handleSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCombobox();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveActiveIndex(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveActiveIndex(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setActiveIndex(Math.max(filteredOptions.length - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeOption) selectOption(activeOption);
      } else if (
        e.key === 'Backspace' &&
        isMultiple &&
        searchQuery === '' &&
        selectedValues.length > 0
      ) {
        const lastValue = selectedValues.at(-1);
        if (lastValue !== undefined) removeValue(lastValue);
      } else if (e.key === 'Tab') {
        closeCombobox({ focus: false });
      }
    }

    useEffect(() => {
      if (!isOpen) return;

      function handleClickOutside(event: Event) {
        if (
          wrapperRef.current &&
          !wrapperRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      }

      document.addEventListener('mousedown', handleClickOutside);
      return () =>
        document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    useEffect(() => {
      if (isOpen && useSearchInput) {
        searchRef.current?.focus();
      }
    }, [isOpen, useSearchInput]);

    useEffect(() => {
      if (!isOpen) return;
      document
        .getElementById(`${id}-option-${activeIndex}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }, [activeIndex, id, isOpen]);

    const describedBy =
      [invalid && errorMessage && errorId, helpText && helpId]
        .filter(Boolean)
        .join(' ') || undefined;

    function renderListboxOption({
      option,
      index,
    }: {
      option: SelectOption;
      index: number;
    }) {
      const isSelected = selectedValues.includes(option.value);
      return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- el teclado se gestiona en el combobox con aria-activedescendant
        <li
          key={option.value}
          id={`${id}-option-${index}`}
          role='option'
          aria-selected={isSelected}
          aria-disabled={option.disabled || undefined}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => selectOption(option)}
          onMouseEnter={() => setActiveIndex(index)}
          className={clsx(
            selectStyles.option,
            option.disabled && selectStyles.optionDisabled,
            index === activeIndex &&
              !option.disabled &&
              selectStyles.optionActive,
            isSelected ? 'text-btc-brand' : 'text-btc-text-primary',
            option.className,
          )}
        >
          {option.iconStart && (
            <Icon
              name={option.iconStart}
              category={option.iconStartCategory ?? 'action'}
              size='xs'
              aria-hidden='true'
            />
          )}
          <span className={selectStyles.optionLabel}>{option.label}</span>
          {option.iconEnd && (
            <Icon
              name={option.iconEnd}
              category={option.iconEndCategory ?? 'action'}
              size='xs'
              aria-hidden='true'
            />
          )}
          {isSelected && (
            <Icon name='check' category='action' size='xs' aria-hidden='true' />
          )}
        </li>
      );
    }

    return (
      <div ref={wrapperRef} className={clsx(selectStyles.wrapper, className)}>
        {label && (
          <label id={labelDomId} htmlFor={id} className={selectStyles.label}>
            {label}
            {required && (
              <span className={selectStyles.requiredMark} aria-hidden='true'>
                *
              </span>
            )}
          </label>
        )}

        {useCustomCombobox ? (
          <div className='relative'>
            {isMultiple ? (
              <div
                ref={(node) => {
                  triggerRef.current = node;
                }}
                id={id}
                data-placement={placement}
                role='combobox'
                tabIndex={isDisabled ? -1 : 0}
                aria-haspopup='listbox'
                aria-expanded={isOpen}
                aria-controls={isOpen ? listboxId : undefined}
                aria-activedescendant={activeDescendant}
                aria-labelledby={label ? labelDomId : undefined}
                aria-describedby={describedBy}
                aria-invalid={invalid}
                aria-required={required || undefined}
                aria-disabled={isDisabled || undefined}
                onClick={toggleOpen}
                onKeyDown={handleTriggerKeyDown}
                className={clsx(
                  controlClasses,
                  selectStyles.multipleSize[size],
                  'flex items-center gap-btc-2 text-left',
                  isDisabled && selectStyles.disabled,
                )}
              >
                <span className={selectStyles.chipsRegion}>
                  {selectedOptions.length === 0 ? (
                    <span className={selectStyles.placeholder}>
                      {placeholder}
                    </span>
                  ) : (
                    selectedOptions.map((option) => (
                      <span key={option.value} className={selectStyles.chip}>
                        <span className={selectStyles.chipLabel}>
                          {option.label}
                        </span>
                        <button
                          type='button'
                          onClick={(e) => removeValue(option.value, e)}
                          onMouseDown={(e) => e.preventDefault()}
                          className={selectStyles.chipRemove}
                          aria-label={`Quitar ${option.label}`}
                        >
                          <Icon
                            name='close'
                            category='action'
                            size='xs'
                            aria-hidden='true'
                          />
                        </button>
                      </span>
                    ))
                  )}
                </span>

                <span className={selectStyles.triggerSuffix}>
                  {showClear && (
                    <button
                      type='button'
                      onClick={handleClear}
                      onMouseDown={(e) => e.preventDefault()}
                      className={selectStyles.clearButton}
                      aria-label='Limpiar selección'
                    >
                      <Icon
                        name='close'
                        category='action'
                        size='xs'
                        aria-hidden='true'
                      />
                    </button>
                  )}
                  {loading ? (
                    <SelectSpinner size={size} />
                  ) : (
                    <Icon
                      name='chevronDown'
                      category='nav'
                      size='sm'
                      aria-hidden='true'
                    />
                  )}
                </span>
              </div>
            ) : (
              <button
                ref={(node) => {
                  triggerRef.current = node;
                }}
                id={id}
                type='button'
                role='combobox'
                aria-haspopup='listbox'
                aria-expanded={isOpen}
                aria-controls={isOpen ? listboxId : undefined}
                aria-activedescendant={activeDescendant}
                aria-labelledby={label ? labelDomId : undefined}
                aria-describedby={describedBy}
                aria-invalid={invalid}
                aria-required={required || undefined}
                disabled={isDisabled}
                onClick={toggleOpen}
                onKeyDown={handleTriggerKeyDown}
                className={clsx(
                  controlClasses,
                  selectStyles.size[size],
                  'flex items-center gap-btc-2 text-left',
                  showClear ? 'pr-btc-12' : 'pr-btc-8',
                  !selectedOption && selectStyles.placeholder,
                  isDisabled && selectStyles.disabled,
                )}
              >
                <span className='flex-1 truncate'>
                  {selectedOption ? selectedOption.label : placeholder}
                </span>
              </button>
            )}

            {!isMultiple && (
              <div className={selectStyles.suffixIcon}>
                {loading ? (
                  <SelectSpinner size={size} />
                ) : (
                  !showClear && (
                    <Icon
                      name='chevronDown'
                      category='nav'
                      size='sm'
                      aria-hidden='true'
                    />
                  )
                )}
              </div>
            )}

            {!isMultiple && showClear && (
              <button
                type='button'
                onClick={handleClear}
                onMouseDown={(e) => e.preventDefault()}
                className={selectStyles.clearButtonAbsolute}
                aria-label='Limpiar selección'
              >
                <Icon
                  name='close'
                  category='action'
                  size='xs'
                  aria-hidden='true'
                />
              </button>
            )}

            {/* Select nativo oculto: mantiene name/value para formularios */}
            <select
              ref={setSelectNode}
              name={name}
              value={isMultiple ? selectedValues : singleValue}
              onChange={handleNativeChange}
              disabled={isDisabled}
              required={required}
              multiple={isMultiple}
              tabIndex={-1}
              aria-hidden='true'
              role='presentation'
              className='sr-only'
            >
              {!isMultiple && placeholder && (
                <option value=''>{placeholder}</option>
              )}
              {renderOptions(options)}
            </select>

            {isOpen && (
              <div className={selectStyles.dropdown}>
                {useSearchInput && (
                  <div className={selectStyles.searchWrapper}>
                    <input
                      ref={searchRef}
                      id={searchId}
                      type='text'
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setActiveIndex(0);
                      }}
                      onKeyDown={handleSearchKeyDown}
                      placeholder='Buscar...'
                      aria-label='Buscar opciones'
                      aria-controls={listboxId}
                      aria-activedescendant={activeDescendant}
                      className={selectStyles.searchInput}
                    />
                  </div>
                )}

                <ul
                  id={listboxId}
                  role='listbox'
                  aria-label={label ? `${label} opciones` : 'Opciones'}
                  aria-multiselectable={isMultiple || undefined}
                  className={selectStyles.listbox}
                >
                  {filteredOptions.length === 0 ? (
                    <li role='presentation' className={selectStyles.noResults}>
                      {noResultsText}
                    </li>
                  ) : (
                    filteredGroups.map((group, groupIndex) => (
                      <li key={`group-${groupIndex}`} role='presentation'>
                        {group.label && (
                          <div
                            role='presentation'
                            className={selectStyles.groupLabel}
                          >
                            {group.label}
                          </div>
                        )}
                        <ul role='presentation'>
                          {group.options.map(renderListboxOption)}
                        </ul>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className='relative'>
            <select
              ref={setSelectNode}
              id={id}
              name={name}
              value={singleValue}
              onChange={handleNativeChange}
              disabled={isDisabled}
              required={required}
              aria-labelledby={label ? labelDomId : undefined}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              className={clsx(
                controlClasses,
                selectStyles.size[size],
                'pr-btc-8',
                isDisabled && selectStyles.disabled,
              )}
              {...rest}
            >
              {placeholder && (
                <option value='' disabled>
                  {placeholder}
                </option>
              )}
              {renderOptions(options)}
            </select>

            <div className={selectStyles.suffixIcon}>
              {loading ? (
                <SelectSpinner size={size} />
              ) : (
                !showClear && (
                  <Icon
                    name='chevronDown'
                    category='nav'
                    size='sm'
                    aria-hidden='true'
                  />
                )
              )}
            </div>

            {showClear && (
              <button
                type='button'
                onClick={handleClear}
                onMouseDown={(e) => e.preventDefault()}
                className={selectStyles.clearButtonAbsolute}
                aria-label='Limpiar selección'
              >
                <Icon
                  name='close'
                  category='action'
                  size='xs'
                  aria-hidden='true'
                />
              </button>
            )}
          </div>
        )}

        {invalid && errorMessage && (
          <p id={errorId} className={selectStyles.errorMessage} role='alert'>
            {errorMessage}
          </p>
        )}

        {helpText && !invalid && (
          <p id={helpId} className={selectStyles.helpText}>
            {helpText}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';

export default Select;
