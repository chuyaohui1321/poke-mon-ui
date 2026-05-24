import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { PopoverProps } from '../../types';

const positionClasses = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
  left: "right-full top-1/2 -translate-y-1/2 mr-3",
  right: "left-full top-1/2 -translate-y-1/2 ml-3",
};

export function Popover({
  trigger,
  content,
  position = 'bottom',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
  contentClassName,
  disabled,
}: PopoverProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;
  const popoverRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    if (disabled) return;
    const newOpen = !isOpen;
    setInternalOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setInternalOpen(false);
        onOpenChange?.(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onOpenChange]);

  return (
    <div ref={popoverRef} className={cn("relative inline-block", className)}>
      <div onClick={handleToggle} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            "absolute z-50 bg-white border-2 border-pokemon-blue/20 rounded-xl shadow-lg p-4 animate-slide-in-up duration-200",
            positionClasses[position],
            contentClassName
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
