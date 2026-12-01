// @buildertechco/ui - Skeleton Component
// Placeholder animado para carga de contenido.
// kind (glosario v1.0.0): text, circle, rect, card, table-row

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { SkeletonProps } from './skeleton.types';
import { skeletonStyles } from './skeleton.styles';

const defaultCircleWidth = 40;

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      kind,
      variant,
      width,
      height,
      lines = 1,
      animated = true,
      className = '',
      ...props
    },
    ref,
  ) => {
    const resolvedKind = variant ?? kind ?? 'text';
    const resolvedWidth =
      width ?? (resolvedKind === 'circle' ? defaultCircleWidth : '100%');
    const widthStyle =
      typeof resolvedWidth === 'number' ? `${resolvedWidth}px` : resolvedWidth;

    if (resolvedKind === 'text' && lines > 1) {
      return (
        <div
          ref={ref}
          className={clsx(skeletonStyles.linesWrapper, className)}
          {...props}
        >
          {Array.from({ length: lines }).map((_, index) => (
            <div
              key={index}
              className={clsx(
                skeletonStyles.base,
                animated && skeletonStyles.animated,
                skeletonStyles.kind.text,
                index === lines - 1 ? skeletonStyles.lastLine : 'w-full',
              )}
              style={{
                width: index === lines - 1 ? undefined : widthStyle,
                height: height ?? undefined,
              }}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={clsx(
          skeletonStyles.base,
          animated && skeletonStyles.animated,
          skeletonStyles.kind[resolvedKind],
          className,
        )}
        style={{
          width: widthStyle,
          height: typeof height === 'number' ? `${height}px` : height,
        }}
        {...props}
      />
    );
  },
);

Skeleton.displayName = 'Skeleton';

export default Skeleton;
