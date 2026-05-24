import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/utils";
import { ModalProps } from "../../types";

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  className,
  size = "md",
  hideCloseButton = false,
  preventCloseOnOverlayClick = false,
  overlayClassName,
  contentClassName,
  ...props
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-full mx-4",
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      dialogRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (!preventCloseOnOverlayClick && e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        ref={overlayRef}
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in duration-200",
          overlayClassName
        )}
        onClick={handleOverlayClick}
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
        className={cn(
          "relative bg-white rounded-2xl shadow-lg w-full max-h-[90vh] overflow-hidden animate-slide-in-up duration-300 border-2 border-pokemon-red/20",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between p-6 border-b-2 border-pokemon-red/20 bg-gradient-to-r from-pokemon-red/5 to-transparent">
          <div>
            {title && (
              <h2
                id="modal-title"
                className="text-xl font-bold text-gray-800 tracking-wide"
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>

          {!hideCloseButton && (
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-pokemon-yellow focus:ring-offset-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>

        {children && (
          <div
            className={cn("p-6 overflow-y-auto max-h-[calc(90vh-160px)]", contentClassName)}
          >
            {children}
          </div>
        )}

        {footer && (
          <div className="p-6 border-t-2 border-pokemon-blue/20 bg-gradient-to-l from-pokemon-blue/5 to-transparent">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
