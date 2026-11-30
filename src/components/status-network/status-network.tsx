// @buildertechco/ui - StatusNetwork Component
// Indicador de estado de red/servicio accesible (ARIA role="status") con punto de color
// Paleta coherente con Toast: success/warning/error/info por estado

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { StatusNetworkProps } from './status-network.types';
import { statusNetworkStyles } from './status-network.styles';

export const StatusNetwork = forwardRef<HTMLDivElement, StatusNetworkProps>(
  (
    {
      status = 'operational',
      title,
      message,
      size = 'md',
      className = '',
      ...props
    },
    ref,
  ) => {
    const styles = statusNetworkStyles.status[status];

    return (
      <div
        ref={ref}
        role='status'
        className={clsx(statusNetworkStyles.base, className)}
        {...props}
      >
        <span
          aria-hidden='true'
          className={clsx(statusNetworkStyles.dot, styles.dot)}
        />
        <span className={statusNetworkStyles.column}>
          <span
            className={clsx(
              statusNetworkStyles.title,
              statusNetworkStyles.size[size],
            )}
          >
            {title ?? styles.defaultTitle}
          </span>
          {message && (
            <span className={statusNetworkStyles.message}>{message}</span>
          )}
        </span>
      </div>
    );
  },
);

StatusNetwork.displayName = 'StatusNetwork';

export default StatusNetwork;
