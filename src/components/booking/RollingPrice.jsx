"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

function DigitWheel({ digit, index }) {
  const wheelRef = useRef(null);
  const mountedRef = useRef(false);
  const targetDigit = Number(digit);

  useEffect(() => {
    const el = wheelRef.current;
    if (!el || Number.isNaN(targetDigit)) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!mountedRef.current || prefersReduced) {
      mountedRef.current = true;
      gsap.set(el, { yPercent: -targetDigit * 10, y: 0 });
      return;
    }

    gsap.to(el, {
      yPercent: -targetDigit * 10,
      y: 0,
      duration: 0.52 + index * 0.045,
      ease: "power3.out",
      force3D: true,
      overwrite: "auto",
    });
  }, [targetDigit, index]);

  return (
    <span className="inline-block h-[1.15em] overflow-hidden align-bottom leading-[1.15em]">
      <span ref={wheelRef} className="flex flex-col will-change-transform">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1.15em] leading-[1.15em]">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Google-style GSAP rolling-digit odometer price display.
 */
export default function RollingPrice({ value }) {
  if (value === null || value === undefined) {
    return <span>Best Quote on Confirmation</span>;
  }

  const formatted = Number(value).toLocaleString("en-IN");
  const chars = formatted.split("");

  return (
    <span className="inline-flex items-baseline tabular-nums">
      <span>₹</span>
      {chars.map((ch, idx) =>
        /\d/.test(ch) ? (
          <DigitWheel key={`d-${chars.length - idx}`} digit={ch} index={idx} />
        ) : (
          <span key={`sep-${idx}`} className="inline-block">
            {ch}
          </span>
        )
      )}
      <span>/-</span>
    </span>
  );
}
