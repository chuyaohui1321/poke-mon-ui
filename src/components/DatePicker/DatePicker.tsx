import React, { useState, useEffect, useRef } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isBefore,
  isAfter,
  isWithinInterval,
} from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { DatePickerProps } from '@/types';

const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(
  ({
    className,
    value,
    onChange,
    placeholder = 'Select a date',
    disabled = false,
    minDate,
    maxDate,
    label,
    helperText,
    error,
    ...props
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(value || new Date());
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (value) {
        setCurrentMonth(value);
      }
    }, [value]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const daysInMonth = eachDayOfInterval({
      start: startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 }),
      end: endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 }),
    });

    const isDateDisabled = (date: Date) => {
      if (minDate && isBefore(date, minDate)) return true;
      if (maxDate && isAfter(date, maxDate)) return true;
      return false;
    };

    const handleDateClick = (date: Date) => {
      if (isDateDisabled(date)) return;
      onChange?.(date);
      setIsOpen(false);
    };

    const weekDays = ['一', '二', '三', '四', '五', '六', '日'];

    return (
      <div ref={containerRef} className={cn('relative', className)} {...props}>
        {label && (
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {label}
          </label>
        )}
        
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            'w-full px-4 py-3 text-left border-2 rounded-xl transition-all duration-200 flex items-center justify-between',
            disabled
              ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
              : error
              ? 'border-red-500 bg-white hover:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-200'
              : 'border-pokemon-blue bg-white hover:border-pokemon-darkBlue focus:outline-none focus:ring-2 focus:ring-pokemon-yellow focus:border-pokemon-darkBlue shadow-sm'
          )}
        >
          <span className={cn(
            'text-sm',
            !value && 'text-gray-400'
          )}>
            {value ? format(value, 'yyyy年MM月dd日', { locale: zhCN }) : placeholder}
          </span>
          <svg
            className={cn(
              'w-5 h-5 transition-transform duration-200',
              isOpen && 'rotate-180',
              error ? 'text-red-500' : 'text-pokemon-blue'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
        
        {(helperText || error) && (
          <p className={cn(
            'mt-2 text-sm',
            error ? 'text-red-500' : 'text-gray-500'
          )}>
            {error || helperText}
          </p>
        )}
        
        {isOpen && (
          <div className="absolute z-50 mt-2 w-full min-w-[300px] bg-white rounded-xl border-2 border-pokemon-yellow shadow-xl animate-fade-in">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="p-2 hover:bg-pokemon-yellow/20 rounded-lg transition-colors text-pokemon-blue"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <h3 className="text-lg font-semibold text-pokemon-blue">
                  {format(currentMonth, 'yyyy年MM月', { locale: zhCN })}
                </h3>
                
                <button
                  type="button"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="p-2 hover:bg-pokemon-yellow/20 rounded-lg transition-colors text-pokemon-blue"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-center text-sm font-semibold text-gray-600 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {daysInMonth.map((date, index) => {
                  const isSelected = value && isSameDay(date, value);
                  const isDisabled = isDateDisabled(date);
                  const isCurrentMonth = isSameMonth(date, currentMonth);
                  
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleDateClick(date)}
                      disabled={isDisabled}
                      className={cn(
                        'h-10 w-10 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center',
                        isSelected
                          ? 'bg-gradient-to-r from-pokemon-blue to-pokemon-darkBlue text-white shadow-lg'
                          : isDisabled
                          ? 'text-gray-300 cursor-not-allowed'
                          : isCurrentMonth
                          ? 'text-gray-700 hover:bg-pokemon-yellow/30 hover:text-pokemon-blue'
                          : 'text-gray-300 hover:bg-gray-100'
                      )}
                    >
                      {format(date, 'd')}
                    </button>
                  );
                })}
              </div>
              
              {(minDate || maxDate) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => onChange?.(null)}
                      className="px-4 py-2 text-sm font-medium text-pokemon-blue hover:bg-pokemon-yellow/20 rounded-lg transition-colors"
                    >
                      清除
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChange?.(new Date());
                        setIsOpen(false);
                      }}
                      className="px-4 py-2 text-sm font-medium bg-pokemon-blue text-white hover:bg-pokemon-darkBlue rounded-lg transition-colors"
                    >
                      今天
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';

export { DatePicker };
