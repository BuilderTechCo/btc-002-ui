// @buildertechco/ui - Alert Component
// Alerta en línea accesible (ARIA role="alert" para warning/danger, role="status" para el resto)
// Paleta coherente con Toast: bg-btc-*-bg, border-btc-*/20, icono y texto por tone

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { AlertProps } from './alert.types';
import { alertStyles } from './alert.styles';

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      tone = 'neutral',
      title,
      children,
      dismissible = false,
      onDismiss,
      dismissLabel = 'Cerrar alerta',
      action,
      className = '',
      ...props
    },
    ref,
  ) => {
    const styles = alertStyles.tone[tone];

    return (
      <div
        ref={ref}
        role={styles.role}
        className={clsx(alertStyles.base, styles.bg, styles.border, className)}
        {...props}
      >
        <Icon
          name={styles.icon}
          category='status'
          size='sm'
          aria-hidden='true'
          className={clsx(alertStyles.icon, styles.iconColor)}
        />

        <div className={alertStyles.content}>
          {title && <p className={alertStyles.title}>{title}</p>}
          {children && <div className={alertStyles.body}>{children}</div>}
          {action && (
            <button
              type='button'
              onClick={action.onClick}
              className={alertStyles.action}
            >
              {action.label}
            </button>
          )}
        </div>

        {dismissible && (
          <button
            type='button'
            onClick={() => onDismiss?.()}
            className={alertStyles.dismiss}
            aria-label={dismissLabel}
          >
            <Icon name='close' category='action' size='xs' aria-hidden='true' />
          </button>
        )}
      </div>
    );
  },
);

Alert.displayName = 'Alert';

export default Alert;
