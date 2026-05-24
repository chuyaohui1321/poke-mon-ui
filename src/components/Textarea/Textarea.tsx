import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { TextareaProps } from '../../types';

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-2.5 text-lg',
};

const variantClasses = {
  default: 'border-2 border-gray-300 bg-white focus:border-pokemon-blue focus:ring-2 focus:ring-pokemon-yellow/20',
  outline: 'border-2 border-pokemon-blue bg-transparent focus:border-pokemon-darkBlue focus:ring-2 focus:ring-pokemon-yellow/20',
  filled: 'border-2 border-transparent bg-gray-100 focus:bg-white focus:border-pokemon-blue focus:ring-2 focus:ring-pokemon-yellow/20',
};

const resizeClasses = {
  none: 'resize-none',
  both: 'resize',
  horizontal: 'resize-x',
  vertical: 'resize-y',
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      disabled = false,
      size = 'md',
      variant = 'default',
      label,
      helperText,
      error,
      id,
      resize = 'vertical',
      ...props
    },
    ref
  ) => {
    const textareaId = id || crypto.randomUUID();

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-bold text-pokemon-darkBlue mb-1.5"
          >
            {label}
          </label>
        )}

        <textarea
          id={textareaId}
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full rounded-lg transition-all duration-200',
            'text-gray-900 placeholder-gray-400',
            'focus:outline-none',
            'disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed',
            error && '!border-pokemon-red focus:!border-pokemon-red focus:!ring-pokemon-red/20',
            variantClasses[variant],
            sizeClasses[size],
            resizeClasses[resize],
            'min-h-[80px]',
            className
          )}
          {...props}
        />

        {(helperText || error) && (
          <p
            className={cn(
              'mt-1.5 text-sm',
              error ? 'text-pokemon-red font-medium' : 'text-gray-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
