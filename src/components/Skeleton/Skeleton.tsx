import React from 'react';
import { cn } from '@/lib/utils';
import { SkeletonProps } from '@/types';

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'text', width, height, count = 1, animated = true, ...props }, ref) => {
    const baseStyles = 'bg-gray-200 rounded';

    const variantStyles = {
      text: 'h-4',
      circle: 'rounded-full',
      rectangle: '',
      card: 'rounded-xl',
    };

    const animatedClass = animated ? 'animate-pulse' : '';

    const getSizeStyles = () => {
      const styles: React.CSSProperties = {};
      if (width !== undefined) {
        styles.width = typeof width === 'number' ? `${width}px` : width;
      }
      if (height !== undefined) {
        styles.height = typeof height === 'number' ? `${height}px` : height;
      }
      return styles;
    };

    const renderSkeleton = (index: number) => (
      <div
        key={index}
        ref={index === 0 ? ref : null}
        className={cn(
          baseStyles,
          variantStyles[variant],
          animatedClass,
          variant === 'text' && 'w-full',
          variant === 'circle' && !width && !height && 'w-10 h-10',
          variant === 'rectangle' && !width && !height && 'w-full h-32',
          variant === 'card' && !width && !height && 'w-full h-48',
          className
        )}
        style={getSizeStyles()}
        {...props}
      />
    );

    if (count > 1) {
      return (
        <div className="flex flex-col gap-2">
          {Array.from({ length: count }, (_, i) => renderSkeleton(i))}
        </div>
      );
    }

    return renderSkeleton(0);
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton };
