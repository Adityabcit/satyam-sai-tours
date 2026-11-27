"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CIRCUIT_CHAPTERS = [
  {
    day: "DAY 01",
    title: "Katra Arrival & RFID Prep",
    location: "Railway Road, Katra",
    image: "/images/katra-foothills.jpg",
    summary: "Station reception by Amit Thakur's ground team, 3-star hotel check-in, and SMVDSB RFID card registration.",
  },
  {
    day: "DAY 02",
    title: "Mata Vaishno Devi Bhawan",
    location: "Trikuta Parvat • 5,200 FT",
    image: "/images/vaishno-devi-bhawan.jpg",
    summary: "Holy Pindies darshan via trek, battery car, or helicopter, followed by Bhairon Ghati ropeway.",
  },
  {
    day: "DAY 03",
    title: "Shiv Khori & Baba Dhansar",
    location: "Reasi Holy Circuit",
    image: "/images/shiv-khori-cave.jpg",
    summary: "Natural limestone Swayambhu Shivling cave shrine and emerald Karua Jheel waterfall springs.",
  },
  {
    day: "DAY 04",
    title: "Chenab Highway & Peeda Halt",
    location: "NH-44 • Banihal Tunnel",
    image: "/images/pahalgam-lidder.jpg",
    summary: "Scenic Chenab Valley transit with signature Desi Ghee Rajma Chawal halt at Peeda into Srinagar.",
  },
  {
    day: "DAY 05",
    title: "Gulmarg Gondola & Snowfields",
    location: "Apharwat Peak • 13,780 FT",
    image: "/images/gulmarg-gondola.jpg",
    summary: "Asia's highest operating cable car across Tangmarg pine forests to Kongdoori & Apharwat Peak.",
  },
  {
    day: "DAY 06",
    title: "Mughal Gardens & Dal Lake",
    location: "Srinagar • Dal Basin",
    image: "/images/dal-lake-sunset.jpg",
    summary: "Shankaracharya Temple, Nishat & Shalimar Gardens, and 1-hour sunset wooden Shikara cruise.",
  },
  {
    day: "DAY 07",
    title: "Kehwa Farewell & Departure",
    location: "Srinagar Airport (SXR)",
    image: "/images/dal-lake-morning.jpg",
    summary: "Morning Kashmiri breakfast & Kehwa followed by punctual airport or return highway transfer.",
  },
];

export default function HorizontalCircuitStrip() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const progress = progressRef.current;
      if (!section || !track) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const scrollAmount = track.scrollWidth - window.innerWidth + 128;
        if (scrollAmount <= 0) return;

        const cards = track.querySelectorAll("[data-circuit-card]");
        const skewSetter = gsap.quickSetter(cards, "skewX", "deg");
        const clamp = gsap.utils.clamp(-4, 4);

        gsap.to(track, {
          x: -scrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 116px",
            pin: true,
            scrub: 1,
            end: () => `+=${scrollAmount}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                gsap.set(progress, { scaleX: self.progress });
              }
              const velocity = clamp(self.getVelocity() / -400);
              skewSetter(velocity);
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-20 bg-[#f5f3ef] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] overflow-hidden border-y border-[#121517]/10 dark:border-[#262c34] transition-colors"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="label-caps text-[#725b38] dark:text-[#e0aa3e] mb-2">
            Scroll-Driven 7-Day Sequence
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef]">
            Katra to Kashmir <span className="italic text-[#725b38] dark:text-[#e0aa3e]">in Seven Chapters</span>
          </h2>
        </div>
        <div className="flex flex-col sm:items-end gap-2">
          <Link
            href="/kashmir-yatra"
            className="inline-flex items-center gap-2 label-caps text-[10px] text-[#725b38] hover:text-[#121517] dark:text-[#e0aa3e] dark:hover:text-white border-b border-[#725b38]/40 dark:border-[#e0aa3e]/40 pb-1 self-start sm:self-auto transition-colors"
          >
            Full 7-Day Stepper <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="hidden lg:block w-44 h-[2px] bg-[#121517]/12 dark:bg-[#262c34] overflow-hidden rounded-full">
            <div
              ref={progressRef}
              style={{ transform: "scaleX(0)" }}
              className="w-full h-full bg-[#c5a880] dark:bg-[#e0aa3e] origin-left"
            />
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-6 px-5 sm:px-8 lg:px-16 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0"
      >
        {CIRCUIT_CHAPTERS.map((ch) => (
          <article
            key={ch.day}
            data-circuit-card
            data-cursor="EXPLORE"
            className="w-[290px] sm:w-[340px] lg:w-[380px] shrink-0 bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] hover:border-[#c5a880] dark:hover:border-[#e0aa3e]/70 rounded-[8px] overflow-hidden shadow-atelier transition-colors group"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={ch.image}
                alt={ch.title}
                fill
                sizes="380px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#0d0f11]/90 text-[#e0aa3e] label-caps text-[9px] border border-[#e0aa3e]/30">
                {ch.day}
              </span>
            </div>
            <div className="p-5 space-y-2">
              <p className="label-caps text-[9px] text-[#725b38] dark:text-[#a9adb5]">{ch.location}</p>
              <h3 className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef]">{ch.title}</h3>
              <p className="text-xs text-[#44474a] dark:text-[#a9adb5] leading-relaxed">{ch.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
