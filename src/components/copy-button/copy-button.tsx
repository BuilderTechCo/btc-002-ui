// @buildertechco/ui - CopyButton Component
// Botón para copiar al portapapeles con feedback visual.
// Glosario v1.0.0: `emphasis` (variant), `icon` (leftIcon), `label` (aria-label).

'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';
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
      errorText = '¡Error al copiar!',
      errorIcon = 'close',
      errorDuration = 3000,
      emphasis = 'quiet',
      size = 'md',
      onCopy,
      onError,
      className = '',
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const [copied, setCopied] = useState(false);
    const [hasError, setHasError] = useState(false);
    const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (resetTimer.current) clearTimeout(resetTimer.current);
      };
    }, []);

    function scheduleReset(duration: number) {
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => {
        setCopied(false);
        setHasError(false);
      }, duration);
    }

    async function handleCopy() {
      try {
        await navigator.clipboard.writeText(text);
        setHasError(false);
        setCopied(true);
        onCopy?.(true);
        scheduleReset(feedbackDuration);
      } catch (error) {
        setCopied(false);
        setHasError(true);
        onError?.(error instanceof Error ? error : new Error(String(error)));
        onCopy?.(false);
        scheduleReset(errorDuration);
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
        iconStart={copied ? successIcon : hasError ? errorIcon : icon}
        iconStartCategory='action'
        disabled={disabled || copied}
        aria-label={accessibleLabel}
        className={clsx(
          copyButtonStyles.base,
          copyButtonStyles.state(
            copied ? 'copied' : hasError ? 'error' : 'idle',
          ),
          className,
        )}
        onClick={() => {
          void handleCopy();
        }}
        {...props}
      >
        {copied ? successText : hasError ? errorText : visibleText}
      </Button>
    );
  },
);

CopyButton.displayName = 'CopyButton';

export default CopyButton;
