import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';
import { DrawerProps } from '../../types';

const positionClasses = {
  left: "left-0 top-0 h-full",
  right: "right-0 top-0 h-full",
  top: "top-0 left-0 w-full",
  bottom: "bottom-0 left-0 w-full",
};

const sizeClasses = {
  left: { sm: 'w-72', md: 'w-96', lg: 'w-[32rem]', xl: 'w-[40rem]', full: 'w-full' },
  right: { sm: 'w-72', md: 'w-96', lg: 'w-[32rem]', xl: 'w-[40rem]', full: 'w-full' },
  top: { sm: 'h-48', md: 'h-72', lg: 'h-96', xl: 'h-[28rem]', full: 'h-full' },
  bottom: { sm: 'h-48', md: 'h-72', lg: 'h-96', xl: 'h-[28rem]', full: 'h-full' },
};

const animationClasses = {
  left: "translate-x-[-100%] transition-transform duration-300 ease-out",
  right: "translate-x-[100%] transition-transform duration-300 ease-out",
  top: "translate-y-[-100%] transition-transform duration-300 ease-out",
  bottom: "translate-y-[100%] transition-transform duration-300 ease-out",
};

export function Drawer({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  overlayClassName,
  contentClassName,
  position = 'right',
  size = 'md',
  hideCloseButton = false,
  preventCloseOnOverlayClick = false,
}: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (!preventCloseOnOverlayClick && e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        ref={overlayRef}
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 animate-fade-in",
          overlayClassName
        )}
        onClick={handleOverlayClick}
      />

      <div
        className={cn(
          "fixed bg-white shadow-lg border-2 border-pokemon-blue/20",
          positionClasses[position],
          sizeClasses[position][size],
          animationClasses[position],
          isOpen && "translate-x-0 translate-y-0",
          className
        )}
      >
        <div className="flex items-start justify-between p-6 border-b-2 border-pokemon-blue/20 bg-gradient-to-r from-pokemon-blue/5 to-transparent">
          {(title || description) && (
            <div>
              {title && <h2 className="text-xl font-bold text-gray-800 tracking-wide">{title}</h2>}
              {description && (
                <p className="text-sm text-gray-500 mt-1">{description}</p>
              )}
            </div>
          )}
          {!hideCloseButton && (
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-pokemon-yellow focus:ring-offset-2"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>
        <div className={cn("p-6 overflow-y-auto", contentClassName)}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
