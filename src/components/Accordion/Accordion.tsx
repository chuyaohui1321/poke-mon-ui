import React, { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';
import { AccordionProps, AccordionItemProps, AccordionTriggerProps, AccordionContentProps } from '@/types';

interface AccordionContextValue {
  type: 'single' | 'multiple';
  value: string | string[];
  setValue: (value: string | string[]) => void;
}

const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);

const useAccordionContext = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion components must be used within an Accordion provider');
  }
  return context;
};

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, type = 'single', defaultValue, value, onValueChange, children, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState<string | string[]>(
      defaultValue || (type === 'multiple' ? [] : '')
    );
    
    const currentValue = value !== undefined ? value : internalValue;
    
    const handleValueChange = (newValue: string | string[]) => {
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <AccordionContext.Provider value={{ type, value: currentValue, setValue: handleValueChange }}>
        <div ref={ref} className={cn('w-full space-y-2', className)} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);

Accordion.displayName = 'Accordion';

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
  toggle: () => void;
}

const AccordionItemContext = createContext<AccordionItemContextValue | undefined>(undefined);

const useAccordionItemContext = () => {
  const context = useContext(AccordionItemContext);
  if (!context) {
    throw new Error('AccordionItem components must be used within an AccordionItem');
  }
  return context;
};

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, children, ...props }, ref) => {
    const { type, value: accordionValue, setValue } = useAccordionContext();
    
    const isOpen = type === 'multiple'
      ? Array.isArray(accordionValue) && accordionValue.includes(value)
      : accordionValue === value;
    
    const toggle = () => {
      if (type === 'multiple') {
        const currentValues = Array.isArray(accordionValue) ? [...accordionValue] : [];
        const newValue = currentValues.includes(value)
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value];
        setValue(newValue);
      } else {
        setValue(isOpen ? '' : value);
      }
    };

    return (
      <AccordionItemContext.Provider value={{ value, isOpen, toggle }}>
        <div
          ref={ref}
          className={cn(
            'border-2 border-gray-200 rounded-xl overflow-hidden bg-white',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    );
  }
);

AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen, toggle } = useAccordionItemContext();

    return (
      <button
        ref={ref}
        type="button"
        onClick={toggle}
        className={cn(
          'w-full px-6 py-4 flex items-center justify-between font-semibold text-left transition-all duration-200',
          'bg-gradient-to-r from-pokemon-yellow/10 to-pokemon-blue/10',
          'hover:from-pokemon-yellow/20 hover:to-pokemon-blue/20',
          'focus:outline-none focus:ring-2 focus:ring-pokemon-blue focus:ring-inset',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <svg
          className={cn(
            'w-5 h-5 text-pokemon-blue transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    );
  }
);

AccordionTrigger.displayName = 'AccordionTrigger';

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen } = useAccordionItemContext();

    return (
      <div
        ref={ref}
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96' : 'max-h-0',
          className
        )}
        {...props}
      >
        <div className="px-6 py-4 bg-white">
          {children}
        </div>
      </div>
    );
  }
);

AccordionContent.displayName = 'AccordionContent';

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
