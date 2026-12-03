"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord = "",
  highlightClass = "italic text-[#b91c1c]",
  variant = "rise", // rise | scrub
}) {
  const headingRef = useRef(null);

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const words = el.querySelectorAll("[data-split-word]");
      if (!words.length) return;

      if (variant === "scrub") {
        gsap.fromTo(
          words,
          { opacity: 0.2, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 42%",
              scrub: 0.7,
            },
          }
        );
        return;
      }

      gsap.from(words, {
        yPercent: 115,
        rotateX: -28,
        opacity: 0,
        transformOrigin: "50% 100%",
        duration: 0.85,
        stagger: 0.055,
        ease: "power4.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: headingRef, dependencies: [variant] }
  );

  const words = text.split(" ");

  return (
    <Tag ref={headingRef} className={className} style={{ perspective: "800px" }}>
      {words.map((word, wIdx) => {
        const isHighlight =
          highlightWord &&
          word.toLowerCase().replace(/[^a-z]/g, "") ===
            highlightWord.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <span
            key={`${word}-${wIdx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.06em] mr-[0.20em] last:mr-0"
          >
            <span
              data-split-word
              className={`inline-block ${isHighlight ? highlightClass : ""}`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
