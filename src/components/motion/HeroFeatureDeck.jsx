"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export default function HeroFeatureDeck({
  slides = [],
  eyebrow = "Featured",
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const swipeStartX = useRef(null);

  const total = slides.length;

  // Calm automatic cycling every 5.2s (pauses on hover)
  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 5200);
    return () => clearInterval(timer);
  }, [total, paused]);

  // GSAP 3D fanned card stack choreography
  useEffect(() => {
    if (!total) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const winW = typeof window !== "undefined" ? window.innerWidth : 1024;
    const isNarrow = winW < 640;
    const fanX = winW < 380 ? 14 : isNarrow ? 20 : 34;
    const dur = prefersReduced ? 0 : 0.85;

    slides.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      const rel = (idx - activeIdx + total) % total;

      let x = 0;
      let y = 0;
      let z = -40;
      let rot = 0;
      let sc = 0.84;
      let op = 0;
      let zIdx = 5;

      if (rel === 0) {
        x = 0;
        y = 0;
        z = 24;
        rot = 0;
        sc = 1;
        op = 1;
        zIdx = 30;
      } else if (rel === 1) {
        x = fanX;
        y = 14;
        z = -16;
        rot = isNarrow ? 5 : 6.5;
        sc = 0.9;
        op = 0.94;
        zIdx = 20;
      } else if (rel === total - 1) {
        x = -fanX;
        y = 12;
        z = -16;
        rot = isNarrow ? -5 : -6.5;
        sc = 0.9;
        op = 0.94;
        zIdx = 20;
      } else {
        x = 0;
        y = 22;
        z = -48;
        rot = rel % 2 === 0 ? 3 : -3;
        sc = 0.82;
        op = 0;
        zIdx = 5;
      }

      el.style.zIndex = String(zIdx);
      el.style.pointerEvents = op > 0.2 ? "auto" : "none";

      gsap.to(el, {
        x,
        y,
        z,
        rotation: rot,
        scale: sc,
        opacity: op,
        duration: dur,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, [activeIdx, slides, total]);

  // Subtle GSAP pointer 3D tilt on desktop
  const handlePointerMove = (e) => {
    if (typeof window === "undefined" || window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(stage, {
      rotateY: nx * 8,
      rotateX: -ny * 6,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePointerLeave = () => {
    setPaused(false);
    swipeStartX.current = null;
    const stage = stageRef.current;
    if (!stage) return;
    gsap.to(stage, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handlePointerDown = (e) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartX.current === null || total <= 1) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) >= 36) {
      setActiveIdx((prev) => (dx < 0 ? (prev + 1) % total : (prev - 1 + total) % total));
    }
  };

  if (!total) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative flex flex-col items-center select-none touch-pan-y"
      style={{ perspective: "1100px" }}
    >
      {/* 3D Fanned Card Stage */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[232px] min-[380px]:max-w-[275px] sm:max-w-[355px] h-[290px] min-[380px]:h-[320px] sm:h-[370px] mx-auto"
        style={{ transformStyle: "preserve-3d" }}
      >
        {slides.map((slide, idx) => {
          const isFront = idx === activeIdx;
          return (
            <div
              key={`${slide.title}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!isFront) setActiveIdx(idx);
              }}
              style={{
                opacity: idx === 0 ? 1 : 0,
                transformOrigin: "center bottom",
              }}
              className={`absolute inset-0 rounded-[18px] overflow-hidden border transition-shadow duration-300 ${
                isFront
                  ? "shadow-[0_28px_60px_-14px_rgba(18,21,23,0.45)] border-white/25 dark:border-white/20"
                  : "shadow-[0_18px_40px_-12px_rgba(18,21,23,0.3)] border-white/15 cursor-pointer"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                sizes="(max-width: 640px) 275px, 355px"
                className="object-cover pointer-events-none"
              />
              {/* Rich bottom scrim for razor-sharp text contrast over bright snow/vehicles */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#08090a]/70 via-45% to-black/20 pointer-events-none" />

              {/* Single-Line Top Badges */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-2.5 py-1 rounded-full bg-[#dc2626] text-white label-caps text-[8.5px] font-semibold shadow-md whitespace-nowrap truncate max-w-[54%]">
                  {slide.badge}
                </span>
                {slide.meta && (
                  <span className="px-2.5 py-1 rounded-full bg-[#0d0f11]/80 backdrop-blur-md text-white label-caps text-[8.5px] border border-white/20 whitespace-nowrap truncate max-w-[44%]">
                    {slide.meta}
                  </span>
                )}
              </div>

              {/* Bottom Editorial Caption & Action Button */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="inline-block px-2 py-0.5 rounded-[4px] bg-[#0d0f11]/75 border border-white/10 label-caps text-[8px] sm:text-[8.5px] text-[#fca5a5] whitespace-nowrap mb-1.5">
                    {eyebrow} • 0{idx + 1} / 0{total}
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl text-white leading-snug line-clamp-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                    {slide.title}
                  </h3>
                  <p className="text-[11px] text-white/85 truncate mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {slide.subtitle}
                  </p>
                </div>

                {slide.href && isFront && (
                  <Link
                    href={slide.href}
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    className="relative z-40 inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#dc2626] hover:bg-[#b91c1c] !text-white label-caps text-[9px] font-semibold shrink-0 shadow-md transition-colors"
                  >
                    {slide.ctaLabel || "Explore"}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
