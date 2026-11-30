"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

export default function CinematicHero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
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

  // 2. Real Photographic Gondola Cabins Riding the Cable + Mouse Depth + Scroll Ascent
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
      const rect = hero.getBoundingClientRect();
      const track = Math.max(hero.offsetHeight - window.innerHeight, 1);
      const p = Math.min(1, Math.max(0, -rect.top / track));
      const e = p * p * (3 - 2 * p);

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
      className="relative h-[165vh] bg-[#0d0f11] text-[#f5f3ef]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-end"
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

          {/* Subtle Cinematic Scrims (high-contrast text legibility over sunlit snow) */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/92 via-[#08090a]/35 to-[#08090a]/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090a]/80 via-[#08090a]/35 to-transparent z-10" />
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(8, 9, 10, 0.48) 100%)",
            }}
          />
        </div>

        {/* Clean, Focused Editorial Hero Content */}
        <div
          ref={contentRef}
          className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-16 pb-8 lg:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <div data-hero-reveal className="mb-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#dc2626] text-white shadow-[0_4px_16px_rgba(220,38,38,0.35)] label-caps text-[10px]">
                Mata Vaishno Devi • Kashmir Valley • Leh-Ladakh
              </span>
            </div>

            <h1
              data-hero-reveal
              className="font-editorial text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] tracking-[-0.02em] text-[#f5f3ef] mb-4"
            >
              Some journeys stay with you{" "}
              <span className="italic text-[#ef4444] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">forever.</span>
            </h1>

            <p
              data-hero-reveal
              className="text-sm sm:text-base text-[#f5f3ef]/85 leading-relaxed max-w-xl mb-7 font-light"
            >
              Private mountain fleet, sacred darshan coordination, and bespoke Kashmir
              circuits orchestrated directly from Katra by Amit Thakur.
            </p>

            <div
              data-hero-reveal
              className="flex flex-wrap items-center gap-3"
            >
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
            </div>
          </div>

          {/* Scroll-Linked Gondola Altitude Gauge (spaced clear of bottom-right WhatsApp pill) */}
          <div
            data-hero-reveal
            className="hidden lg:flex items-center gap-4 p-4 lg:mb-24 rounded-[8px] bg-[#0d0f11]/75 backdrop-blur-md border border-white/15 shrink-0"
          >
            <div className="w-[3px] h-16 rounded-full bg-white/20 relative overflow-hidden">
              <div
                ref={altBarRef}
                style={{ transform: "scaleY(0.12)" }}
                className="absolute inset-0 bg-[#ef4444] origin-bottom"
              />
            </div>
            <div>
              <p className="label-caps text-[9px] text-[#ef4444]">Gulmarg Ascent</p>
              <p className="font-editorial text-2xl text-[#f5f3ef] tabular-nums">
                {altitude.toLocaleString("en-IN")} m
              </p>
              <p className="text-[11px] text-[#a9adb5]">Apharwat Ridge</p>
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
    </section>
  );
}
