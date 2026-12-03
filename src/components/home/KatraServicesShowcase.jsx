"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function KatraServicesShowcase() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const dossierRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = SERVICES.length;
  const active = SERVICES[activeIdx] || SERVICES[0];

  const selectService = (nextIdx, dir = null) => {
    const normalized = ((nextIdx % total) + total) % total;
    if (normalized === activeIdx) return;
    setDirection(dir !== null ? dir : normalized > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const stage = section.querySelector("[data-srv-stage]");
      const thumbs = section.querySelectorAll("[data-srv-thumb]");
      if (stage) {
        gsap.fromTo(
          stage,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
      if (thumbs.length) {
        gsap.fromTo(
          thumbs,
          { y: 24, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { opacity: 0.35, x: direction * 28, scale: 1.07 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }

    if (dossierRef.current) {
      gsap.fromTo(
        dossierRef.current.children,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [activeIdx, direction]);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-24 bg-[#fbf9f5] dark:bg-[#0d0f11] border-b border-[#121517]/10 dark:border-white/10 transition-colors"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
              <Sparkles className="w-3.5 h-3.5" />
              ISO-Certified Pilgrim &amp; VIP Concierge
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef] tracking-tight">
              Katra{" "}
              <span className="italic text-[#b91c1c] dark:text-[#dc2626]">
                Special Services
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] max-w-2xl">
              Direct ground coordination from Railway Road, Katra across Helicopter shuttles,
              VIP Darshan, Budget-to-5-Star hotels, Corporate MICE, and Postpaid SIM support.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous service"
                onClick={() => selectService(activeIdx - 1, -1)}
                className="w-10 h-10 rounded-full border border-[#121517]/15 dark:border-white/15 bg-white dark:bg-[#171a1e] hover:border-[#dc2626] hover:bg-[#dc2626] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next service"
                onClick={() => selectService(activeIdx + 1, 1)}
                className="w-10 h-10 rounded-full border border-[#121517]/15 dark:border-white/15 bg-white dark:bg-[#171a1e] hover:border-[#dc2626] hover:bg-[#dc2626] hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#121517]/15 dark:border-white/15 bg-white dark:bg-[#171a1e] hover:border-[#dc2626] label-caps text-[10px] text-[#121517] dark:text-[#f5f3ef] hover:text-[#dc2626] transition-colors shrink-0"
            >
              All Services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Main GSAP Photographic Spotlight Card */}
        <div
          data-srv-stage
          className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-white/10 rounded-[16px] overflow-hidden shadow-atelier grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Photographic Stage */}
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-[#eae8e4] dark:bg-[#121518]">
            <div ref={photoRef} className="relative w-full h-full">
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/80 via-[#0d0f11]/20 to-transparent" />
            </div>

            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#dc2626] text-white label-caps text-[10px] font-semibold shadow-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              {active.code}
            </span>

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div>
                <p className="label-caps text-[9px] text-[#ef4444] mb-1">
                  0{activeIdx + 1} / 0{total} • Katra Ground Desk
                </p>
                <p className="font-editorial text-xl sm:text-2xl text-white leading-snug">
                  {active.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Dossier */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div ref={dossierRef} className="space-y-4">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                Concierge Protocol • {active.code}
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl text-[#121517] dark:text-[#f5f3ef] leading-tight">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                {active.description}
              </p>

              <ul className="space-y-2.5 pt-2">
                {active.details.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#121517] dark:text-[#f5f3ef]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#dc2626]/12 text-[#dc2626] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ResponsiveButtonGroup className="pt-5 border-t border-[#121517]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={getWhatsAppUrl(active.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#25d366] dark:hover:bg-[#25d366] text-white label-caps text-[10px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] hover:text-[#121517] dark:hover:text-white transition-colors"
              >
                Full Service Dossier
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </ResponsiveButtonGroup>
          </div>
        </div>

        {/* 6 Photographic Service Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {SERVICES.map((srv, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={srv.id}
                type="button"
                data-srv-thumb
                onClick={() => selectService(idx)}
                className={`group flex flex-col justify-start text-left rounded-[10px] overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? "border-[#dc2626] ring-2 ring-[#dc2626]/25 bg-[#121517] dark:bg-[#dc2626] text-white -translate-y-1 shadow-lg"
                    : "border-[#121517]/10 dark:border-white/10 bg-white dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] hover:border-[#dc2626]/50 hover:-translate-y-0.5"
                }`}
              >
                <div className="relative shrink-0 aspect-[16/10] w-full overflow-hidden bg-[#eae8e4] dark:bg-[#0d0f11]">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/65 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-[3px] bg-[#dc2626] text-white label-caps text-[8px]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-3">
                  <span
                    className={`block font-editorial text-sm leading-snug line-clamp-2 ${
                      isActive ? "text-white" : "text-[#121517] dark:text-[#f5f3ef]"
                    }`}
                  >
                    {srv.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
