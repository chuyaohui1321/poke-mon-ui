import React from 'react';
import { cn } from '@/lib/utils';
import { AvatarProps } from '@/types';
import { TYPE_COLORS } from '@/lib/utils';

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size = 'md', src, fallback, pokemonType, ...props }, ref) => {
    const sizeStyles = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-14 h-14 text-xl',
      xl: 'w-20 h-20 text-2xl',
    };

    const baseStyles = 'inline-flex items-center justify-center rounded-full font-semibold text-white';

    const getBackgroundColor = () => {
      if (pokemonType) {
        return '';
      }
      return 'bg-pokemon-blue';
    };

    const getInitials = (name: string) => {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    };

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          sizeStyles[size],
          pokemonType ? TYPE_COLORS[pokemonType] : getBackgroundColor(),
          className
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt="avatar"
            className="w-full h-full rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent && fallback) {
                const fallbackSpan = document.createElement('span');
                fallbackSpan.textContent = getInitials(fallback);
                parent.appendChild(fallbackSpan);
              }
            }}
          />
        ) : fallback ? (
          getInitials(fallback)
        ) : (
          <svg className="w-1/2 h-1/2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export { Avatar };
