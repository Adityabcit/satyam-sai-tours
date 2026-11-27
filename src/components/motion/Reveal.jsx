"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 32,
  duration = 0.85,
  stagger = 0,
  variant = "fade",
}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      if (variant === "clip") {
        gsap.fromTo(
          el,
          {
            clipPath: "polygon(0% 18%, 100% 0%, 100% 82%, 0% 100%)",
            scale: 0.96,
            opacity: 0.25,
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            scale: 1,
            opacity: 1,
            duration: 1.15,
            delay,
            ease: "power4.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );
        const imgs = el.querySelectorAll("img");
        if (imgs.length) {
          gsap.fromTo(
            imgs,
            { scale: 1.14, rotate: 0.6 },
            {
              scale: 1,
              rotate: 0,
              duration: 1.25,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
        return;
      }

      if (variant === "parallax") {
        gsap.to(el, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
        return;
      }

      const targets = stagger > 0 ? el.children : el;
      gsap.from(targets, {
        y,
        rotateX: stagger > 0 ? -12 : 0,
        opacity: 0,
        duration,
        delay,
        stagger: stagger > 0 ? stagger : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [variant] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
