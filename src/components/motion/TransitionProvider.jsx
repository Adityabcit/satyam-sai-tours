"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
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

  // 5-panel architectural shutter + horizon gold hairline
  const overlayWrapRef = useRef(null);
  const shutterRefs = useRef([]);
  const horizonLineRef = useRef(null);
  const contentWrapRef = useRef(null);

  // Smart Preloader refs
  const preloaderRef = useRef(null);
  const preColsRef = useRef([]);
  const preRidgeRef = useRef(null);
  const preSubRef = useRef(null);
  const preTitleRef = useRef(null);
  const preBarRef = useRef(null);
  const preTextGroupRef = useRef(null);
  const [prePercent, setPrePercent] = useState(0);

  const isTransitioningRef = useRef(false);
  const safetyTimerRef = useRef(null);

  // Smart GSAP Site Loader (runs once per session)
  useEffect(() => {
    const preloader = preloaderRef.current;
    if (!preloader) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("satyam_preloader_v7") === "1";
    } catch {
      alreadyShown = false;
    }

    if (prefersReduced || alreadyShown) {
      gsap.set(preloader, { display: "none" });
      return;
    }

    try {
      sessionStorage.setItem("satyam_preloader_v7", "1");
    } catch {
      // ignore
    }

    const cols = preColsRef.current.filter(Boolean);
    const ridge = preRidgeRef.current;
    const progressObj = { pct: 0 };

    if (ridge) {
      const len = ridge.getTotalLength ? ridge.getTotalLength() : 320;
      gsap.set(ridge, { strokeDasharray: len, strokeDashoffset: len });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(preloader, { display: "none" });
        ScrollTrigger.refresh();
      },
    });

    // Stage 1: Draw Himalayan ridge + count 0 -> 100% + masked typography
    tl.to(
      progressObj,
      {
        pct: 100,
        duration: 0.72,
        ease: "power2.inOut",
        onUpdate: () => setPrePercent(Math.round(progressObj.pct)),
      },
      0
    )
      .to(
        preBarRef.current,
        { scaleX: 1, duration: 0.72, ease: "power2.inOut" },
        0
      );

    if (ridge) {
      tl.to(
        ridge,
        { strokeDashoffset: 0, duration: 0.68, ease: "power3.inOut" },
        0.04
      );
    }

    tl.fromTo(
      [preSubRef.current, preTitleRef.current],
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.08,
        ease: "power4.out",
      },
      0.08
    )
      // Stage 2: Cleanly tuck typography & split 5-column curtain open
      .to(
        [preTextGroupRef.current, preBarRef.current],
        { y: -18, opacity: 0, duration: 0.24, ease: "power2.in" },
        "+=0.08"
      )
      .to(
        cols,
        {
          yPercent: -100,
          duration: 0.52,
          stagger: { amount: 0.14, from: "center" },
          ease: "power4.inOut",
          force3D: true,
        },
        "-=0.06"
      );

    const fallback = setTimeout(() => {
      gsap.set(preloader, { display: "none" });
    }, 2400);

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
    const horizon = horizonLineRef.current;
    const content = contentWrapRef.current;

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

    gsap.killTweensOf([wrap, ...panels, horizon, content]);

    const exitTl = gsap.timeline({
      onComplete: () => {
        gsap.set(wrap, { pointerEvents: "none", autoAlpha: 0 });
        isTransitioningRef.current = false;
        ScrollTrigger.refresh();
      },
    });

    if (horizon) {
      exitTl.to(
        horizon,
        {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.22,
          ease: "power3.in",
        },
        0
      );
    }

    exitTl.to(
      panels,
      {
        yPercent: -100,
        duration: 0.4,
        stagger: { amount: 0.11, from: "edges" },
        ease: "power4.inOut",
        force3D: true,
      },
      0.04
    );

    if (content) {
      exitTl.fromTo(
        content,
        { y: 14, opacity: 0.88 },
        { y: 0, opacity: 1, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" },
        0.12
      );
    }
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
      const horizon = horizonLineRef.current;

      if (prefersReduced || !wrap || !panels.length || isTransitioningRef.current) {
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      router.prefetch(href);

      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = setTimeout(() => {
        clearCurtain();
      }, 1050);

      gsap.killTweensOf([wrap, ...panels, horizon]);
      gsap.set(wrap, { autoAlpha: 1, pointerEvents: "all" });
      gsap.set(panels, { yPercent: 100 });
      if (horizon) {
        gsap.set(horizon, { scaleX: 0, transformOrigin: "left center" });
      }

      // Parallel navigation + fast staggered center-out shutter cover
      router.push(href);

      gsap.to(panels, {
        yPercent: 0,
        duration: 0.24,
        stagger: { amount: 0.07, from: "center" },
        ease: "power4.out",
        force3D: true,
      });

      if (horizon) {
        gsap.to(horizon, {
          scaleX: 1,
          duration: 0.24,
          ease: "power3.inOut",
        });
      }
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
      <div ref={contentWrapRef}>{children}</div>

      {/* Smart Architectural GSAP Site Loader (5-Column Split Exit) */}
      <div
        ref={preloaderRef}
        aria-hidden="true"
        className="fixed inset-0 z-[10001] pointer-events-all select-none overflow-hidden"
      >
        <div className="absolute inset-0 grid grid-cols-5">
          {SHUTTER_COLS.map((col) => (
            <div
              key={col}
              ref={(el) => {
                preColsRef.current[col] = el;
              }}
              className="h-full bg-[#0a0c0e] border-b-2 border-b-[#e0aa3e] border-r border-r-white/[0.04] last:border-r-0"
            />
          ))}
        </div>

        <div
          ref={preTextGroupRef}
          className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
        >
          {/* Drawn Himalayan Ridge Crest */}
          <svg
            viewBox="0 0 220 46"
            className="w-40 sm:w-48 h-10 mb-5 text-[#e0aa3e]"
            fill="none"
          >
            <path
              ref={preRidgeRef}
              d="M6 40 L48 16 L76 28 L112 6 L146 27 L174 14 L214 40"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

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

          <p className="mt-5 label-caps text-[10px] text-[#a9adb5] tabular-nums">
            Preparing Alpine Dossier • {String(prePercent).padStart(3, "0")}%
          </p>
        </div>

        <div
          ref={preBarRef}
          style={{ transform: "scaleX(0)" }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e0aa3e] origin-left z-20"
        />
      </div>

      {/* 5-Column Staggered GSAP Route Transition Curtain */}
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
              className="h-full bg-[#0a0c0e] border-t-2 border-t-[#e0aa3e] border-b-2 border-b-[#e0aa3e]/45 border-r border-r-white/[0.04] last:border-r-0"
            />
          ))}
        </div>
        <div
          ref={horizonLineRef}
          style={{ transform: "scaleX(0)" }}
          className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e0aa3e]/75 to-transparent pointer-events-none"
        />
      </div>
    </TransitionContext.Provider>
  );
}
