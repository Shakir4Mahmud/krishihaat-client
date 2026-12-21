"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Styled dropdown with a fully custom interior menu (native <select>
 * interiors are rendered by the OS and cannot be themed).
 * Calls onChange with a synthetic event shaped like a native select,
 * so existing handlers that read event.target.value keep working.
 */
export function StyledSelect({ value, onChange, options, ariaLabel, className = "", disabled = false }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const selected = options[selectedIndex] || options[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const choose = (option) => {
    setOpen(false);
    setActiveIndex(-1);
    if (option.value !== value) onChange?.({ target: { value: option.value } });
  };

  const onKeyDown = (event) => {
    if (disabled) return;
    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(selectedIndex);
      } else {
        const delta = event.key === "ArrowDown" ? 1 : -1;
        setActiveIndex((current) => {
          const base = current < 0 ? selectedIndex : current;
          return (base + delta + options.length) % options.length;
        });
      }
    } else if (event.key === "Enter" && open && activeIndex >= 0) {
      event.preventDefault();
      choose(options[activeIndex]);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => { setOpen((state) => !state); setActiveIndex(selectedIndex); }}
        onKeyDown={onKeyDown}
        className="field flex items-center justify-between gap-2 text-left transition hover:border-leaf disabled:cursor-not-allowed"
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown size={16} className={`shrink-0 text-leaf transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-72 min-w-[10rem] overflow-y-auto rounded-xl border border-line bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(23,74,50,0.45)]"
        >
          {options.map((option, index) => {
            const isSelected = option.value === selected?.value;
            const isActive = index === activeIndex;
            return (
              <li key={option.value || option.label} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => choose(option)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                    isSelected ? "bg-[#eaf2ea] font-semibold text-forest" : "text-ink"
                  } ${isActive && !isSelected ? "bg-cream" : ""}`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && <Check size={15} className="shrink-0 text-leaf" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
