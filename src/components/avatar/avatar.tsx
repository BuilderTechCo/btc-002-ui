// @buildertechco/ui - Avatar Component
// Avatar con imagen o iniciales derivadas del nombre, tamaño y radio de esquina
// Si la imagen falla al cargar, hace fallback automático a las iniciales

'use client';

import { forwardRef, useState } from 'react';
import { clsx } from '@/lib/classnames';
import type { AvatarProps } from './avatar.types';
import { avatarStyles } from './avatar.styles';

/** Primeras letras de las dos primeras palabras, en mayúsculas */
function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.charAt(0) ?? '';
  const second = words[1]?.charAt(0) ?? '';
  return `${first}${second}`.toUpperCase();
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    { name, src, alt, size = 'md', radius = 'full', className = '', ...props },
    ref,
  ) => {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(src) && !imageFailed;
    const initials = name ? getInitials(name) : '';

    return (
      <span
        ref={ref}
        className={clsx(
          avatarStyles.base,
          avatarStyles.size[size],
          avatarStyles.radius[radius],
          className,
        )}
        {...props}
      >
        {showImage ? (
          // onError marca el fallback a iniciales; el img es decorativo aquí
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <img
            src={src}
            alt={alt ?? name}
            onError={() => setImageFailed(true)}
            className={avatarStyles.image}
          />
        ) : (
          initials
        )}
      </span>
    );
  },
);

Avatar.displayName = 'Avatar';

export default Avatar;
