"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Always default to Light Mode (Alpine Atelier) unless explicitly toggled by user
  useEffect(() => {
    try {
      const saved = localStorage.getItem("satyam_theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        setTheme("dark");
      } else {
        document.documentElement.classList.remove("dark");
        setTheme("light");
      }
    } catch {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = theme === "light" ? "dark" : "light";
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const applyTheme = () => {
        if (nextTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        setTheme(nextTheme);
        try {
          localStorage.setItem("satyam_theme", nextTheme);
        } catch {
          // ignore storage errors
        }
      };

      // Circular clip-path View Transition wipe from click coordinates (inspired by clamp.gen.adityasharma.site)
      if (
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function" &&
        !prefersReduced
      ) {
        const rect = event?.currentTarget?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : 40;
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
          applyTheme();
        });

        transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 580,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
      } else {
        applyTheme();
      }
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={
        isDark
          ? "Switch to Alpine Atelier Light Mode"
          : "Switch to Alpine Atelier Nocturne Dark Mode"
      }
      title={isDark ? "Light Mode (Alpine Atelier)" : "Dark Mode (Nocturne)"}
      className="group relative inline-flex items-center p-1 rounded-full border border-[#121517]/15 dark:border-[#dc2626]/40 bg-[#f0eeea] dark:bg-[#171a1e] shadow-inner transition-colors duration-300"
    >
      {/* Sliding Pill Indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-1 bottom-1 w-7 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark
            ? "translate-x-7 bg-[#dc2626] shadow-[0_0_12px_rgba(220, 38, 38,0.45)]"
            : "translate-x-0 bg-[#121517] shadow-sm"
        }`}
      />
      <span
        className={`relative z-10 w-7 h-6 flex items-center justify-center rounded-full transition-colors ${
          !isDark ? "text-[#dc2626]" : "text-[#a9adb5]"
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
      </span>
      <span
        className={`relative z-10 w-7 h-6 flex items-center justify-center rounded-full transition-colors ${
          isDark ? "text-[#121517]" : "text-[#75777a]"
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}
