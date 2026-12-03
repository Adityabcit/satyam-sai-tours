"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export default function HeroFeatureDeck({
  slides = [],
  eyebrow = "Featured",
  darkGlass = false,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const imgRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);

  const total = slides.length;
  const active = slides[activeIdx] || slides[0];

  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [total, paused]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (progressRef.current) {
      gsap.killTweensOf(progressRef.current);
      if (prefersReduced || paused || total <= 1) {
        gsap.set(progressRef.current, { scaleX: 1 });
      } else {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 3.7, ease: "none" }
        );
      }
    }

    if (prefersReduced) return;

    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0.35, scale: 1.09 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }

    if (textRef.current) {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [activeIdx, paused, total]);

  if (!active) return null;

  const go = (delta) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative rounded-[14px] overflow-hidden border transition-colors ${
        darkGlass
          ? "bg-[#0d0f11]/82 backdrop-blur-md text-[#f5f3ef] border-white/15 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)]"
          : "bg-[#fbf9f5] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/12 dark:border-[#262c34] shadow-[0_24px_56px_-16px_rgba(18,21,23,0.16)]"
      }`}
    >
      {/* Top Photographic Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121518]">
        <div ref={imgRef} className="relative w-full h-full">
          <Image
            src={active.image}
            alt={active.title}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/85 via-[#0d0f11]/20 to-transparent" />
        </div>

        {/* Top Badges + Controls */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white label-caps text-[9px] font-semibold shadow-sm">
            <Sparkles className="w-3 h-3" />
            {active.badge}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous featured item"
              onClick={() => go(-1)}
              className="w-7 h-7 rounded-full bg-[#0d0f11]/70 hover:bg-[#dc2626] text-white border border-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next featured item"
              onClick={() => go(1)}
              className="w-7 h-7 rounded-full bg-[#0d0f11]/70 hover:bg-[#dc2626] text-white border border-white/20 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
          <span className="label-caps text-[9px] text-white/90 bg-[#0d0f11]/65 backdrop-blur-sm px-2.5 py-1 rounded-[4px] border border-white/10">
            {eyebrow} • 0{activeIdx + 1} / 0{total}
          </span>
          {active.meta && (
            <span className="label-caps text-[9px] text-[#ef4444] bg-[#0d0f11]/75 backdrop-blur-sm px-2.5 py-1 rounded-[4px] border border-white/10">
              {active.meta}
            </span>
          )}
        </div>

        {/* GSAP Auto-Advance Progress Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/15">
          <div
            ref={progressRef}
            className="w-full h-full bg-[#dc2626] origin-left"
          />
        </div>
      </div>

      {/* Bottom Details */}
      <div className="p-5 flex items-end justify-between gap-4">
        <div ref={textRef} className="min-w-0 space-y-1">
          <h3
            className={`font-editorial text-xl sm:text-2xl leading-snug truncate ${
              darkGlass ? "text-[#f5f3ef]" : "text-[#121517] dark:text-[#f5f3ef]"
            }`}
          >
            {active.title}
          </h3>
          <p
            className={`text-xs truncate ${
              darkGlass ? "text-[#a9adb5]" : "text-[#44474a] dark:text-[#a9adb5]"
            }`}
          >
            {active.subtitle}
          </p>
        </div>

        {active.href && (
          <Link
            href={active.href}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps text-[9px] font-semibold shrink-0 transition-colors"
          >
            {active.ctaLabel || "Explore"}
            <ArrowRight className="w-3 h-3" />
          </Link>
        )}
      </div>

      {/* Interactive Dots */}
      {total > 1 && (
        <div className="px-5 pb-4 flex items-center gap-1.5">
          {slides.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIdx
                  ? "w-6 bg-[#dc2626]"
                  : darkGlass
                  ? "w-1.5 bg-white/25 hover:bg-white/50"
                  : "w-1.5 bg-[#121517]/20 dark:bg-white/25 hover:bg-[#dc2626]/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
