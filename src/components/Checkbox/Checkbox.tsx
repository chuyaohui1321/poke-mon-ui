import React, {
  forwardRef,
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from 'react';
import { cn } from '../../lib/utils';
import { CheckboxProps, CheckboxGroupProps } from '../../types';
import { Check, Minus } from 'lucide-react';

interface CheckboxContextValue {
  value?: string[];
  onChange?: (value: string[]) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const CheckboxContext = createContext<CheckboxContextValue | undefined>(undefined);

const sizeClasses = {
  sm: {
    wrapper: 'w-4 h-4',
    icon: 'w-2.5 h-2.5',
  },
  md: {
    wrapper: 'w-5 h-5',
    icon: 'w-3 h-3',
  },
  lg: {
    wrapper: 'w-6 h-6',
    icon: 'w-4 h-4',
  },
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      checked: controlledChecked,
      defaultChecked,
      onChange,
      disabled,
      size: propSize,
      indeterminate,
      value,
      id,
      ...props
    },
    ref
  ) => {
    const context = useContext(CheckboxContext);
    const inputRef = useRef<HTMLInputElement>(null);
    const size = propSize || context?.size || 'md';
    const isDisabled = disabled || context?.disabled;
    const inputId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    const sizeConfig = sizeClasses[size];

    // Determine checked state
    let isChecked: boolean;
    if (context?.value !== undefined && value !== undefined) {
      isChecked = context.value.includes(value);
    } else if (controlledChecked !== undefined) {
      isChecked = controlledChecked;
    } else {
      isChecked = defaultChecked || false;
    }

    const isIndeterminate = indeterminate || false;

    // Set indeterminate state on DOM element
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      const newChecked = e.target.checked;

      if (context?.onChange && value !== undefined) {
        const newValue = newChecked
          ? [...(context.value || []), value]
          : (context.value || []).filter((v) => v !== value);
        context.onChange(newValue);
      } else {
        onChange?.(newChecked);
      }
    };

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          isDisabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <div className="relative">
          <input
            ref={(el) => {
              // Handle both refs
              inputRef.current = el;
              if (typeof ref === 'function') {
                ref(el);
              } else if (ref) {
                ref.current = el;
              }
            }}
            type="checkbox"
            id={inputId}
            value={value}
            checked={isChecked}
            disabled={isDisabled}
            onChange={handleChange}
            className="sr-only"
            {...props}
          />

          {/* Pokeball style checkbox wrapper */}
          <div
            className={cn(
              'rounded-lg border-2 transition-all duration-200 flex items-center justify-center relative overflow-hidden',
              sizeConfig.wrapper,
              (isChecked || isIndeterminate)
                ? 'bg-pokemon-red border-pokemon-red'
                : 'bg-white border-gray-300 hover:border-pokemon-red/50'
            )}
          >
            {/* Pokeball half white */}
            {(isChecked || isIndeterminate) && (
              <div className="absolute top-1/2 left-0 right-0 h-1/2 bg-white" />
            )}

            {/* Check/Indeterminate icon */}
            {(isChecked || isIndeterminate) && (
              <div className="z-10">
                {isIndeterminate ? (
                  <Minus className={cn('text-white', sizeConfig.icon)} strokeWidth={4} />
                ) : (
                  <Check className={cn('text-white', sizeConfig.icon)} strokeWidth={3} />
                )}
              </div>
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

Checkbox.displayName = 'Checkbox';

export function CheckboxGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  disabled = false,
  direction = 'vertical',
  children,
  className,
  ...props
}: CheckboxGroupProps) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue || []);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = useCallback(
    (newValue: string[]) => {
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
    <CheckboxContext.Provider value={contextValue}>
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
    </CheckboxContext.Provider>
  );
}
