"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  variant = "light",
  darkSurface = false,
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const menuRef = useRef(null);

  const selectedOption = options.find((opt) =>
    typeof opt === "string" ? opt === value : opt.value === value
  );
  const displayLabel = selectedOption
    ? typeof selectedOption === "string"
      ? selectedOption
      : selectedOption.label
    : placeholder;

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open || !menuRef.current) return;
    const items = menuRef.current.querySelectorAll("[data-select-item]");
    gsap.fromTo(
      menuRef.current,
      { opacity: 0, y: -8, scaleY: 0.94, transformOrigin: "top center" },
      { opacity: 1, y: 0, scaleY: 1, duration: 0.28, ease: "power3.out" }
    );
    if (items.length) {
      gsap.fromTo(
        items,
        { opacity: 0, x: -6 },
        { opacity: 1, x: 0, duration: 0.25, stagger: 0.025, ease: "power2.out" }
      );
    }
  }, [open]);

  const isDark = darkSurface || variant === "dark";

  return (
    <div ref={wrapRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full h-12 px-4 rounded-[4px] border text-sm flex items-center justify-between gap-3 transition-colors ${
          isDark
            ? "!bg-[#171a1e] !border-[#3d444e] hover:!border-[#e0aa3e] !text-[#f5f3ef]"
            : "bg-[#fbf9f5] dark:bg-[#121518] border-[#121517]/20 dark:border-[#3d444e] hover:border-[#c5a880] dark:hover:border-[#e0aa3e] text-[#121517] dark:text-[#f5f3ef]"
        }`}
      >
        <span className="truncate text-left">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
            open ? "rotate-180 text-[#e0aa3e]" : "text-[#75777a]"
          }`}
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="listbox"
          className={`absolute left-0 right-0 mt-1.5 z-50 max-h-64 overflow-y-auto rounded-[6px] border shadow-[0_18px_40px_rgba(0,0,0,0.28)] py-1.5 ${
            isDark
              ? "bg-[#171a1e] border-[#3d444e] text-[#f5f3ef]"
              : "bg-white border-[#121517]/15 text-[#121517]"
          }`}
        >
          {options.map((opt) => {
            const optVal = typeof opt === "string" ? opt : opt.value;
            const optLabel = typeof opt === "string" ? opt : opt.label;
            const isSelected = optVal === value;
            return (
              <button
                key={optVal}
                type="button"
                role="option"
                aria-selected={isSelected}
                data-select-item
                onClick={() => {
                  onChange(optVal);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                  isSelected
                    ? isDark
                      ? "!bg-[#261e0e] !text-[#e0aa3e] font-semibold"
                      : "!bg-[#121517] !text-[#e0aa3e] font-semibold dark:!bg-[#261e0e] dark:!text-[#e0aa3e]"
                    : isDark
                    ? "!bg-transparent !text-[#f5f3ef] hover:!bg-[#242930] hover:!text-[#e0aa3e]"
                    : "!bg-transparent !text-[#121517] hover:!bg-[#eae8e4] hover:!text-[#121517] dark:!text-[#f5f3ef] dark:hover:!bg-[#242930] dark:hover:!text-[#e0aa3e]"
                }`}
              >
                <span className="truncate">{optLabel}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#e0aa3e]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
