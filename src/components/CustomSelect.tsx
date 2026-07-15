"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: Option[];
  placeholder?: string;
  className?: string;
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select Option",
  className = "",
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find currently selected option label
  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown on clicking outside the container
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Selected Box */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-[50px] flex items-center justify-between bg-[#020b09]/80 border border-white/10 rounded-xl px-4 text-white text-xs font-semibold text-left focus:outline-none focus:border-[#29e1b7] transition-colors cursor-pointer select-none"
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#29e1b7]" : "rotate-0"}`}
        />
      </button>

      {/* Floating Options Panel */}
      {isOpen && (
        <div className="absolute z-50 left-0 w-full mt-2 rounded-2xl border border-white/10 bg-[#020b09] backdrop-blur-md shadow-2xl p-1 max-h-60 overflow-y-auto animate-fade-in">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-xs font-medium rounded-xl transition-all ${
                  isSelected
                    ? "bg-[#29e1b7]/15 text-[#29e1b7]"
                    : "text-gray-300 hover:bg-white/5 hover:text-[#29e1b7]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
