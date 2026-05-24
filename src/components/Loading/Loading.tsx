import React from 'react';
import { cn } from '@/lib/utils';
import { LoadingProps } from '@/types';
import { Spinner } from '../Spinner';

const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  ({ className, text = '加载中...', showText = true, spinnerProps, fullScreen = false, ...props }, ref) => {
    const containerStyles = fullScreen
      ? 'fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50'
      : 'flex flex-col items-center justify-center';

    return (
      <div
        ref={ref}
        className={cn(containerStyles, className)}
        {...props}
      >
        <Spinner {...spinnerProps} size={fullScreen ? 'xl' : 'md'} />
        {showText && (
          <p className="mt-3 text-gray-600 font-medium">
            {text}
          </p>
        )}
      </div>
    );
  }
);

Loading.displayName = 'Loading';

export { Loading };
