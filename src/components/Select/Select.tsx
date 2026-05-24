import React, {
  forwardRef,
  useState,
  useCallback,
  useRef,
  useEffect,
} from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SelectProps } from '../../types';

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

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      value: controlledValue,
      defaultValue,
      onChange,
      options,
      placeholder = 'Select an option',
      label,
      helperText,
      error,
      disabled = false,
      size = 'md',
      variant = 'default',
      searchable = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

    const value = controlledValue !== undefined ? controlledValue : internalValue;
    const selectedOption = options.find((o) => o.value === value);

    // Filter options based on search query
    const filteredOptions = searchable
      ? options.filter((option) =>
          option.label.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : options;

    const handleSelect = useCallback(
      (selectedValue: string) => {
        if (!disabled) {
          if (controlledValue === undefined) {
            setInternalValue(selectedValue);
          }
          onChange?.(selectedValue);
          setIsOpen(false);
          setSearchQuery('');
        }
      },
      [onChange, disabled, controlledValue]
    );

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          setSearchQuery('');
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
        if (disabled) return;

        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsOpen(!isOpen);
        } else if (e.key === 'Escape') {
          setIsOpen(false);
          setSearchQuery('');
        }
      },
      [isOpen, disabled]
    );

    return (
      <div className={cn('w-full', className)} ref={ref} {...props}>
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-bold text-pokemon-darkBlue mb-1.5"
          >
            {label}
          </label>
        )}

        <div className="relative" ref={containerRef}>
          <button
            id={selectId}
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            className={cn(
              'w-full flex items-center justify-between rounded-lg transition-all duration-200',
              'text-left',
              'focus:outline-none',
              'disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed',
              error && '!border-pokemon-red focus:!border-pokemon-red focus:!ring-pokemon-red/20',
              variantClasses[variant],
              sizeClasses[size]
            )}
          >
            <span className={cn(!selectedOption && 'text-gray-400')}>
              {selectedOption?.label || placeholder}
            </span>
            <ChevronDown
              className={cn('w-4 h-4 text-gray-500 transition-transform duration-200', isOpen && 'rotate-180')}
            />
          </button>

          {/* Dropdown menu */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg overflow-hidden animate-slide-in-up">
              {/* Search input */}
              {searchable && (
                <div className="p-2 border-b border-gray-100">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-pokemon-blue"
                      autoFocus
                    />
                  </div>
                </div>
              )}

              {/* Options list */}
              <ul
                className="max-h-60 overflow-y-auto"
                role="listbox"
                aria-labelledby={selectId}
              >
                {filteredOptions.length === 0 ? (
                  <li className="px-4 py-3 text-sm text-gray-500 text-center">
                    No options found
                  </li>
                ) : (
                  filteredOptions.map((option) => (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={option.value === value}
                      onClick={() => !option.disabled && handleSelect(option.value)}
                      className={cn(
                        'px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center justify-between',
                        option.value === value
                          ? 'bg-pokemon-yellow/20 text-pokemon-darkBlue font-medium'
                          : 'text-gray-900 hover:bg-gray-50',
                        option.disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent'
                      )}
                    >
                      <span>{option.label}</span>
                      {option.value === value && (
                        <Check className="w-4 h-4 text-pokemon-blue" />
                      )}
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Helper text or error message */}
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

Select.displayName = 'Select';
