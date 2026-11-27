"use client";

import { createContext, useContext, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TransitionContext = createContext({
  navigateWithTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const SHUTTER_COLS = [0, 1, 2, 3, 4];

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  // Multi-panel shutter refs (pure animation — no logo/text overlay on route change)
  const overlayWrapRef = useRef(null);
  const shutterRefs = useRef([]);

  // Preloader refs (Clean Editorial Curtain + Masked Typography Reveal)
  const preloaderRef = useRef(null);
  const preLineRef = useRef(null);
  const preTitleRef = useRef(null);
  const preSubRef = useRef(null);

  const isTransitioningRef = useRef(false);
  const safetyTimerRef = useRef(null);

  // Initial Site Loading Preloader (once per session)
  useEffect(() => {
    const preloader = preloaderRef.current;
    if (!preloader) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("satyam_preloader_v6") === "1";
    } catch {
      alreadyShown = false;
    }

    if (prefersReduced || alreadyShown) {
      gsap.set(preloader, { display: "none" });
      return;
    }

    try {
      sessionStorage.setItem("satyam_preloader_v6", "1");
    } catch {
      // ignore
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(preloader, { display: "none" });
        ScrollTrigger.refresh();
      },
    });

    tl.fromTo(
      [preSubRef.current, preTitleRef.current],
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power4.out" }
    )
      .fromTo(
        preLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55, ease: "power3.inOut" },
        0.15
      )
      .to(
        [preSubRef.current, preTitleRef.current, preLineRef.current],
        { yPercent: -40, opacity: 0, duration: 0.25, ease: "power2.in" },
        "+=0.12"
      )
      .to(
        preloader,
        { yPercent: -100, duration: 0.58, ease: "power4.inOut" },
        "-=0.05"
      );

    const fallback = setTimeout(() => {
      gsap.set(preloader, { display: "none" });
    }, 2200);

    return () => {
      clearTimeout(fallback);
      tl.kill();
    };
  }, []);

  const clearCurtain = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    const wrap = overlayWrapRef.current;
    const panels = shutterRefs.current.filter(Boolean);
    if (!wrap || !panels.length) {
      isTransitioningRef.current = false;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(wrap, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(panels, { yPercent: -100 });
      isTransitioningRef.current = false;
      return;
    }

    gsap.killTweensOf([wrap, ...panels]);

    gsap.to(panels, {
      yPercent: -100,
      duration: 0.36,
      stagger: { amount: 0.08, from: "end" },
      ease: "power3.out",
      force3D: true,
      overwrite: "auto",
      onComplete: () => {
        gsap.set(wrap, { pointerEvents: "none", autoAlpha: 0 });
        isTransitioningRef.current = false;
        ScrollTrigger.refresh();
      },
    });
  }, []);

  const navigateWithTransition = useCallback(
    (href) => {
      if (!href || typeof href !== "string") return;
      const [cleanPath] = href.split("#");
      if (cleanPath === pathname && !href.includes("#")) return;
      if (cleanPath === pathname && href.includes("#")) {
        router.push(href);
        return;
      }

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const wrap = overlayWrapRef.current;
      const panels = shutterRefs.current.filter(Boolean);

      if (prefersReduced || !wrap || !panels.length || isTransitioningRef.current) {
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      router.prefetch(href);

      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = setTimeout(() => {
        clearCurtain();
      }, 1100);

      gsap.killTweensOf([wrap, ...panels]);
      gsap.set(wrap, { autoAlpha: 1, pointerEvents: "all" });
      gsap.set(panels, { yPercent: 100 });

      // Start route navigation immediately in parallel with fast shutter sweep
      router.push(href);

      gsap.to(panels, {
        yPercent: 0,
        duration: 0.22,
        stagger: { amount: 0.05, from: "start" },
        ease: "power3.out",
        force3D: true,
      });
    },
    [pathname, router, clearCurtain]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (isTransitioningRef.current) {
      clearCurtain();
    } else if (overlayWrapRef.current) {
      gsap.set(overlayWrapRef.current, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(shutterRefs.current.filter(Boolean), { yPercent: -100 });
      ScrollTrigger.refresh();
    }
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }, [pathname, clearCurtain]);

  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target.closest("a");
      if (!anchor) return;
      if (anchor.dataset.noTransition === "true") return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#")
      ) {
        return;
      }

      e.preventDefault();
      navigateWithTransition(href);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [navigateWithTransition]);

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {/* Clean Architectural Typography Curtain Preloader */}
      <div
        ref={preloaderRef}
        aria-hidden="true"
        className="fixed inset-0 z-[10001] bg-[#0d0f11] flex flex-col items-center justify-center px-6 text-center pointer-events-all select-none overflow-hidden"
      >
        <div className="overflow-hidden mb-2">
          <p ref={preSubRef} className="label-caps text-[10px] text-[#e0aa3e]">
            अतिथि देवो भव: • Katra &amp; Kashmir
          </p>
        </div>
        <div className="overflow-hidden">
          <p
            ref={preTitleRef}
            className="font-editorial text-4xl sm:text-6xl text-[#f5f3ef] tracking-tight"
          >
            Satyam Sai <span className="italic text-[#e0aa3e]">Tour &amp; Travels</span>
          </p>
        </div>
        <div
          ref={preLineRef}
          style={{ transform: "scaleX(0)" }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e0aa3e] origin-left"
        />
      </div>

      {/* Pure 5-Panel Staggered Route Transition (No Lingering Logo/Text) */}
      <div
        ref={overlayWrapRef}
        aria-hidden="true"
        style={{ opacity: 0, pointerEvents: "none" }}
        className="fixed inset-0 z-[9999] select-none overflow-hidden"
      >
        <div className="absolute inset-0 grid grid-cols-5">
          {SHUTTER_COLS.map((col) => (
            <div
              key={col}
              ref={(el) => {
                shutterRefs.current[col] = el;
              }}
              style={{ transform: "translateY(-100%)" }}
              className="h-full bg-[#0d0f11] border-t-2 border-t-[#e0aa3e] border-b-2 border-b-[#e0aa3e]/50 border-r border-r-white/5 last:border-r-0"
            />
          ))}
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
