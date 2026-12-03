"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, MessageCircle, Mountain } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { getWhatsAppUrl } from "@/data/site";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

const ITEMS_PER_PAGE = 8;

const CATEGORIES = [
  "All Destinations",
  "Jammu & Katra",
  "Kashmir Valley",
  "Himachal & Manali",
  "Ladakh & Adventure",
  "Amritsar & Delhi",
];

export default function DestinationsGuideClient() {
  const [activeCategory, setActiveCategory] = useState("All Destinations");
  const [currentPage, setCurrentPage] = useState(1);
  const listRef = useRef(null);
  const tabBarRef = useRef(null);
  const pillRef = useRef(null);

  const allFiltered =
    activeCategory === "All Destinations"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(allFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const filtered = allFiltered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    tabBarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const bar = tabBarRef.current;
    const pill = pillRef.current;
    if (bar && pill) {
      const activeBtn = bar.querySelector(`[data-tab="${activeCategory}"]`);
      if (activeBtn) {
        gsap.to(pill, {
          x: activeBtn.offsetLeft,
          y: activeBtn.offsetTop,
          width: activeBtn.offsetWidth,
          height: activeBtn.offsetHeight,
          duration: 0.42,
          ease: "power3.out",
        });
      }
    }

    const list = listRef.current;
    if (!list) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = list.querySelectorAll("[data-dest-card]");
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { y: 28, opacity: 0, filter: "blur(4px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity,filter" }
    );
  }, [activeCategory, safePage]);

  return (
    <div className="space-y-12">
      {/* Category Pill Strip with GSAP Sliding Indicator */}
      <div
        ref={tabBarRef}
        className="scroll-mt-28 relative flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#121517]/10"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          className="absolute top-0 left-0 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] pointer-events-none z-0"
        />
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              data-tab={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`relative z-10 px-4 py-2 rounded-[4px] label-caps text-[10px] transition-colors duration-300 ${
                isActive
                  ? "text-[#ef4444] dark:text-white font-semibold"
                  : "text-[#44474a] border border-[#121517]/15 hover:border-[#dc2626]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Asymmetric Circuit Dossier Cards */}
      <div ref={listRef} className="space-y-8">
        {filtered.map((dest) => (
          <article
            key={dest.slug}
            data-dest-card
            className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier atelier-card"
          >
            {/* Left 5-Col Photography */}
            <Link
              href={`/destinations/${dest.slug}`}
              className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#0d0f11] block group overflow-hidden"
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/85 via-transparent to-[#08090a]/30" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-[4px] bg-[#0d0f11]/90 text-[#f5f3ef] label-caps text-[9px] border border-white/15">
                  <Mountain className="w-3 h-3 inline mr-1 text-[#ef4444]" />
                  {dest.elevation}
                </span>
                <span className="px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white label-caps text-[9px] font-semibold">
                  {dest.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-[#f5f3ef]">
                <p className="label-caps text-[9px] text-[#ef4444] mb-1">
                  {dest.region}
                </p>
                <p className="font-editorial text-xl">{dest.name}</p>
              </div>
            </Link>

            {/* Right 7-Col Narrative & Telemetry */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#75777a]">
                  <span className="label-caps text-[10px] text-[#b91c1c]">
                    {dest.region}
                  </span>
                  <span className="label-caps text-[10px]">
                    Season: {dest.bestSeason}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
                  <Link href={`/destinations/${dest.slug}`} className="hover:text-[#b91c1c] transition-colors">
                    {dest.name}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-[#44474a] leading-relaxed">
                  {dest.overview}
                </p>

                {/* 4-Column Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#121517]/8">
                  {dest.highlights.map((h) => (
                    <div key={h.label}>
                      <p className="label-caps text-[9px] text-[#75777a]">{h.label}</p>
                      <p className="text-sm font-semibold text-[#121517] mt-0.5">{h.value}</p>
                      <p className="text-[11px] text-[#75777a]">{h.sub}</p>
                    </div>
                  ))}
                </div>
              </div>

              <ResponsiveButtonGroup className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#121517]/8">
                <a
                  href={getWhatsAppUrl(`Jai Mata Di! I would like to plan a visit to ${dest.name} with Satyam Sai Tour & Travels.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 label-caps text-[10px] text-[#121517] hover:text-[#25d366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  Enquire About {dest.name.split("&")[0].trim()}
                </a>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps text-[10px] transition-colors"
                >
                  Explore Circuit
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </ResponsiveButtonGroup>
            </div>
          </article>
        ))}
      </div>

      {/* GSAP-Animated Pagination Bar (8 destinations per page) */}
      {totalPages > 1 && (
        <div className="pt-8 border-t border-[#121517]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
            Showing {startIdx + 1}–{Math.min(startIdx + ITEMS_PER_PAGE, allFiltered.length)} of{" "}
            {allFiltered.length} Destinations
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#121517]/15 dark:border-white/15 label-caps text-[10px] text-[#121517] dark:text-[#f5f3ef] hover:border-[#dc2626] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const active = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  aria-current={active ? "page" : undefined}
                  className={`w-9 h-9 rounded-full label-caps text-[11px] font-semibold transition-colors ${
                    active
                      ? "bg-[#121517] dark:bg-[#dc2626] text-white shadow-sm"
                      : "border border-[#121517]/15 dark:border-white/15 text-[#44474a] dark:text-[#a9adb5] hover:border-[#dc2626] hover:text-[#121517] dark:hover:text-white"
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#121517]/15 dark:border-white/15 label-caps text-[10px] text-[#121517] dark:text-[#f5f3ef] hover:border-[#dc2626] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              Next
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
