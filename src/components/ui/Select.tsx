"use client";

import { useState, useRef, useEffect } from "react";

interface SelectProps {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
}

export default function Select({ label, error, options, value, onValueChange }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || "Seleccionar";

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    setIsOpen(false);
    onValueChange(optionValue);
  };

  return (
    <div className="flex flex-1 flex-col gap-1" ref={containerRef}>
      <label className="text-base font-normal text-text-main max-md:text-xs">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full rounded-sm border bg-white px-3 py-[10px] font-body text-base outline-none transition-colors max-md:py-2 max-md:text-xs text-left flex items-center justify-between cursor-pointer ${
            error ? "border-red-500" : "border-border focus:border-green hover:border-green"
          } ${isOpen ? "border-green" : ""}`}
        >
          <span className={value ? "text-text-main" : "text-text-hint"}>
            {selectedLabel}
          </span>
          <svg
            className={`w-3 h-3 text-text-hint transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 border border-border rounded-sm bg-white shadow-lg z-50 overflow-hidden">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={`w-full px-3 py-2 text-left font-body text-sm max-md:text-xs hover:bg-green-bg transition-colors cursor-pointer ${
                  value === option.value ? "bg-green-bg text-green font-semibold" : "text-text-main"
                } ${option.value === "" ? "text-text-hint" : ""}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1 text-xs text-red-500">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" style={{ flexShrink: 0 }}>
            <circle cx="6" cy="6" r="5" />
            <line x1="6" y1="3.5" x2="6" y2="6.5" />
            <circle cx="6" cy="8.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
