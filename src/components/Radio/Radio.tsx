import React, { forwardRef, createContext, useContext, useState, useCallback, useMemo } from 'react';
import { cn } from '../../lib/utils';
import { RadioProps, RadioGroupProps } from '../../types';

interface RadioContextValue {
  value?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const RadioContext = createContext<RadioContextValue | undefined>(undefined);

const sizeClasses = {
  sm: {
    wrapper: 'w-4 h-4',
    dot: 'w-2 h-2',
  },
  md: {
    wrapper: 'w-5 h-5',
    dot: 'w-2.5 h-2.5',
  },
  lg: {
    wrapper: 'w-6 h-6',
    dot: 'w-3 h-3',
  },
};

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, checked, disabled, size: propSize, value, ...props }, ref) => {
    const context = useContext(RadioContext);
    const size = propSize || context?.size || 'md';
    const isDisabled = disabled || context?.disabled;
    const isChecked = context?.value !== undefined ? context?.value === value : checked;
    const id = props.id || `radio-${Math.random().toString(36).substr(2, 9)}`;
    const sizeConfig = sizeClasses[size];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      if (context?.onChange && value !== undefined) {
        context.onChange(value);
      }
    };

    return (
      <label
        htmlFor={id}
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          isDisabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            id={id}
            value={value}
            checked={isChecked}
            disabled={isDisabled}
            onChange={handleChange}
            className="sr-only"
            {...props}
          />

          {/* Pokeball style radio wrapper */}
          <div
            className={cn(
              'rounded-full border-2 transition-all duration-200 flex items-center justify-center relative overflow-hidden',
              sizeConfig.wrapper,
              isChecked ? 'border-pokemon-red' : 'border-gray-300 hover:border-pokemon-red/50'
            )}
          >
            {/* Pokeball half red/white */}
            <div className="absolute inset-0 bg-pokemon-red" />
            <div className="absolute top-1/2 left-0 right-0 h-1/2 bg-white" />

            {/* Pokeball center line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-900 transform -translate-y-1/2" />

            {/* Checked dot */}
            {isChecked && (
              <div
                className={cn(
                  'bg-pokemon-darkBlue rounded-full z-10 animate-pulse',
                  sizeConfig.dot
                )}
              />
            )}
          </div>
        </div>

        {label && (
          <span className={cn(
            'text-sm font-medium',
            isDisabled ? 'text-gray-400' : 'text-gray-900'
          )}>
            {label}
          </span>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  disabled = false,
  direction = 'vertical',
  children,
  className,
  ...props
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = useCallback(
    (newValue: string) => {
      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    },
    [controlledValue, onChange]
  );

  const contextValue = useMemo(
    () => ({
      value,
      onChange: handleChange,
      size,
      disabled,
    }),
    [value, handleChange, size, disabled]
  );

  return (
    <RadioContext.Provider value={contextValue}>
      <div
        className={cn(
          'flex',
          direction === 'vertical' ? 'flex-col gap-2' : 'flex-row gap-4 flex-wrap',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </RadioContext.Provider>
  );
}
