import React from 'react';
import { cn } from '@/lib/utils';
import { BadgeProps } from '@/types';
import { TYPE_COLORS } from '@/lib/utils';

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', pokemonType, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full';

    const variantStyles = {
      default: 'bg-gray-200 text-gray-800',
      primary: 'bg-pokemon-blue text-white',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      danger: 'bg-red-100 text-red-800',
      info: 'bg-blue-100 text-blue-800',
    };

    const sizeStyles = {
      xs: 'px-1.5 py-0.5 text-xs',
      sm: 'px-2 py-0.5 text-sm',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
      xl: 'px-5 py-2 text-lg',
    };

    const finalStyles = pokemonType 
      ? TYPE_COLORS[pokemonType] + ' text-white' 
      : variantStyles[variant];

    return (
      <span
        ref={ref}
        className={cn(baseStyles, finalStyles, sizeStyles[size], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
