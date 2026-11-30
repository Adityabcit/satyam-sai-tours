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
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TransitionContext = createContext({
  navigateWithTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const ROUTE_LABELS = {
  "/": "Alpine Atelier",
  "/packages": "Curated Circuits",
  "/kashmir-yatra": "Kashmir & Divine Yatra",
  "/destinations": "Sacred & Valley Hubs",
  "/fleet": "Mountain Fleet",
  "/services": "Pilgrimage Services",
  "/blog": "Travel Guides & Blog",
  "/vaishno-devi-tour-package": "Vaishno Devi & Katra Taxi",
  "/kashmir-taxi-service": "Kashmir Taxi Service",
  "/shiv-khori-4-devi-tour": "Shiv Khori & 4 Devi",
  "/patnitop-bhaderwah-taxi": "Patnitop & Bhaderwah",
  "/leh-ladakh-tour-package": "Leh Ladakh Tours",
  "/himachal-amritsar-taxi": "Himachal & Amritsar",
  "/about": "Our Katra Heritage",
  "/contact": "24/7 Katra Desk",
  "/booking": "Expedition Dossier",
  "/booking/confirmation": "Booking Voucher",
};

function getRouteTitle(href) {
  const clean = (href || "/").split("?")[0].split("#")[0];
  if (ROUTE_LABELS[clean]) return ROUTE_LABELS[clean];
  const seg = clean.split("/").filter(Boolean).pop() || "Journey";
  return seg
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  // GSAP SVG Bezier Mountain-Wave Curtain Refs
  const overlayWrapRef = useRef(null);
  const wavePathRef = useRef(null);
  const goldRimRef = useRef(null);
  const routeBadgeRef = useRef(null);
  const badgeLineRef = useRef(null);
  const contentWrapRef = useRef(null);

  // Brand Emblem Site Loader Refs
  const preloaderRef = useRef(null);
  const preStageRef = useRef(null);
  const preEmblemRef = useRef(null);
  const preRingRef = useRef(null);
  const preSubRef = useRef(null);
  const preTitleRef = useRef(null);
  const preDescRef = useRef(null);
  const preLineRef = useRef(null);

  const [targetLabel, setTargetLabel] = useState("Alpine Atelier");

  const isTransitioningRef = useRef(false);
  const coverCompleteRef = useRef(false);
  const routeArrivedRef = useRef(false);
  const safetyTimerRef = useRef(null);

  // Brand-Matching Silk & Emblem Site Loader (once per session)
  useEffect(() => {
    const preloader = preloaderRef.current;
    if (!preloader) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("satyam_preloader_v9") === "1";
    } catch {
      alreadyShown = false;
    }

    if (prefersReduced || alreadyShown) {
      gsap.set(preloader, { display: "none" });
      return;
    }

    try {
      sessionStorage.setItem("satyam_preloader_v9", "1");
    } catch {
      // ignore
    }

    const ring = preRingRef.current;
    if (ring) {
      const circumference = 2 * Math.PI * 44; // r=44
      gsap.set(ring, {
        strokeDasharray: circumference,
        strokeDashoffset: circumference,
      });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(preloader, { display: "none" });
        ScrollTrigger.refresh();
      },
    });

    tl.fromTo(
      preEmblemRef.current,
      { scale: 0.86, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.52, ease: "power3.out" },
      0
    );

    if (ring) {
      tl.to(
        ring,
        { strokeDashoffset: 0, duration: 0.78, ease: "power2.inOut" },
        0.06
      );
    }

    tl.fromTo(
      [preSubRef.current, preTitleRef.current, preDescRef.current],
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.08,
        ease: "power3.out",
      },
      0.14
    )
      .fromTo(
        preLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55, ease: "power2.inOut" },
        0.22
      )
      // Serene hold & smooth single-surface silk lift
      .to(
        preStageRef.current,
        { y: -16, opacity: 0, duration: 0.3, ease: "power2.in" },
        "+=0.14"
      )
      .to(
        preloader,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
          force3D: true,
        },
        "-=0.1"
      );

    if (contentWrapRef.current) {
      tl.fromTo(
        contentWrapRef.current,
        { scale: 1.018, opacity: 0.92 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.52"
      );
    }

    const fallback = setTimeout(() => {
      gsap.set(preloader, { display: "none" });
    }, 2600);

    return () => {
      clearTimeout(fallback);
      tl.kill();
    };
  }, []);

  const runExitCurtain = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const wrap = overlayWrapRef.current;
    const wave = wavePathRef.current;
    const rim = goldRimRef.current;
    const badge = routeBadgeRef.current;
    const line = badgeLineRef.current;
    const content = contentWrapRef.current;

    if (!wrap || !wave) {
      isTransitioningRef.current = false;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(wrap, { autoAlpha: 0, pointerEvents: "none" });
      isTransitioningRef.current = false;
      return;
    }

    gsap.killTweensOf([wrap, wave, rim, badge, line, content]);

    const exitState = { y: 100, ctrl: 100 };
    const applyExitWave = () => {
      const y = exitState.y.toFixed(2);
      const c = exitState.ctrl.toFixed(2);
      wave.setAttribute(
        "d",
        `M 0 0 L 100 0 L 100 ${y} Q 50 ${c} 0 ${y} Z`
      );
      if (rim) {
        rim.setAttribute("d", `M 0 ${y} Q 50 ${c} 100 ${y}`);
      }
    };

    const exitTl = gsap.timeline({
      onComplete: () => {
        gsap.set(wrap, { pointerEvents: "none", autoAlpha: 0 });
        isTransitioningRef.current = false;
        coverCompleteRef.current = false;
        routeArrivedRef.current = false;
        ScrollTrigger.refresh();
      },
    });

    if (line) {
      exitTl.to(line, { scaleX: 0, duration: 0.16, ease: "power2.in" }, 0);
    }

    if (badge) {
      exitTl.to(
        badge,
        { y: -14, opacity: 0, duration: 0.2, ease: "power2.in" },
        0
      );
    }

    // Concave Bezier wave sweeps smoothly upward off the top
    exitTl
      .to(
        exitState,
        {
          y: 44,
          ctrl: 8,
          duration: 0.24,
          ease: "power2.in",
          onUpdate: applyExitWave,
        },
        0.04
      )
      .to(
        exitState,
        {
          y: 0,
          ctrl: 0,
          duration: 0.26,
          ease: "power2.out",
          onUpdate: applyExitWave,
        },
        0.28
      );

    if (content) {
      exitTl.fromTo(
        content,
        { y: 24, scale: 1.02, opacity: 0.68 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.52,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.16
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
      const wave = wavePathRef.current;
      const rim = goldRimRef.current;
      const badge = routeBadgeRef.current;
      const line = badgeLineRef.current;

      if (prefersReduced || !wrap || !wave || isTransitioningRef.current) {
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      coverCompleteRef.current = false;
      routeArrivedRef.current = false;
      setTargetLabel(getRouteTitle(href));

      router.prefetch(href);

      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = setTimeout(() => {
        runExitCurtain();
      }, 1050);

      gsap.killTweensOf([wrap, wave, rim, badge, line]);
      gsap.set(wrap, { autoAlpha: 1, pointerEvents: "all" });
      if (badge) gsap.set(badge, { y: 14, opacity: 0 });
      if (line) gsap.set(line, { scaleX: 0 });

      const enterState = { y: 100, ctrl: 100 };
      const applyEnterWave = () => {
        const y = enterState.y.toFixed(2);
        const c = enterState.ctrl.toFixed(2);
        wave.setAttribute(
          "d",
          `M 0 ${y} Q 50 ${c} 100 ${y} L 100 100 L 0 100 Z`
        );
        if (rim) {
          rim.setAttribute("d", `M 0 ${y} Q 50 ${c} 100 ${y}`);
        }
      };
      applyEnterWave();

      // Start route navigation immediately in parallel with liquid Bezier wave
      router.push(href);

      const enterTl = gsap.timeline({
        onComplete: () => {
          coverCompleteRef.current = true;
          if (routeArrivedRef.current) {
            runExitCurtain();
          }
        },
      });

      enterTl
        .to(
          enterState,
          {
            y: 48,
            ctrl: 10,
            duration: 0.18,
            ease: "power2.in",
            onUpdate: applyEnterWave,
          },
          0
        )
        .to(
          enterState,
          {
            y: 0,
            ctrl: 0,
            duration: 0.18,
            ease: "power2.out",
            onUpdate: applyEnterWave,
          },
          0.18
        );

      if (badge) {
        enterTl.to(
          badge,
          { y: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
          0.14
        );
      }
      if (line) {
        enterTl.to(
          line,
          { scaleX: 1, duration: 0.24, ease: "power2.out" },
          0.18
        );
      }
    },
    [pathname, router, runExitCurtain]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (isTransitioningRef.current) {
      routeArrivedRef.current = true;
      if (coverCompleteRef.current) {
        runExitCurtain();
      }
    } else if (overlayWrapRef.current) {
      gsap.set(overlayWrapRef.current, { autoAlpha: 0, pointerEvents: "none" });
      ScrollTrigger.refresh();
    }
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }, [pathname, runExitCurtain]);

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

      {/* Brand-Matching Silk & Emblem GSAP Site Loader */}
      <div
        ref={preloaderRef}
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #16191e 0%, #0b0d0f 65%)",
        }}
        className="fixed inset-0 z-[10001] border-b-2 border-b-[#dc2626] pointer-events-all select-none overflow-hidden flex items-center justify-center"
      >
        <div
          ref={preStageRef}
          className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          {/* Emblem + Gold Progress Ring */}
          <div
            ref={preEmblemRef}
            className="relative w-24 h-24 flex items-center justify-center mb-6"
          >
            <svg
              viewBox="0 0 96 96"
              className="absolute inset-0 w-full h-full -rotate-90"
              fill="none"
            >
              <circle
                cx="48"
                cy="48"
                r="44"
                stroke="rgba(220, 38, 38,0.18)"
                strokeWidth="1.5"
              />
              <circle
                ref={preRingRef}
                cx="48"
                cy="48"
                r="44"
                stroke="#dc2626"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative w-[72px] h-[72px] rounded-full overflow-hidden border border-[#dc2626]/40 bg-white shadow-[0_0_32px_rgba(220, 38, 38,0.18)]">
              <Image
                src="/images/logo.png"
                alt=""
                fill
                sizes="72px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <p ref={preSubRef} className="label-caps text-[10px] text-[#dc2626] mb-2">
            अतिथि देवो भव: • Jai Mata Di
          </p>

          <p
            ref={preTitleRef}
            className="font-editorial text-3xl sm:text-5xl text-[#f5f3ef] tracking-tight"
          >
            Satyam Sai <span className="italic text-[#dc2626]">Tour &amp; Travels</span>
          </p>

          <p
            ref={preDescRef}
            className="mt-2.5 label-caps text-[10px] text-[#a9adb5] tracking-[0.22em]"
          >
            Katra • Mata Vaishno Devi • Kashmir Valley
          </p>

          <div
            ref={preLineRef}
            style={{ transform: "scaleX(0)" }}
            className="mt-6 w-36 h-[1px] bg-gradient-to-r from-transparent via-[#dc2626] to-transparent origin-center"
          />
        </div>
      </div>

      {/* GSAP SVG Bezier Mountain-Wave Curtain Route Transition */}
      <div
        ref={overlayWrapRef}
        aria-hidden="true"
        style={{ opacity: 0, pointerEvents: "none" }}
        className="fixed inset-0 z-[9999] select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            ref={wavePathRef}
            d="M 0 100 Q 50 100 100 100 L 100 100 L 0 100 Z"
            fill="#0b0d0f"
          />
          <path
            ref={goldRimRef}
            d="M 0 100 Q 50 100 100 100"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div
          ref={routeBadgeRef}
          style={{ opacity: 0 }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <span className="label-caps text-[10px] text-[#dc2626] mb-2">
            Satyam Sai • Alpine Atelier
          </span>
          <span className="font-editorial italic text-3xl sm:text-5xl text-[#f5f3ef] tracking-tight">
            {targetLabel}
          </span>
          <div
            ref={badgeLineRef}
            style={{ transform: "scaleX(0)" }}
            className="mt-4 w-28 h-[1px] bg-gradient-to-r from-transparent via-[#dc2626] to-transparent origin-center"
          />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
