import React from 'react';
import { cn } from '@/lib/utils';
import { SpinnerProps } from '@/types';
import { TYPE_COLORS, TYPE_COLOR_HEX } from '@/lib/utils';

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, variant = 'default', size = 'md', color, pokemonType, ...props }, ref) => {
    const sizeStyles = {
      xs: 'w-3 h-3',
      sm: 'w-4 h-4',
      md: 'w-6 h-6',
      lg: 'w-8 h-8',
      xl: 'w-10 h-10',
    };

    const getSpinnerColor = () => {
      if (color) return color;
      if (pokemonType) return TYPE_COLOR_HEX[pokemonType];
      return '#3B4CCA';
    };

    if (variant === 'pokemon') {
      const spinnerColor = getSpinnerColor();
      return (
        <div
          ref={ref}
          className={cn('relative animate-spin', sizeStyles[size], className)}
          {...props}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              borderWidth: '3px',
              borderStyle: 'solid',
              borderColor: `${spinnerColor} transparent ${spinnerColor} transparent`,
            }}
          />
        </div>
      );
    }

    const getColorClass = () => {
      if (pokemonType) {
        return TYPE_COLORS[pokemonType].replace('bg-', 'text-');
      }
      return 'text-pokemon-blue';
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-block animate-spin',
          sizeStyles[size],
          getColorClass(),
          className
        )}
        {...props}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';

export { Spinner };
