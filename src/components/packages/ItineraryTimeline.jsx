"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ItineraryTimeline({ itinerary }) {
  const listRef = useRef(null);
  const progressStemRef = useRef(null);

  useGSAP(
    () => {
      const el = listRef.current;
      if (!el) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      // Scrubbed vertical gold progress stem
      if (progressStemRef.current) {
        gsap.fromTo(
          progressStemRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 72%",
              end: "bottom 75%",
              scrub: 1,
            },
          }
        );
      }

      const cards = el.querySelectorAll("[data-day-card]");
      const nodes = el.querySelectorAll("[data-day-node]");

      cards.forEach((card, i) => {
        gsap.from(card, {
          x: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });

        if (nodes[i]) {
          gsap.fromTo(
            nodes[i],
            { scale: 0.7, backgroundColor: "#fbf9f5" },
            {
              scale: 1.15,
              backgroundColor: "#dc2626",
              duration: 0.4,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: listRef }
  );

  return (
    <div ref={listRef} className="relative pl-8 sm:pl-12 space-y-6">
      {/* Static Hairline Stem (starts cleanly at Day 01 circle center & ends at last circle center) */}
      <div
        aria-hidden="true"
        className="absolute left-[11px] sm:left-[19px] top-9 bottom-9 w-[2px] bg-[#c4c7c9]/50"
      />
      {/* GSAP Scrubbed Gold Progress Stem */}
      <div
        ref={progressStemRef}
        aria-hidden="true"
        style={{ transform: "scaleY(0)" }}
        className="absolute left-[11px] sm:left-[19px] top-9 bottom-9 w-[2px] bg-gradient-to-b from-[#dc2626] via-[#dc2626] to-[#bc2c2c] origin-top"
      />

      {itinerary.map((item) => (
        <div
          key={item.day}
          data-day-card
          className="relative bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-7 shadow-atelier atelier-card"
        >
          {/* Timeline Node */}
          <span
            data-day-node
            aria-hidden="true"
            className="absolute -left-[27px] sm:-left-[35px] top-7 w-4 h-4 rounded-full bg-[#fbf9f5] border-2 border-[#dc2626] shadow-[0_0_10px_rgba(220, 38, 38,0.35)] z-10"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-3">
              <span className="font-editorial italic text-2xl sm:text-3xl text-[#b91c1c]">
                Day {item.day}
              </span>
              <span className="px-2.5 py-0.5 rounded-[4px] bg-[#f5f3ef] border border-[#dc2626]/40 label-caps text-[9px] text-[#b91c1c]">
                {item.tag}
              </span>
            </div>
          </div>

          <h3 className="font-editorial text-2xl text-[#121517] mb-2">
            {item.title}
          </h3>
          <p className="text-sm sm:text-base text-[#44474a] leading-relaxed mb-4">
            {item.description}
          </p>

          {item.highlights?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#121517]/8">
              {item.highlights.map((h) => (
                <span
                  key={h}
                  className="label-caps text-[9px] text-[#44474a] bg-[#f5f3ef] px-2.5 py-1 rounded-[4px]"
                >
                  ✦ {h}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
