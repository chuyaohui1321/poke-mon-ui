import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";
import { DropdownProps, DropdownItem } from "../../types";

export function Dropdown({
  trigger,
  items,
  className,
  align = "left",
  ...props
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)} {...props}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>

      {isOpen && (
        <div
          className={cn(
            "absolute top-full mt-2 min-w-[180px] bg-white border-2 border-pokemon-red/20 rounded-xl shadow-lg z-50 overflow-hidden animate-slide-in-up duration-200",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {items.map((item) => {
            if (item.separator) {
              return (
                <div
                  key={item.id}
                  className="h-px bg-pokemon-red/20 my-1"
                  role="separator"
                />
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors duration-200",
                  item.disabled
                    ? "text-gray-400 cursor-not-allowed"
                    : "hover:bg-pokemon-red/5 text-gray-700 cursor-pointer focus:bg-pokemon-red/10 focus:outline-none"
                )}
              >
                {item.icon && <span className="w-5 h-5 text-pokemon-red">{item.icon}</span>}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
