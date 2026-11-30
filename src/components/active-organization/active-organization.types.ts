import type { HTMLAttributes } from 'react';

export interface ActiveOrganizationProps extends HTMLAttributes<HTMLElement> {
  /** Título accesible del widget */
  label?: string;
  /** Estado de carga */
  loading?: boolean;
  /** Texto de reintento (solo informativo) */
  retryLabel?: string;
  /** organization */
  organization?: string;
  /** members */
  members?: number;
  /** companiesManaged */
  companiesManaged?: number;
}
