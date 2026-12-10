"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  description?: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  variant?: "website" | "demo";
  surface?: "white" | "offwhite";
  menuPlacement?: "bottom" | "top";
  ariaLabel?: string;
  className?: string;
}

export function CustomSelect({
  id,
  value,
  options,
  onChange,
  variant = "website",
  surface = "white",
  menuPlacement = "bottom",
  ariaLabel,
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOption = options[selectedIndex] ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setHighlightedIndex((i) => (i + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setHighlightedIndex((i) => (i - 1 + options.length) % options.length);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
      } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
        onChange(options[highlightedIndex].value);
        setOpen(false);
      }
    } else if (e.key === "Tab" && open) {
      setOpen(false);
    }
  };

  const isDemo = variant === "demo";

  const triggerClass = isDemo
    ? `flex w-full items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-left text-[13px] font-normal text-[#101828] transition-colors outline-none ${
        open
          ? "border-[#4F46E5] bg-white ring-2 ring-[#4F46E5]/15"
          : "border-[#CBD5E1] bg-white hover:border-[#94A3B8] focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
      }`
    : `flex w-full items-center justify-between gap-3 border px-4 py-3 text-left text-[14.5px] font-normal text-[#101828] transition-colors outline-none ${
        open
          ? "border-[#4F46E5] bg-white ring-2 ring-[#4F46E5]/15"
          : surface === "offwhite"
          ? "border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#94A3B8] focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
          : "border-[#CBD5E1] bg-white hover:border-[#94A3B8] focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
      }`;

  const menuClass = isDemo
    ? "rounded-[10px] border border-[#E2E8F0] bg-white p-1 shadow-[0_14px_36px_-8px_rgba(16,24,40,0.18)]"
    : "border border-[#E2E8F0] bg-white p-1.5 shadow-[0_20px_50px_-14px_rgba(16,24,40,0.2)]";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={triggerClass}
      >
        <span className="min-w-0 truncate">
          {selectedOption?.label ?? ""}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
            open ? "rotate-180 text-[#4F46E5]" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          className={`absolute left-0 right-0 z-50 max-h-60 overflow-y-auto ${menuClass} ${
            menuPlacement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5"
          }`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between gap-2.5 transition-colors ${
                  isDemo ? "rounded-[7px] px-2.5 py-2" : "px-3 py-2.5"
                } ${
                  isSelected
                    ? "bg-[#EEF2FF] font-semibold text-[#4F46E5]"
                    : isHighlighted
                    ? "bg-[#F8FAFC] text-[#101828]"
                    : "text-[#334155] hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate ${
                      isDemo ? "text-[12.5px]" : "text-[14px]"
                    }`}
                  >
                    {opt.label}
                  </p>
                  {opt.description && (
                    <p className="truncate text-[11px] font-normal text-[#667085]">
                      {opt.description}
                    </p>
                  )}
                </div>
                {isSelected && (
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#4F46E5]"
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
