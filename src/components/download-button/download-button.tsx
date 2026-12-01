// @buildertechco/ui - DownloadButton Component
// Enlace de descarga con apariencia de botón: reutiliza el mapa de emphasis y tamaños de Button
// Emphasis: strong (antes primary), outline, quiet (antes ghost) | tone="brand" interno
// Icono download por defecto (category "action", nombre válido en icon.types.ts)

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { DownloadButtonProps } from './download-button.types';
import { downloadButtonStyles } from './download-button.styles';

export const DownloadButton = forwardRef<
  HTMLAnchorElement,
  DownloadButtonProps
>(
  (
    {
      href,
      download,
      emphasis = 'outline',
      size = 'md',
      iconStart,
      iconEnd,
      fullWidth = false,
      className = '',
      children,
      ...props
    },
    ref,
  ) => {
    // download=true → atributo vacío (nombre original del recurso)
    const downloadAttr =
      download === false
        ? undefined
        : download === true || download === undefined
          ? ''
          : download;

    // Si se aporta iconStart no se añade el icono de descarga al final
    const iconEndName = iconEnd ?? (iconStart ? undefined : 'download');

    return (
      <a
        ref={ref}
        href={href}
        download={downloadAttr}
        className={clsx(
          downloadButtonStyles.base,
          downloadButtonStyles.emphasis[emphasis],
          downloadButtonStyles.size[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        {iconStart && (
          <Icon
            name={iconStart}
            category='action'
            size={downloadButtonStyles.iconSize[size]}
            aria-hidden='true'
          />
        )}

        {children}

        {iconEndName && (
          <Icon
            name={iconEndName}
            category='action'
            size={downloadButtonStyles.iconSize[size]}
            aria-hidden='true'
          />
        )}
      </a>
    );
  },
);

DownloadButton.displayName = 'DownloadButton';

export default DownloadButton;
