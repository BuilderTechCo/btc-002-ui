// @buildertechco/ui - Image Component
// Imagen accesible con alt obligatorio, ajuste, proporción, esquinas y caption
// Con `caption` se envuelve en <figure> con <figcaption>

import { forwardRef } from 'react';
import { clsx } from '@/lib/classnames';
import type { ImageProps } from './image.types';
import { imageStyles } from './image.styles';

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      alt,
      fit = 'cover',
      ratio = 'auto',
      radius = 'md',
      caption,
      className = '',
      ...props
    },
    ref,
  ) => {
    const img = (
      <img
        ref={ref}
        alt={alt}
        className={clsx(
          ratio === 'auto' ? imageStyles.auto : imageStyles.fill,
          imageStyles.fit[fit],
          imageStyles.radius[radius],
          className,
        )}
        {...props}
      />
    );

    const content =
      ratio === 'auto' ? (
        img
      ) : (
        <div className={clsx(imageStyles.wrapper, imageStyles.ratio[ratio])}>
          {img}
        </div>
      );

    if (caption == null) {
      return content;
    }

    return (
      <figure>
        {content}
        <figcaption className={imageStyles.caption}>{caption}</figcaption>
      </figure>
    );
  },
);

Image.displayName = 'Image';

export default Image;
