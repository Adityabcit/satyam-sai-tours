"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faqs";
import SplitHeading from "@/components/motion/SplitHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const listRef = useRef(null);
  const answerRefs = useRef([]);

  useGSAP(
    () => {
      const el = listRef.current;
      if (!el) return;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const items = el.querySelectorAll("[data-faq-item]");
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: listRef }
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    answerRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const isOpen = openIndex === idx;
      if (prefersReduced) {
        panel.style.height = isOpen ? "auto" : "0px";
        panel.style.opacity = isOpen ? "1" : "0";
        return;
      }

      if (isOpen) {
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0, y: -6 },
          { height: "auto", opacity: 1, y: 0, duration: 0.38, ease: "power3.out" }
        );
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.28,
          ease: "power2.inOut",
        });
      }
    });
  }, [openIndex]);

  return (
    <section className="py-20 lg:py-28 bg-[#f5f3ef] border-t border-[#121517]/8">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="label-caps text-[#725b38] mb-3">Yatra &amp; Travel Clarity</p>
          <SplitHeading
            text="Pilgrim & Traveler FAQs"
            highlightWord="FAQs"
            className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight"
          />
        </div>

        <div ref={listRef} className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                data-faq-item
                className={`bg-white border rounded-[6px] overflow-hidden transition-colors duration-300 ${
                  isOpen ? "border-[#c5a880]" : "border-[#121517]/10 hover:border-[#c5a880]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left !bg-transparent hover:!bg-[#f5f3ef] dark:hover:!bg-[#242930] transition-colors group"
                >
                  <span className="font-editorial text-lg sm:text-xl text-[#121517] dark:text-[#f5f3ef] group-hover:text-[#725b38] dark:group-hover:text-[#e0aa3e] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#725b38] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#e0aa3e]" : ""
                    }`}
                  />
                </button>
                <div
                  ref={(el) => {
                    answerRefs.current[idx] = el;
                  }}
                  style={{ height: idx === 0 ? "auto" : 0, opacity: idx === 0 ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-[#44474a] leading-relaxed border-t border-[#121517]/6">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
