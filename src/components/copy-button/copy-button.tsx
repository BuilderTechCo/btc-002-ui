// @buildertechco/ui - CopyButton Component
// Botón para copiar al portapapeles con feedback visual.
// Glosario v1.0.0: `emphasis` (variant), `icon` (leftIcon), `label` (aria-label).

import { forwardRef, useState } from 'react';
import { clsx } from '@/lib/classnames';
import { Button } from '../button';
import type { CopyButtonProps } from './copy-button.types';
import { copyButtonStyles } from './copy-button.styles';

const DEFAULT_LABEL = 'Copiar al portapapeles';

export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      text,
      label,
      successText = '¡Copiado!',
      icon = 'copy',
      successIcon = 'check',
      feedbackDuration = 2000,
      emphasis = 'quiet',
      size = 'md',
      onCopy,
      className = '',
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        onCopy?.(true);
        setTimeout(() => setCopied(false), feedbackDuration);
      } catch {
        onCopy?.(false);
      }
    }

    // Nombre accesible estable (acción, no estado); el texto visible sí cambia.
    const accessibleLabel = label ?? DEFAULT_LABEL;
    // Texto visible por defecto: children o `label` (glosario: sin `defaultText`).
    const visibleText = children ?? label ?? 'Copiar';

    return (
      <Button
        ref={ref}
        type='button'
        emphasis={emphasis}
        size={size}
        iconStart={copied ? successIcon : icon}
        iconStartCategory='action'
        disabled={disabled || copied}
        aria-label={accessibleLabel}
        className={clsx(
          copyButtonStyles.base,
          copyButtonStyles.state(copied),
          className,
        )}
        onClick={() => {
          void handleCopy();
        }}
        {...props}
      >
        {copied ? successText : visibleText}
      </Button>
    );
  },
);

CopyButton.displayName = 'CopyButton';

export default CopyButton;
