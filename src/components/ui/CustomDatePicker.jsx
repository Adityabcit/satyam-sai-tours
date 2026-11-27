"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CustomDatePicker({
  id,
  value,
  onChange,
  variant = "light",
  darkSurface = false,
  placeholder = "Select departure date",
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const popRef = useRef(null);

  const initialDate = useMemo(() => {
    if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date();
  }, [value]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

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
    if (!open || !popRef.current) return;
    gsap.fromTo(
      popRef.current,
      { opacity: 0, y: -10, scale: 0.96, transformOrigin: "top left" },
      { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power3.out" }
    );
  }, [open]);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDay = (day) => {
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${viewYear}-${mm}-${dd}`);
    setOpen(false);
  };

  const formattedDisplay = value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : placeholder;

  const isDark = darkSurface || variant === "dark";

  return (
    <div ref={wrapRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`w-full h-12 px-4 rounded-[4px] border text-sm flex items-center justify-between gap-3 transition-colors ${
          isDark
            ? "!bg-[#171a1e] !border-[#3d444e] hover:!border-[#e0aa3e] !text-[#f5f3ef]"
            : "bg-[#fbf9f5] dark:bg-[#121518] border-[#121517]/20 dark:border-[#3d444e] hover:border-[#c5a880] dark:hover:border-[#e0aa3e] text-[#121517] dark:text-[#f5f3ef]"
        }`}
      >
        <span className={!value ? "text-[#6c727d]" : ""}>{formattedDisplay}</span>
        <CalendarIcon className="w-4 h-4 text-[#e0aa3e] shrink-0" />
      </button>

      {open && (
        <div
          ref={popRef}
          className={`absolute left-0 mt-1.5 z-50 w-[290px] sm:w-[310px] rounded-[8px] border p-4 shadow-[0_20px_50px_rgba(0,0,0,0.32)] ${
            isDark
              ? "bg-[#171a1e] border-[#3d444e] text-[#f5f3ef]"
              : "bg-white border-[#121517]/15 text-[#121517]"
          }`}
        >
          {/* Month / Year Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-current/10">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="p-1.5 rounded-[4px] hover:bg-[#e0aa3e]/15 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-editorial text-lg">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="p-1.5 rounded-[4px] hover:bg-[#e0aa3e]/15 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="label-caps text-[9px] text-[#75777a]">
                {wd}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const cellDate = new Date(viewYear, viewMonth, day);
              const isPast = cellDate < today;
              const isSelected = value === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isPast}
                  onClick={() => selectDay(day)}
                  className={`h-8 w-full rounded-[4px] text-xs font-medium transition-colors ${
                    isSelected
                      ? isDark
                        ? "!bg-[#e0aa3e] !text-[#121517] font-bold"
                        : "!bg-[#121517] !text-[#e0aa3e] font-bold dark:!bg-[#e0aa3e] dark:!text-[#121517]"
                      : isPast
                      ? "opacity-30 cursor-not-allowed"
                      : isDark
                      ? "!bg-transparent !text-[#f5f3ef] hover:!bg-[#242930] hover:!text-[#e0aa3e]"
                      : "!bg-transparent !text-[#121517] hover:!bg-[#eae8e4] hover:!text-[#121517] dark:!text-[#f5f3ef] dark:hover:!bg-[#242930] dark:hover:!text-[#e0aa3e]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
