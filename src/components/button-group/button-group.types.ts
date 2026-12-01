import type { Orientation } from '@/lib/types';

import type { HTMLAttributes } from 'react';

/** Orientación del grupo */
export type ButtonGroupOrientation = Orientation;

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Orientación del grupo (default: "horizontal") */
  orientation?: ButtonGroupOrientation;
}
