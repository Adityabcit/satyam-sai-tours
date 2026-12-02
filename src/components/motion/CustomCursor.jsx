"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const haloRef = useRef(null);
  const pointRef = useRef(null);
  const visibleRef = useRef(false);
  const [mode, setMode] = useState("default"); // default | text | link | badge
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const halo = haloRef.current;
    const point = pointRef.current;
    if (!halo || !point) return;

    const isDesktopViewport = () => window.innerWidth > 1024;

    let inspectPaused = !isDesktopViewport();
    let manualDisabled = false;

    const enableCustomCursor = () => {
      if (!isDesktopViewport()) return;
      inspectPaused = false;
      manualDisabled = false;
      document.documentElement.classList.add("custom-cursor-on");
    };

    const disableCustomCursor = (manual = false) => {
      inspectPaused = true;
      if (manual) manualDisabled = true;
      document.documentElement.classList.remove("custom-cursor-on");
      visibleRef.current = false;
      setVisible(false);
    };

    if (isDesktopViewport()) {
      enableCustomCursor();
    } else {
      disableCustomCursor(false);
    }

    const onResize = () => {
      if (!isDesktopViewport()) {
        disableCustomCursor(false);
      } else if (!manualDisabled) {
        enableCustomCursor();
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    gsap.set([halo, point], { xPercent: -50, yPercent: -50 });

    const xHalo = gsap.quickTo(halo, "x", { duration: 0.36, ease: "power3.out" });
    const yHalo = gsap.quickTo(halo, "y", { duration: 0.36, ease: "power3.out" });
    const xPoint = gsap.quickTo(point, "x", { duration: 0.08, ease: "power3.out" });
    const yPoint = gsap.quickTo(point, "y", { duration: 0.08, ease: "power3.out" });

    const onMove = (e) => {
      if (inspectPaused) return;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      xHalo(e.clientX);
      yHalo(e.clientY);
      xPoint(e.clientX);
      yPoint(e.clientY);
    };

    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();
      if (
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === "c" || key === "i" || key === "j"))
      ) {
        disableCustomCursor(false);
      } else if (e.altKey && key === "c") {
        if (inspectPaused) enableCustomCursor();
        else disableCustomCursor(true);
      }
    };

    const onBlur = () => {
      disableCustomCursor(false);
    };

    const onPointerDownResume = () => {
      if (inspectPaused && !manualDisabled) {
        enableCustomCursor();
      }
    };

    const onOver = (e) => {
      const actionEl = e.target.closest("a, button, [data-cursor]");
      if (actionEl) {
        const customLabel = actionEl.getAttribute("data-cursor");
        if (customLabel) {
          setMode("badge");
          setLabel(customLabel);
          gsap.to(halo, {
            width: 78,
            height: 30,
            borderRadius: 9999,
            duration: 0.32,
            ease: "power3.out",
          });
          gsap.to(point, { scale: 0, duration: 0.16 });
        } else {
          setMode("link");
          setLabel("");
          gsap.to(halo, {
            width: 40,
            height: 40,
            borderRadius: 9999,
            duration: 0.28,
            ease: "power3.out",
          });
          gsap.to(point, { scale: 1.4, duration: 0.2 });
        }
        return;
      }

      const textEl = e.target.closest("p, h1, h2, h3, h4, blockquote, li, input, textarea, label");
      if (textEl) {
        setMode("text");
        setLabel("");
        gsap.to(halo, {
          width: 2,
          height: 22,
          borderRadius: 2,
          duration: 0.22,
          ease: "power2.out",
        });
        gsap.to(point, { scale: 0, duration: 0.15 });
        return;
      }

      setMode("default");
      setLabel("");
      gsap.to(halo, {
        width: 28,
        height: 28,
        borderRadius: 9999,
        duration: 0.3,
        ease: "power3.out",
      });
      gsap.to(point, { scale: 1, duration: 0.2 });
    };

    const onDown = () => gsap.to(halo, { scale: 0.88, duration: 0.12 });
    const onUp = () => gsap.to(halo, { scale: 1, duration: 0.22, ease: "back.out(2)" });
    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mousedown", onPointerDownResume);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", onBlur);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-on");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousedown", onPointerDownResume);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[10002] hidden xl:block transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Dual-Contrast Alpine Lens / Editorial Caret */}
      <div
        ref={haloRef}
        style={{ width: 28, height: 28, borderRadius: 9999 }}
        className={`fixed top-0 left-0 flex items-center justify-center transition-colors duration-200 ${
          mode === "badge"
            ? "bg-[#dc2626] dark:bg-[#dc2626] backdrop-blur-sm border-[1.5px] border-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            : mode === "text"
            ? "bg-[#dc2626] dark:bg-[#ef4444] shadow-[0_0_0_1px_rgba(255,255,255,0.65)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.8),0_0_10px_rgba(239,68,68,0.6)]"
            : mode === "link"
            ? "border-[1.5px] border-[#dc2626] bg-[#dc2626]/15 shadow-[0_0_0_1px_rgba(255,255,255,0.45)] dark:border-[#ef4444] dark:bg-[#ef4444]/22 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.55),0_0_14px_rgba(239,68,68,0.35)]"
            : "border-[1.5px] border-[#dc2626]/70 shadow-[0_0_0_1px_rgba(255,255,255,0.42)] dark:border-[#ef4444]/90 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.5),0_0_12px_rgba(239,68,68,0.3)]"
        }`}
      >
        {mode === "badge" && label && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase text-white select-none">
            {label}
          </span>
        )}
      </div>

      {/* Dual-Contrast Center Point (crimson core + white hairline for black/dark surfaces) */}
      <div
        ref={pointRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#dc2626] dark:bg-[#ef4444] ring-[1.5px] ring-white/90 dark:ring-white shadow-[0_0_8px_rgba(220,38,38,0.5)] dark:shadow-[0_0_10px_rgba(239,68,68,0.85)]"
      />
    </div>
  );
}
