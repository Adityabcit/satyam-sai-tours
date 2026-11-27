"use client";

import { Minus, Plus } from "lucide-react";

/**
 * Custom numeric stepper input with zero native browser spin buttons
 * and custom-cursor integration.
 */
export default function CustomNumberInput({
  id,
  value,
  onChange,
  min = 0,
  max = 99,
  ariaLabel,
}) {
  const numVal = Number(value) || 0;

  const commit = (next) => {
    const clamped = Math.max(min, Math.min(max, next));
    onChange(clamped);
  };

  const handleInputChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    if (raw === "") {
      onChange(min);
      return;
    }
    commit(parseInt(raw, 10));
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      commit(numVal + 1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      commit(numVal - 1);
    }
  };

  return (
    <div className="flex items-center h-12 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus-within:border-[#c5a880] dark:focus-within:border-[#e0aa3e] transition-colors overflow-hidden">
      <button
        type="button"
        onClick={() => commit(numVal - 1)}
        disabled={numVal <= min}
        data-cursor="LESS"
        aria-label={`Decrease ${ariaLabel || "value"}`}
        className="w-9 h-full flex items-center justify-center text-[#44474a] dark:text-[#a9adb5] hover:bg-[#f0eeea] dark:hover:bg-[#242930] hover:text-[#121517] dark:hover:text-[#e0aa3e] disabled:opacity-35 disabled:pointer-events-none transition-colors shrink-0"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={numVal}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        aria-label={ariaLabel}
        className="w-full min-w-0 h-full bg-transparent text-center text-sm font-semibold tabular-nums text-[#121517] dark:text-[#f5f3ef] focus:outline-none"
      />

      <button
        type="button"
        onClick={() => commit(numVal + 1)}
        disabled={numVal >= max}
        data-cursor="MORE"
        aria-label={`Increase ${ariaLabel || "value"}`}
        className="w-9 h-full flex items-center justify-center text-[#44474a] dark:text-[#a9adb5] hover:bg-[#f0eeea] dark:hover:bg-[#242930] hover:text-[#121517] dark:hover:text-[#e0aa3e] disabled:opacity-35 disabled:pointer-events-none transition-colors shrink-0"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
