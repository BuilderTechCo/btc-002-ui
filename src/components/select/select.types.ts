import type { Appearance } from '@/lib/types';

import type { Alignment } from '@/lib/types';

import type { Size3 } from '@/lib/types';

import type { IconCategory } from '@/lib/icon';

import type { SelectHTMLAttributes } from 'react';

/** Apariencia del campo: superficie del trigger (glosario v1.0.0 — reservado a campos de formulario) */
export type SelectAppearance = Appearance;

/** Tamaño: altura + padding + tipografía (el campo conserva la escala sm–md–lg heredada) */
export type SelectSize = Size3;

/** Categoría semántica del icono (la misma de `Icon`) */
export type SelectIconCategory = IconCategory;

/** @deprecated El posicionamiento real se resuelve en la app. */
export type SelectSide = 'top' | 'bottom';
/** @deprecated El posicionamiento real se resuelve en la app. */
export type SelectAlign = Alignment;

/** Posición canónica unificada (glosario v1.0.0). */
export type SelectPlacement = 'top' | 'bottom' | 'start' | 'center' | 'end';

/** Forma de opción compartida del glosario: value, label obligatorio, iconStart/iconEnd, className y disabled */
export interface SelectOption {
  /** Valor de la opción */
  value: string;

  /** Etiqueta visible (obligatoria) */
  label: string;

  /** Opción deshabilitada */
  disabled?: boolean;

  /** Grupo declarativo (la agrupación real se hace con `SelectGroup`) */
  group?: string;

  /** Icono al inicio de la opción (nombre del icono, no ReactNode) */
  iconStart?: string;

  /** Categoría del icono inicial */
  iconStartCategory?: SelectIconCategory;

  /** Icono al final de la opción (nombre del icono, no ReactNode) */
  iconEnd?: string;

  /** Categoría del icono final */
  iconEndCategory?: SelectIconCategory;

  /** Clase adicional aplicada a la opción en el listbox */
  className?: string;
}

/** Opciones agrupadas */
export interface SelectGroup {
  /** Etiqueta del grupo */
  label: string;

  /** Opciones del grupo */
  options: SelectOption[];
}

interface SelectBaseProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size' | 'onChange' | 'value' | 'defaultValue' | 'multiple'
> {
  /** Opciones (array plano o agrupadas) */
  options: SelectOption[] | SelectGroup[];

  /** Placeholder cuando no hay selección */
  placeholder?: string;

  /** Permitir múltiples selecciones */
  multiple?: boolean;

  /** Permitir limpiar selección */
  clearable?: boolean;

  /** Mostrar búsqueda/filtrado */
  searchable?: boolean;

  /** Texto cuando no hay resultados */
  noResultsText?: string;

  /** Tamaño (default: "md") */
  size?: SelectSize;

  /** Posición canónica (metadata para el consumidor) */
  placement?: SelectPlacement;

  /** @deprecated Usa `placement`. */
  side?: SelectSide;
  /** @deprecated Reservado. */
  align?: SelectAlign;

  /** Apariencia de la superficie del trigger (default: "default") */
  appearance?: SelectAppearance;

  /** Estado de validación inválido (glosario: `invalid`, no `error`) */
  invalid?: boolean;

  /** Mensaje de error (se anuncia con role="alert" y se asocia vía aria-describedby) */
  errorMessage?: string;

  /** Label visible para accesibilidad */
  label?: string;

  /** ID del label asociado (por defecto se genera) */
  labelId?: string;

  /** Descripción de ayuda */
  helpText?: string;

  /** Deshabilitado */
  disabled?: boolean;

  /** Estado de carga (deshabilita la interacción) */
  loading?: boolean;

  /** Nombre del campo (para formularios) */
  name?: string;

  /** Requerido */
  required?: boolean;
}

export interface SingleSelectProps extends SelectBaseProps {
  multiple?: false;

  /** Valor controlado */
  value?: string;

  /** Valor por defecto (no controlado) */
  defaultValue?: string;

  /** Callback al cambiar: recibe el valor (regla de callbacks del glosario) */
  onChange?: (value: string) => void;
}

export interface MultipleSelectProps extends SelectBaseProps {
  multiple: true;

  /** Valores controlados */
  value?: string[];

  /** Valores por defecto (no controlado) */
  defaultValue?: string[];

  /** Callback al cambiar: recibe los valores (regla de callbacks del glosario) */
  onChange?: (values: string[]) => void;
}

export type SelectProps = SingleSelectProps | MultipleSelectProps;
