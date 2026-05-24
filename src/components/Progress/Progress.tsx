import React from 'react';
import { cn } from '@/lib/utils';
import { ProgressProps } from '@/types';
import { TYPE_COLORS } from '@/lib/utils';

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, variant = 'default', size = 'md', pokemonType, animated = true, showLabel = false, label, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const baseStyles = 'w-full overflow-hidden rounded-full bg-gray-200';

    const sizeStyles = {
      xs: 'h-1',
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4',
      xl: 'h-5',
    };

    const variantStyles = {
      default: 'bg-gray-600',
      primary: 'bg-pokemon-blue',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      danger: 'bg-red-500',
      info: 'bg-blue-500',
    };

    const barStyles = pokemonType 
      ? TYPE_COLORS[pokemonType] 
      : variantStyles[variant];

    const animatedClass = animated ? 'animate-pulse' : '';

    return (
      <div ref={ref} className={cn(className)} {...props}>
        <div className={cn(baseStyles, sizeStyles[size])}>
          <div
            className={cn(
              'h-full transition-all duration-300',
              barStyles,
              animatedClass
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {showLabel && (
          <div className="mt-1 text-sm text-gray-600 text-center">
            {label || `${Math.round(percentage)}%`}
          </div>
        )}
      </div>
    );
  }
);

Progress.displayName = 'Progress';

export { Progress };
