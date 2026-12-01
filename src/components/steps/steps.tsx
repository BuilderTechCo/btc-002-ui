// @buildertechco/ui - Steps Component
// Indicador de progreso para flujos multi-paso: completado (check), actual (aria-current="step") y pendiente
// Orientación horizontal/vertical y pasos completados navegables con `clickable`

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import { Icon } from '@/lib/icon';
import type { StepsProps, StepItem, StepState } from './steps.types';
import { stepsStyles } from './steps.styles';

export const Steps = forwardRef<HTMLElement, StepsProps>(
  (
    {
      steps,
      current = 0,
      orientation = 'horizontal',
      clickable = false,
      onStepClick,
      className = '',
      'aria-label': ariaLabel = 'Pasos',
      ...props
    },
    ref,
  ) => {
    const isVertical = orientation === 'vertical';
    const lastIndex = steps.length - 1;

    function renderStepElement(
      state: StepState,
      index: number,
      label: string,
      description: string | undefined,
    ) {
      const indicator = (
        <span
          aria-hidden='true'
          className={clsx(
            stepsStyles.indicator.base,
            stepsStyles.indicator.state[state],
          )}
        >
          {state === 'completed' ? (
            <Icon name='check' category='action' size='xs' aria-hidden='true' />
          ) : (
            index + 1
          )}
        </span>
      );

      const labels = (
        <span className='flex flex-col gap-btc-1'>
          <span className={stepsStyles.label[state]}>{label}</span>
          {description && (
            <span className={stepsStyles.description}>{description}</span>
          )}
        </span>
      );

      if (clickable && index < current) {
        return (
          <button
            type='button'
            aria-label={`Ir al paso ${index + 1}: ${label}`}
            onClick={() => onStepClick?.(index)}
            className={clsx(stepsStyles.step, stepsStyles.button)}
          >
            {indicator}
            {labels}
          </button>
        );
      }

      return (
        <span className={stepsStyles.step}>
          {indicator}
          {labels}
        </span>
      );
    }

    return (
      <nav ref={ref} aria-label={ariaLabel} className={className} {...props}>
        <ol
          className={
            isVertical ? stepsStyles.list.vertical : stepsStyles.list.horizontal
          }
        >
          {steps.map((step: StepItem, index: number) => {
            const state: StepState =
              index < current
                ? 'completed'
                : index === current
                  ? 'current'
                  : 'pending';
            return (
              <li
                key={`${step.label}-${index}`}
                aria-current={state === 'current' ? 'step' : undefined}
                className={clsx(
                  stepsStyles.item.base,
                  isVertical
                    ? stepsStyles.item.vertical
                    : stepsStyles.item.horizontal,
                )}
              >
                {renderStepElement(state, index, step.label, step.description)}
                {index < lastIndex && (
                  <span
                    aria-hidden='true'
                    className={
                      isVertical
                        ? stepsStyles.connector.vertical
                        : stepsStyles.connector.horizontal
                    }
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);

Steps.displayName = 'Steps';

export default Steps;
