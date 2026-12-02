"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Luggage, ShieldCheck, Users } from "lucide-react";
import { FLEET } from "@/data/fleet";
import { getWhatsAppUrl } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FLEET_FILTERS = [
  { key: "all", label: "All Fleet (6)" },
  { key: "private", label: "Sedans & SUVs" },
  { key: "group", label: "Tempo & Coaches" },
  { key: "adventure", label: "Adventure Bikes" },
];

export default function MountainFleetShowcase() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [filter, setFilter] = useState("all");

  const filteredFleet = FLEET.filter((v) => {
    if (filter === "all") return true;
    if (filter === "private") return v.id === "dzire-etios" || v.id === "innova-crysta";
    if (filter === "group")
      return v.id === "tempo-traveller" || v.id === "deluxe-coach" || v.id === "force-urbania";
    if (filter === "adventure") return v.id === "royal-enfield-bike";
    return true;
  });

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const cards = section.querySelectorAll("[data-fleet-card]");
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 34, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.075,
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
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = grid.querySelectorAll("[data-fleet-card]");
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { y: 22, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-24 bg-[#f5f3ef] dark:bg-[#121518] border-b border-[#121517]/10 dark:border-white/10 transition-colors"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        {/* Header + Interactive Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified J&amp;K &amp; Himachal Yellow-Plate Vehicles
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef] tracking-tight">
              The Satyam Sai{" "}
              <span className="italic text-[#b91c1c] dark:text-[#dc2626]">Mountain Fleet</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {FLEET_FILTERS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-full label-caps text-[10px] transition-colors ${
                    active
                      ? "bg-[#121517] dark:bg-[#dc2626] text-white font-semibold shadow-sm"
                      : "bg-white dark:bg-[#171a1e] text-[#44474a] dark:text-[#a9adb5] border border-[#121517]/12 dark:border-white/15 hover:border-[#dc2626]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <Link
              href="/fleet"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#b91c1c]/35 text-[#b91c1c] dark:text-[#ef4444] hover:bg-[#dc2626] hover:text-white label-caps text-[10px] transition-colors"
            >
              Inspect Full Fleet
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 1-col Mobile / 2-col Tablet / 3-col Desktop Balanced Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredFleet.map((vehicle) => (
            <article
              key={vehicle.id}
              data-fleet-card
              data-cursor="BOOK"
              className="group bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-white/10 hover:border-[#dc2626]/60 rounded-[12px] overflow-hidden shadow-atelier flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#eae8e4] dark:bg-[#0d0f11] overflow-hidden">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white label-caps text-[9px] shadow-sm">
                    {vehicle.category}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-white label-caps text-[10px]">
                    <Users className="w-3.5 h-3.5 text-[#ef4444]" />
                    {vehicle.capacity}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <h3 className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef] group-hover:text-[#b91c1c] dark:group-hover:text-[#ef4444] transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-xs text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                    {vehicle.idealFor}
                  </p>
                  <p className="text-[11px] text-[#75777a] dark:text-[#a9adb5] flex items-center gap-1.5 pt-1">
                    <Luggage className="w-3.5 h-3.5 text-[#b91c1c] dark:text-[#ef4444] shrink-0" />
                    <span>{vehicle.luggage}</span>
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#121517]/10 dark:border-white/10 flex items-center justify-between gap-3 bg-[#fbf9f5] dark:bg-[#121518]">
                <Link
                  href={`/booking?tier=${vehicle.defaultTierId}&adults=${vehicle.defaultAdults}&vehicle=${encodeURIComponent(vehicle.name)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#dc2626] dark:hover:bg-[#b91c1c] text-white label-caps text-[9px] font-semibold transition-colors"
                >
                  Select Vehicle
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href={getWhatsAppUrl(vehicle.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] hover:text-[#121517] dark:hover:text-white transition-colors"
                >
                  WhatsApp Quote →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
