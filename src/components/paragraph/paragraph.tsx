// @buildertechco/ui - Paragraph Component
// Párrafo de texto con tamaño tipográfico, tono secundario y alineación
// Los tokens de tamaño incluyen el interlineado correspondiente

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { ParagraphProps } from './paragraph.types';
import { paragraphStyles } from './paragraph.styles';

export const Paragraph = forwardRef<HTMLParagraphElement, ParagraphProps>(
  ({ size = 'body', muted = false, align, className = '', ...props }, ref) => (
    <p
      ref={ref}
      className={clsx(
        paragraphStyles.size[size],
        muted ? paragraphStyles.color.secondary : paragraphStyles.color.primary,
        align && paragraphStyles.align[align],
        className,
      )}
      {...props}
    />
  ),
);

Paragraph.displayName = 'Paragraph';

export default Paragraph;
