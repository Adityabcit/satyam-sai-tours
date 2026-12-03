"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MapPin, Phone, Clock } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

gsap.registerPlugin(useGSAP);

// Exact cable coordinates on the 2048x1152 Gulmarg ridge plate
const PLATE_W = 2048;
const PLATE_H = 1152;
const CABLE_PATH = [
  [430, 737],
  [500, 720],
  [600, 692],
  [700, 650],
  [800, 605],
  [900, 552],
  [1000, 495],
  [1100, 440],
  [1300, 330],
  [1500, 208],
  [1683, 100],
  [1849, 0],
  [2110, -160],
];

const SEGMENTS = [];
let TOTAL_LEN = 0;
for (let i = 1; i < CABLE_PATH.length; i++) {
  const len = Math.hypot(
    CABLE_PATH[i][0] - CABLE_PATH[i - 1][0],
    CABLE_PATH[i][1] - CABLE_PATH[i - 1][1]
  );
  SEGMENTS.push(len);
  TOTAL_LEN += len;
}
const VISIBLE_FRAC = (TOTAL_LEN - SEGMENTS[SEGMENTS.length - 1]) / TOTAL_LEN;

const HOMEPAGE_SLUGS = [
  "mata-vaishno-devi-special",
  "patnitop-sanasar-retreat",
  "leh-ladakh-adventure",
  "kashmir-divine-yatra",
  "himachal-grand-valley",
  "vaishno-devi-char-devi-dharamshala-amritsar",
  "delhi-shimla-manali-dharamshala",
  "delhi-manali-shimla-chandigarh-honeymoon",
];

const SHOWCASE_PACKAGES = HOMEPAGE_SLUGS.map((slug) =>
  PACKAGES.find((p) => p.slug === slug)
).filter(Boolean);

function pointOnCable(u) {
  let d = u * TOTAL_LEN;
  for (let i = 0; i < SEGMENTS.length; i++) {
    if (d <= SEGMENTS[i] || i === SEGMENTS.length - 1) {
      const t = Math.min(1, d / SEGMENTS[i]);
      const a = CABLE_PATH[i];
      const b = CABLE_PATH[i + 1];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    d -= SEGMENTS[i];
  }
  return CABLE_PATH[0];
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function CinematicHero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const heroLayerRef = useRef(null);
  const showcaseBgRef = useRef(null);
  const showcaseCtaRef = useRef(null);
  const cardRefs = useRef([]);
  const plateRef = useRef(null);
  const cabsRef = useRef(null);
  const cabRedRef = useRef(null);
  const cabYellowRef = useRef(null);
  const cabRedTopRef = useRef(null);
  const snowCanvasRef = useRef(null);
  const contentRef = useRef(null);
  const altBarRef = useRef(null);
  const [altitude, setAltitude] = useState(2650);

  // 1. Living 3D-Depth Snowfall Canvas (lightweight & mobile-optimized)
  useEffect(() => {
    const canvas = snowCanvasRef.current;
    if (!canvas) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let windX = 0;
    let targetWindX = 0;
    let rafId = 0;

    const isMobile = width < 768;
    const count = isMobile ? 75 : 210;
    const flakes = Array.from({ length: count }, () => {
      const depth = 0.25 + Math.random() * 0.75;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + depth * 2.5,
        vy: 0.6 + depth * 1.65,
        vx: (Math.random() - 0.5) * 0.45,
        alpha: 0.38 + depth * 0.55,
        phase: Math.random() * Math.PI * 2,
        depth,
      };
    });

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onPointerMove = (e) => {
      if (isMobile) return;
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      targetWindX = normX * 1.5;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);
      windX += (targetWindX - windX) * 0.04;
      const t = now * 0.001;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + windX * f.depth + Math.sin(t + f.phase) * 0.32;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // 2. Gondola Cabins + Hero-to-4-Card 3D Rotating Scroll Choreography
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const plate = plateRef.current;
    const cabs = cabsRef.current;
    const cabRed = cabRedRef.current;
    const cabYellow = cabYellowRef.current;
    const cabRedTop = cabRedTopRef.current;
    if (!hero || !stage || !plate || !cabs || !cabRed || !cabYellow || !cabRedTop) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mx = 0;
    let my = 0;
    let lx = 0;
    let ly = 0;
    let drift = 0;
    let boost = 0;
    let lastP = 0;
    let smoothP = 0;
    let smoothRotPhase = 0;
    let snappedIdx = 0;
    let lastStepTime = 0;
    let prevTime = performance.now();
    let rafId = 0;

    const onPointerMove = (e) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const placeCabin = (el, ar, ax, u0, u, t) => {
      const wrapped = ((u % 1) + 1) % 1;
      const [x, y] = pointOnCable(wrapped);
      const q = Math.min(1, wrapped / VISIBLE_FRAC);
      const h = 70 + (330 - 70) * Math.pow(q, 1.5);
      const w = h * ar;
      const sw = Math.sin(t * 1.15 + u0 * 40) * 1.8 * (1 + boost * 0.5);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.transform = `translate3d(${x - w * ax}px, ${y - h * 0.012}px, 0) rotate(${sw}deg)`;
      el.style.transformOrigin = `${ax * 100}% 0`;
      el.style.zIndex = String(Math.round(h));
      el.style.opacity = String(Math.min(1, wrapped / 0.05));
    };

    const frame = (now) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const t = now / 1000;

      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const isDesktopView = W >= 1024;
      const rect = hero.getBoundingClientRect();
      const track = Math.max(hero.offsetHeight - window.innerHeight, 1);
      const rawP = Math.min(1, Math.max(0, -rect.top / track));
      smoothP += (rawP - smoothP) * (prefersReduced ? 1 : 0.16);
      const p = smoothP;

      // Phase 1 (p: 0 -> 0.22): Full original Hero gondola ascent (2,650m -> 3,980m) while pinned on ALL screens
      const heroP = Math.min(1, p / 0.22);
      const e = heroP * heroP * (3 - 2 * heroP);

      boost += (Math.min(Math.abs(p - lastP) * 80, 5) - boost) * 0.08;
      lastP = p;
      if (!prefersReduced) drift += dt * 0.0085 * (1 + boost * 0.7);

      lx += (mx - lx) * 0.06;
      ly += (my - ly) * 0.06;

      const s = Math.max(W / PLATE_W, H / PLATE_H) * 1.04 * (1 + e * 0.08);
      let tx = W * 0.5 - 0.5 * PLATE_W * s;
      let ty = H * 0.5 - (0.46 - e * 0.04) * PLATE_H * s;
      tx = Math.min(0, Math.max(W - PLATE_W * s, tx));
      ty = Math.min(0, Math.max(H - PLATE_H * s, ty));

      plate.style.transform = `translate3d(${tx - lx * 14}px, ${ty - ly * 8}px, 0) scale(${s})`;
      cabs.style.transform = `translate3d(${(-lx * 10) / s}px, ${(-ly * 6) / s}px, 0)`;

      placeCabin(cabYellow, 438 / 700, 0.732, 0.12, 0.12 + drift + e * 0.45, t);
      placeCabin(cabRed, 470 / 700, 0.665, 0.44, 0.44 + drift + e * 0.45, t);
      placeCabin(cabRedTop, 470 / 700, 0.665, 0.76, 0.76 + drift + e * 0.45, t);

      const newAlt = Math.round(2650 + e * 1330);
      setAltitude(newAlt);
      if (altBarRef.current) {
        altBarRef.current.style.transform = `scaleY(${Math.max(0.12, e)})`;
      }

      // Phase 2 (p: 0.22 -> 0.34): Hero exits upward + Hero card descends to center on ALL screens
      // Phase 3 (p: 0.34 -> 1.00): All 20 packages rotate smoothly along 360° circular 3D turntable
      const heroExit = prefersReduced ? (p > 0.25 ? 1 : 0) : smoothstep(0.22, 0.34, p);
      const showcaseFade = prefersReduced ? heroExit : smoothstep(0.24, 0.34, p);
      const fanIn = prefersReduced ? heroExit : smoothstep(0.26, 0.36, p);
      const N = SHOWCASE_PACKAGES.length;
      const rotProgress = prefersReduced
        ? 0
        : Math.max(0, Math.min(1, (p - 0.34) / (0.99 - 0.34)));
      const rawRotPhase = rotProgress * (N - 1);
      const desiredIdx = Math.round(rawRotPhase);
      if (fanIn > 0.85) {
        if (desiredIdx !== snappedIdx && now - lastStepTime > 120) {
          snappedIdx += Math.sign(desiredIdx - snappedIdx);
          lastStepTime = now;
        }
      } else {
        snappedIdx = desiredIdx;
      }
      const targetRotPhase =
        prefersReduced || fanIn <= 0.85 ? rawRotPhase : snappedIdx;
      if (Math.abs(targetRotPhase - smoothRotPhase) < 0.001 || prefersReduced) {
        smoothRotPhase = targetRotPhase;
      } else {
        smoothRotPhase += (targetRotPhase - smoothRotPhase) * Math.min(1, dt * 12);
      }
      const rotPhase = smoothRotPhase;

      if (heroLayerRef.current) {
        heroLayerRef.current.style.transform = `translate3d(0, ${-heroExit * H * 1.04}px, 0)`;
        heroLayerRef.current.style.opacity = String(Math.max(0, 1 - heroExit * 1.35));
        heroLayerRef.current.style.pointerEvents = heroExit > 0.7 ? "none" : "auto";
      }

      if (showcaseBgRef.current) {
        showcaseBgRef.current.style.opacity = String(showcaseFade);
      }

      if (showcaseCtaRef.current) {
        const ctaFade = prefersReduced ? heroExit : smoothstep(0.28, 0.38, p);
        showcaseCtaRef.current.style.opacity = String(ctaFade);
        showcaseCtaRef.current.style.transform = `translate3d(0, ${(1 - ctaFade) * 18}px, 0)`;
        showcaseCtaRef.current.style.pointerEvents = ctaFade > 0.3 ? "auto" : "none";
      }

      // Responsive 360° 3D circular turntable geometry (Desktop, Tablet, Mobile)
      const containerW = Math.min(W, 1440);
      const heroRightX = isDesktopView ? Math.min(containerW * 0.255, 370) : W * 0.85;
      const heroRightY = isDesktopView ? -14 : 0;
      const radiusX = isDesktopView
        ? Math.min(Math.max(W * 0.39, 495), 545)
        : W >= 640
        ? 430
        : 355;
      const radiusZ = isDesktopView ? 260 : W >= 640 ? 215 : 170;

      for (let i = 0; i < N; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        // Circular wrap in [-N/2, +N/2] across all packages
        let rawRel = (((i - rotPhase) % N) + N) % N;
        if (rawRel > N / 2) rawRel -= N;

        // Keep clean 8-slot angular spacing around the front arc while all 20 packages cycle through
        const theta = (rawRel / 8) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const targetX = sinT * radiusX;
        const targetY = (1 - cosT) * 12;
        const targetZ = (cosT - 1) * radiusZ;
        const targetRotY = Math.max(-44, Math.min(44, sinT * 38));
        const depthNorm = (cosT + 1) * 0.5;
        const baseScale = isDesktopView ? 0.78 + 0.28 * depthNorm : 0.76 + 0.24 * depthNorm;
        const backFade = 1 - smoothstep(2.15, 2.55, Math.abs(rawRel));
        const targetOpacity = (0.45 + 0.55 * depthNorm) * backFade;
        const targetZIdx = Math.round(20 + depthNorm * 70);

        if (i === 0) {
          const x = heroRightX * (1 - heroExit) + targetX * heroExit;
          const y = heroRightY * (1 - heroExit) + targetY * heroExit;
          const z = targetZ * heroExit;
          const rotY = -4 * (1 - heroExit) + targetRotY * heroExit;
          const sc = (isDesktopView ? 0.90 : 0.85) * (1 - heroExit) + baseScale * heroExit;
          const op = (isDesktopView ? 1 : heroExit) * (1 - heroExit) + targetOpacity * heroExit;
          cardEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${sc})`;
          cardEl.style.opacity = String(op);
          cardEl.style.zIndex = String(heroExit < 0.2 ? 50 : targetZIdx);
          cardEl.style.pointerEvents = op > 0.25 ? "auto" : "none";
        } else {
          const x = targetX * fanIn;
          const y = 36 * (1 - fanIn) + targetY * fanIn;
          const z = -260 * (1 - fanIn) + targetZ * fanIn;
          const rotY = targetRotY * fanIn;
          const sc = 0.76 * (1 - fanIn) + baseScale * fanIn;
          const op = targetOpacity * fanIn;
          cardEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${sc})`;
          cardEl.style.opacity = String(op);
          cardEl.style.zIndex = String(targetZIdx);
          cardEl.style.pointerEvents = op > 0.25 ? "auto" : "none";
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // 3. Foreground GSAP Entrance
  useGSAP(
    () => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const items = contentRef.current?.querySelectorAll("[data-hero-reveal]");
      if (items?.length) {
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative h-[340vh] bg-[#0d0f11] text-[#f5f3ef]"
    >
      {/* Unified Sticky Stage on ALL screens (Hero Banner -> 20-Package 360° 3D Turntable) */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-end"
      >
        {/* Showcase Light/Dark Canvas Backdrop (revealed as Hero exits upward) */}
        <div
          ref={showcaseBgRef}
          style={{ opacity: 0 }}
          className="absolute inset-0 z-[22] bg-[#fbf9f5] dark:bg-[#0d0f11] pointer-events-none transition-colors"
        />

        {/* Hero Background + Content Layer */}
        <div
          ref={heroLayerRef}
          className="absolute inset-0 z-[25] flex flex-col justify-end"
        >
          {/* Living Gulmarg Ridge Plate + Real Photographic Moving Gondola Cabins */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <div
              ref={plateRef}
              style={{ width: PLATE_W, height: PLATE_H, transformOrigin: "0 0" }}
              className="absolute left-0 top-0 will-change-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-gulmarg-plate.webp"
                alt="Snow-covered Apharwat ridge above Gulmarg with the gondola cable"
                className="absolute inset-0 w-full h-full block select-none"
              />
              <div ref={cabsRef} className="absolute inset-0 will-change-transform">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={cabYellowRef}
                  src="/images/cabin-yellow.webp"
                  alt=""
                  className="absolute left-0 top-0 will-change-transform drop-shadow-[0_12px_16px_rgba(20,30,50,0.35)]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={cabRedRef}
                  src="/images/cabin-red.webp"
                  alt=""
                  className="absolute left-0 top-0 will-change-transform drop-shadow-[0_12px_16px_rgba(20,30,50,0.35)]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={cabRedTopRef}
                  src="/images/cabin-red.webp"
                  alt=""
                  className="absolute left-0 top-0 will-change-transform drop-shadow-[0_12px_16px_rgba(20,30,50,0.35)]"
                />
              </div>
            </div>

            {/* Interactive 3D-Depth Snowfall Canvas */}
            <canvas
              ref={snowCanvasRef}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full z-[14]"
            />

            {/* Subtle Cinematic Scrims */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/92 via-[#08090a]/35 to-[#08090a]/30 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08090a]/85 via-[#08090a]/40 to-transparent z-10" />
            <div
              className="absolute inset-0 z-10"
              style={{
                background:
                  "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(8, 9, 10, 0.48) 100%)",
              }}
            />
          </div>

          {/* Left-Aligned Hero Content + Moved Gulmarg Ascent Card on Left */}
          <div
            ref={contentRef}
            className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-16 pt-24 pb-8 lg:pb-10 flex flex-col justify-end gap-6"
          >
            <div className="max-w-2xl lg:max-w-[52%]">
              <div data-hero-reveal className="mb-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#dc2626] text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)] label-caps text-[10px]">
                  Mata Vaishno Devi • Kashmir Valley • Leh-Ladakh
                </span>
              </div>

              <h1
                data-hero-reveal
                className="font-editorial text-4xl sm:text-6xl lg:text-[64px] leading-[1.06] tracking-[-0.02em] text-[#f5f3ef] mb-4"
              >
                Some journeys stay with you{" "}
                <span className="italic text-[#ef4444] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                  forever.
                </span>
              </h1>

              <p
                data-hero-reveal
                className="text-sm sm:text-base text-[#f5f3ef]/85 leading-relaxed max-w-xl mb-6 font-light"
              >
                Private mountain fleet, sacred darshan coordination, and bespoke Kashmir
                circuits orchestrated directly from Katra by Amit Thakur.
              </p>

              <ResponsiveButtonGroup data-hero-reveal className="flex flex-wrap items-center gap-3 mb-5">
                <Link
                  href="/kashmir-yatra"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white px-5 py-3 rounded-[4px] label-caps font-semibold transition-all duration-300 shadow-[0_0_24px_rgba(220, 38, 38,0.28)]"
                >
                  Explore Kashmir Yatra
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    "Jai Mata Di! I would like to enquire about the Kashmir & Divine Yatra (6N/7D) package."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CHAT"
                  className="inline-flex items-center gap-2 bg-[#171a1e]/85 hover:bg-[#25d366] text-[#25d366] hover:text-[#121517] border border-[#25d366]/55 px-4 py-3 rounded-[4px] label-caps font-semibold transition-colors duration-300"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>

                <a
                  href={SITE.telHref}
                  className="inline-flex items-center gap-2 bg-[#171a1e]/75 hover:bg-[#242930] text-[#f5f3ef] border border-white/20 hover:border-[#dc2626] px-4 py-3 rounded-[4px] label-caps transition-colors duration-300"
                >
                  <Phone className="w-3.5 h-3.5 text-[#ef4444]" />
                  {SITE.phone}
                </a>
              </ResponsiveButtonGroup>

              {/* Scroll-Linked Gulmarg Ascent Card (Moved to Left Side) */}
              <div
                data-hero-reveal
                className="inline-flex items-center gap-3.5 px-4 py-3 rounded-[8px] bg-[#0d0f11]/78 backdrop-blur-md border border-white/15"
              >
                <div className="w-[3px] h-11 rounded-full bg-white/20 relative overflow-hidden">
                  <div
                    ref={altBarRef}
                    style={{ transform: "scaleY(0.12)" }}
                    className="absolute inset-0 bg-[#ef4444] origin-bottom"
                  />
                </div>
                <div>
                  <p className="label-caps text-[9px] text-[#ef4444]">Gulmarg Ascent</p>
                  <p className="font-editorial text-xl text-[#f5f3ef] tabular-nums leading-tight">
                    {altitude.toLocaleString("en-IN")} m
                  </p>
                  <p className="text-[11px] text-[#a9adb5]">Apharwat Ridge</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Theme-Adaptive Benchmark Strip */}
          <div className="relative z-20 border-t border-[#121517]/10 dark:border-white/10 bg-[#fbf9f5]/92 dark:bg-[#08090a]/85 backdrop-blur-md text-[#121517] dark:text-[#f5f3ef] transition-colors">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8">
              <div>
                <p className="label-caps text-[#b91c1c] dark:text-[#a9adb5] text-[10px]">
                  Signature 6N/7D Circuit
                </p>
                <p className="font-editorial text-base sm:text-lg text-[#121517] dark:text-[#ef4444]">
                  Best Quote on enquiry
                </p>
              </div>
              <div>
                <p className="label-caps text-[#b91c1c] dark:text-[#a9adb5] text-[10px]">
                  Permitted Mountain Fleet
                </p>
                <p className="font-editorial text-base sm:text-lg text-[#121517] dark:text-[#f5f3ef]">
                  100% Commercial Yellow-Plate
                </p>
              </div>
              <div>
                <p className="label-caps text-[#b91c1c] dark:text-[#a9adb5] text-[10px]">
                  Direct Local Host
                </p>
                <p className="font-editorial text-base sm:text-lg text-[#121517] dark:text-[#f5f3ef]">
                  Amit Thakur • Katra HQ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Unified 3D Perspective Stage on ALL Screens (Desktop, Tablet, Mobile) */}
        <div
          aria-label="Featured Himalayan Tour Packages"
          className="flex absolute inset-0 z-[30] flex-col items-center justify-center pt-[86px] sm:pt-[82px] pointer-events-none"
        >
          {/* 3D Perspective Orbit Container (flat parent preserves per-card 3D perspective while using clean zIndex layering without Z-plane slicing) */}
          <div
            className="relative w-full h-[380px] sm:h-[430px] lg:h-[505px] flex items-center justify-center"
            style={{ perspective: "1100px" }}
          >
            {SHOWCASE_PACKAGES.map((pkg, idx) => (
              <Link
                key={pkg.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                href={`/packages/${pkg.slug}`}
                data-cursor="EXPLORE"
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  transform:
                    idx === 0
                      ? "translate3d(370px, -14px, 0) rotateY(-4deg) scale(0.90)"
                      : "translate3d(0, 36px, -260px) scale(0.76)",
                  transformStyle: "preserve-3d",
                }}
                className="group absolute w-[250px] h-[365px] sm:w-[295px] sm:h-[415px] lg:w-[355px] lg:h-[475px] rounded-[20px] overflow-hidden bg-white dark:bg-[#121518] text-[#121517] dark:text-[#f5f3ef] border border-[#121517]/12 dark:border-white/15 hover:border-[#dc2626] shadow-[0_24px_60px_-15px_rgba(18,21,23,0.2)] dark:shadow-[0_32px_70px_-15px_rgba(0,0,0,0.62)] flex flex-col justify-between will-change-transform transition-[border-color,background-color,color] duration-300"
              >
                <div className="relative shrink-0 h-[155px] sm:h-[185px] lg:h-[215px] w-full overflow-hidden bg-[#eae8e4] dark:bg-[#0d0f11]">
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    sizes="355px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/15 to-transparent dark:from-[#121518] dark:via-[#121518]/25 dark:to-transparent" />
                  <span className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.35)] label-caps text-[8px] sm:text-[9px]">
                    {pkg.badge}
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between min-h-0">
                  <div>
                    <p className="label-caps text-[8px] sm:text-[9px] text-[#b91c1c] dark:text-[#ef4444] flex items-center gap-1.5 mb-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      {pkg.duration}
                    </p>
                    <h3 className="font-editorial text-[17px] sm:text-xl lg:text-[22px] text-[#121517] dark:text-[#f5f3ef] leading-[1.2] line-clamp-2 min-h-[2.4em] mb-1.5">
                      {pkg.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#44474a] dark:text-[#a9adb5] flex items-start gap-1.5 line-clamp-2 leading-snug">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#b91c1c] dark:text-[#ef4444] shrink-0 mt-0.5" />
                      <span>{pkg.route}</span>
                    </p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-[#121517]/10 dark:border-white/10 flex items-end justify-between gap-2 shrink-0">
                    <div>
                      <span className="block font-editorial text-sm sm:text-base text-[#b91c1c] dark:text-[#ef4444] leading-tight">
                        Best Quote
                      </span>
                      <span className="block text-[9px] sm:text-[10px] text-[#75777a] dark:text-[#a9adb5]">
                        on enquiry
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-[4px] bg-[#121517] group-hover:bg-[#dc2626] dark:bg-[#dc2626] dark:group-hover:bg-[#b91c1c] text-white label-caps text-[8px] sm:text-[9px] font-semibold transition-colors">
                      View
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Centered CTA below 8-Package 3D Showcase (appears on scroll) */}
          <div
            ref={showcaseCtaRef}
            style={{ opacity: 0, pointerEvents: "none" }}
            className="mt-4 sm:mt-6"
          >
            <Link
              href="/packages"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#dc2626] dark:hover:bg-[#b91c1c] text-white label-caps text-[11px] font-semibold shadow-lg transition-colors"
            >
              Explore All {PACKAGES.length} Packages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
