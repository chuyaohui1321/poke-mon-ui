import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { InputProps } from '../../types';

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

export const Input = forwardRef<HTMLInputElement, InputProps>(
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
      prefixIcon,
      suffixIcon,
      ...props
    },
    ref
  ) => {
    const inputId = id || crypto.randomUUID();

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-bold text-pokemon-darkBlue mb-1.5"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {prefixIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {prefixIcon}
            </div>
          )}

          <input
            id={inputId}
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
              prefixIcon && 'pl-10',
              suffixIcon && 'pr-10',
              className
            )}
            {...props}
          />

          {suffixIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {suffixIcon}
            </div>
          )}
        </div>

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

Input.displayName = 'Input';
