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

    let isChecked: boolean;
    if (context?.value !== undefined && value !== undefined) {
      isChecked = context.value.includes(value);
    } else if (controlledChecked !== undefined) {
      isChecked = controlledChecked;
    } else {
      isChecked = defaultChecked || false;
    }

    const isIndeterminate = indeterminate || false;

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      console.log('Checkbox clicked, value:', value, 'checked:', e.target.checked);
      if (isDisabled) return;
      const newChecked = e.target.checked;

      if (context?.onChange && value !== undefined) {
        const newValue = newChecked
          ? [...(context.value || []), value]
          : (context.value || []).filter((v) => v !== value);
        console.log('Calling CheckboxGroup onChange with:', newValue);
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
          
          <div
            className={cn(
              'rounded-full border-2 transition-all duration-200 flex items-center justify-center relative overflow-hidden',
              sizeConfig.wrapper,
              (isChecked || isIndeterminate)
                ? 'border-pokemon-red bg-pokemon-red'
                : 'bg-white border-gray-300 hover:border-pokemon-red/50'
            )}
            onClick={() => {
              console.log('Checkbox wrapper clicked');
              if (!isDisabled) {
                if (context?.onChange && value !== undefined) {
                  const newChecked = !isChecked;
                  const newValue = newChecked
                    ? [...(context.value || []), value]
                    : (context.value || []).filter((v) => v !== value);
                  context.onChange(newValue);
                } else if (onChange) {
                  onChange(!isChecked);
                }
              }
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-pokemon-red" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white" />
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-900 transform -translate-y-1/2" />
            <div className="absolute rounded-full bg-white z-10" style={{ width: '40%', height: '40%', left: '30%', top: '30%' }} />
            <div className="absolute rounded-full border border-gray-900 bg-white z-20" style={{ width: '25%', height: '25%', left: '37.5%', top: '37.5%' }} />
            
            {(isChecked || isIndeterminate) && (
              <div className="z-30 flex items-center justify-center">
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
      console.log('CheckboxGroup handleChange called with:', newValue);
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
