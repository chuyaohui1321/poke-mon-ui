import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { SwitchProps } from '../../types';

const sizeClasses = {
  sm: {
    track: 'w-9 h-5',
    thumb: 'w-4 h-4',
    thumbPosition: 'left-0.5 top-0.5',
    thumbTranslate: 'translate-x-4',
  },
  md: {
    track: 'w-11 h-6',
    thumb: 'w-5 h-5',
    thumbPosition: 'left-0.5 top-0.5',
    thumbTranslate: 'translate-x-5',
  },
  lg: {
    track: 'w-14 h-8',
    thumb: 'w-6 h-6',
    thumbPosition: 'left-1 top-1',
    thumbTranslate: 'translate-x-6',
  },
};

export function Switch({
  className,
  label,
  checked: controlledChecked,
  disabled,
  onChange,
  defaultChecked,
  id,
  size = 'md',
  labelPosition = 'right',
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked || false);
  const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

  const checked = controlledChecked !== undefined ? controlledChecked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const newChecked = e.target.checked;

    if (controlledChecked === undefined) {
      setInternalChecked(newChecked);
    }

    onChange?.(e);
  };

  const sizeConfig = sizeClasses[size];

  return (
    <div className="flex items-center gap-3">
      {label && labelPosition === 'left' && (
        <label
          htmlFor={switchId}
          className={cn(
            'text-sm font-medium text-gray-900 cursor-pointer',
            disabled && 'cursor-not-allowed text-gray-400'
          )}
        >
          {label}
        </label>
      )}

      <label
        htmlFor={switchId}
        className={cn(
          'relative inline-flex items-center cursor-pointer',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <input
          type="checkbox"
          id={switchId}
          className="sr-only"
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          {...props}
        />

        {/* Track - Pokeball style */}
        <div
          className={cn(
            'rounded-full transition-all duration-300 ease-in-out overflow-hidden relative',
            sizeConfig.track,
            checked ? 'bg-pokemon-red' : 'bg-gray-200'
          )}
        >
          {/* Pokeball center line */}
          <div className="absolute top-1/2 left-0 right-0 h-1/2 bg-white transform -translate-y-1/2 transition-colors duration-300" />
          {/* Pokeball center button */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full border border-gray-300 z-10" />
        </div>

        {/* Thumb */}
        <div
          className={cn(
            'absolute bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out z-20 flex items-center justify-center',
            sizeConfig.thumb,
            sizeConfig.thumbPosition,
            checked ? sizeConfig.thumbTranslate : 'translate-x-0'
          )}
        >
          {/* Pokeball button detail */}
          <div className="w-1 h-1 md:w-1.5 md:h-1.5 border border-gray-300 rounded-full" />
        </div>
      </label>

      {label && labelPosition === 'right' && (
        <label
          htmlFor={switchId}
          className={cn(
            'text-sm font-medium text-gray-900 cursor-pointer',
            disabled && 'cursor-not-allowed text-gray-400'
          )}
        >
          {label}
        </label>
      )}
    </div>
  );
}
