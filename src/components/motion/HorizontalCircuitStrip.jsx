"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const CIRCUIT_CHAPTERS = [
  {
    day: "DAY 01",
    title: "Katra Arrival & RFID Prep",
    location: "Railway Road, Katra",
    image: "/images/katra-foothills.jpg",
    summary:
      "Station reception by Amit Thakur's ground team, 3-star hotel check-in, and SMVDSB RFID card registration.",
  },
  {
    day: "DAY 02",
    title: "Mata Vaishno Devi Bhawan",
    location: "Trikuta Parvat • 5,200 FT",
    image: "/images/vaishno-devi-bhawan.jpg",
    summary:
      "Holy Pindies darshan via trek, battery car, or helicopter, followed by Bhairon Ghati ropeway.",
  },
  {
    day: "DAY 03",
    title: "Shiv Khori & Baba Dhansar",
    location: "Reasi Holy Circuit",
    image: "/images/shiv-khori-cave.jpg",
    summary:
      "Natural limestone Swayambhu Shivling cave shrine and emerald Karua Jheel waterfall springs.",
  },
  {
    day: "DAY 04",
    title: "Chenab Highway & Peeda Halt",
    location: "NH-44 • Banihal Tunnel",
    image: "/images/pahalgam-lidder.jpg",
    summary:
      "Scenic Chenab Valley transit with signature Desi Ghee Rajma Chawal halt at Peeda into Srinagar.",
  },
  {
    day: "DAY 05",
    title: "Gulmarg Gondola & Snowfields",
    location: "Apharwat Peak • 13,780 FT",
    image: "/images/gulmarg-gondola.jpg",
    summary:
      "Asia's highest operating cable car across Tangmarg pine forests to Kongdoori & Apharwat Peak.",
  },
  {
    day: "DAY 06",
    title: "Mughal Gardens & Dal Lake",
    location: "Srinagar • Dal Basin",
    image: "/images/dal-lake-sunset.jpg",
    summary:
      "Shankaracharya Temple, Nishat & Shalimar Gardens, and 1-hour sunset wooden Shikara cruise.",
  },
  {
    day: "DAY 07",
    title: "Kehwa Farewell & Departure",
    location: "Srinagar Airport (SXR)",
    image: "/images/dal-lake-morning.jpg",
    summary:
      "Morning Kashmiri breakfast & Kehwa followed by punctual airport or return highway transfer.",
  },
];

export default function HorizontalCircuitStrip() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const imageWrapRef = useRef(null);
  const copyRef = useRef(null);
  const progressBarRef = useRef(null);

  const total = CIRCUIT_CHAPTERS.length;
  const active = CIRCUIT_CHAPTERS[activeIdx];

  const goTo = (nextIdx, dir = null) => {
    const normalized = ((nextIdx % total) + total) % total;
    if (normalized === activeIdx) return;
    setDirection(dir !== null ? dir : normalized > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        scaleX: (activeIdx + 1) / total,
        duration: prefersReduced ? 0 : 0.45,
        ease: "power3.out",
      });
    }

    if (prefersReduced) return;

    if (imageWrapRef.current) {
      gsap.fromTo(
        imageWrapRef.current,
        { opacity: 0, x: direction * 36, scale: 1.06 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }

    if (copyRef.current) {
      gsap.fromTo(
        copyRef.current.children,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [activeIdx, direction, total]);

  return (
    <section className="py-16 lg:py-24 bg-[#f5f3ef] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] overflow-hidden border-y border-[#121517]/10 dark:border-[#262c34] transition-colors">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="label-caps text-[#b91c1c] dark:text-[#dc2626] mb-2">
              Interactive 7-Day Sequence
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef]">
              Katra to Kashmir{" "}
              <span className="italic text-[#b91c1c] dark:text-[#dc2626]">
                in Seven Chapters
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-auto shrink-0">
            <Link
              href="/kashmir-yatra"
              className="inline-flex items-center gap-2 label-caps text-[10px] text-[#b91c1c] hover:text-[#121517] dark:text-[#dc2626] dark:hover:text-white border-b border-[#b91c1c]/40 dark:border-[#dc2626]/40 pb-1 whitespace-nowrap shrink-0 transition-colors"
            >
              Full 7-Day Stepper <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={() => goTo(activeIdx - 1, -1)}
                className="w-10 h-10 rounded-full border border-[#121517]/15 dark:border-white/15 bg-white dark:bg-[#171a1e] hover:border-[#dc2626] hover:bg-[#dc2626] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={() => goTo(activeIdx + 1, 1)}
                className="w-10 h-10 rounded-full border border-[#121517]/15 dark:border-white/15 bg-white dark:bg-[#171a1e] hover:border-[#dc2626] hover:bg-[#dc2626] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Featured GSAP Slider Stage */}
        <div className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[14px] overflow-hidden shadow-atelier grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-[#eae8e4] dark:bg-[#121518]">
            <div ref={imageWrapRef} className="relative w-full h-full">
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/65 via-transparent to-transparent" />
            </div>
            <span className="absolute top-4 left-4 px-3 py-1.5 rounded-[4px] bg-[#dc2626] text-white label-caps text-[10px] font-semibold shadow-md">
              {active.day} / 0{total}
            </span>
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d0f11]/75 backdrop-blur-md text-white text-xs border border-white/15">
              <MapPin className="w-3.5 h-3.5 text-[#ef4444]" />
              {active.location}
            </span>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div ref={copyRef} className="space-y-4">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                Chapter {activeIdx + 1} of {total} • {active.day}
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl text-[#121517] dark:text-[#f5f3ef] leading-tight">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                {active.summary}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#121517]/10 dark:border-white/10">
              <div className="w-full h-[3px] bg-[#121517]/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div
                  ref={progressBarRef}
                  style={{ transform: `scaleX(${1 / total})` }}
                  className="w-full h-full bg-[#dc2626] origin-left"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
                  Select Day Below or Use Arrows
                </span>
                <Link
                  href="/packages/kashmir-divine-yatra"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#dc2626] dark:hover:bg-[#b91c1c] text-white label-caps text-[10px] transition-colors"
                >
                  View Itinerary
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Chapter Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {CIRCUIT_CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={ch.day}
                type="button"
                onClick={() => goTo(idx)}
                className={`text-left p-3.5 rounded-[8px] border transition-all duration-300 ${
                  isActive
                    ? "bg-[#121517] dark:bg-[#dc2626] text-white border-[#121517] dark:border-[#dc2626] shadow-md -translate-y-0.5"
                    : "bg-white dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/10 dark:border-[#262c34] hover:border-[#dc2626]"
                }`}
              >
                <span
                  className={`block label-caps text-[9px] mb-1 ${
                    isActive
                      ? "text-[#ef4444] dark:text-white/90"
                      : "text-[#b91c1c] dark:text-[#ef4444]"
                  }`}
                >
                  {ch.day}
                </span>
                <span className="block font-editorial text-sm leading-snug line-clamp-2">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
