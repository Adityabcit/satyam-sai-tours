"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { PACKAGES, PACKAGE_CATEGORIES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";
import TiltCard from "@/components/motion/TiltCard";

const ITEMS_PER_PAGE = 18;

const PRIORITY_ALL_ORDER = [
  "mata-vaishno-devi-special",
  "kashmir-divine-yatra",
  "bhaderwah-valley-escape",
  "patnitop-sanasar-retreat",
];

export default function PackagesFilterGrid({ maxItems = null }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);
  const tabBarRef = useRef(null);
  const pillRef = useRef(null);

  const allFiltered =
    selectedCategory === "All"
      ? [...PACKAGES].sort((a, b) => {
          const ia = PRIORITY_ALL_ORDER.indexOf(a.slug);
          const ib = PRIORITY_ALL_ORDER.indexOf(b.slug);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return 0;
        })
      : PACKAGES.filter(
          (pkg) =>
            pkg.category === selectedCategory ||
            (pkg.categories && pkg.categories.includes(selectedCategory))
        );

  const totalPages = maxItems ? 1 : Math.max(1, Math.ceil(allFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const filtered = maxItems
    ? allFiltered.slice(0, maxItems)
    : allFiltered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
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
      const activeBtn = bar.querySelector(`[data-tab="${selectedCategory}"]`);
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

    const grid = gridRef.current;
    if (!grid) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = grid.querySelectorAll("[data-pkg-card]");
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 28, opacity: 0, rotateY: -6, scale: 0.94, filter: "blur(4px)" },
      {
        y: 0,
        opacity: 1,
        rotateY: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.6,
        stagger: 0.045,
        ease: "back.out(1.2)",
        clearProps: "transform,opacity,filter",
      }
    );
  }, [selectedCategory, safePage]);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar with GSAP Sliding Pill */}
      <div
        ref={tabBarRef}
        className="scroll-mt-28 relative flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#121517]/10"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          className="absolute top-0 left-0 rounded-full bg-[#121517] dark:bg-[#dc2626] pointer-events-none z-0"
        />
        {PACKAGE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              data-tab={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`relative z-10 px-4 py-2 rounded-full label-caps text-[10px] transition-colors duration-300 ${
                active
                  ? "text-white dark:text-white font-semibold"
                  : "text-[#44474a] border border-[#121517]/15 hover:border-[#dc2626] hover:text-[#121517]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Equal-Height Packages Grid (1-col Mobile, 2-col Tablet, 3-col Desktop) */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filtered.map((pkg) => (
          <TiltCard key={pkg.slug} className="h-full">
            <article
              data-pkg-card
              data-cursor="VIEW"
              className="h-full bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier atelier-card flex flex-col justify-between group"
            >
              <div>
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#eae8e4]"
                >
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-sm label-caps text-[9px]">
                    {pkg.badge}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-white label-caps text-[10px]">
                    <Clock className="w-3 h-3 text-[#dc2626]" />
                    {pkg.duration}
                  </span>
                </Link>

                <div className="p-6 space-y-3">
                  <p className="label-caps text-[10px] text-[#b91c1c]">{pkg.category}</p>
                  <h2 className="font-editorial text-2xl text-[#121517]">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="hover:text-[#b91c1c] transition-colors"
                    >
                      {pkg.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#44474a] leading-relaxed">{pkg.subtitle}</p>
                  <p className="text-xs text-[#75777a] flex items-start gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#b91c1c] shrink-0 mt-0.5" />
                    <span>{pkg.route}</span>
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[#121517]/8">
                    {pkg.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="text-xs text-[#44474a] flex items-start gap-2">
                        <span className="text-[#dc2626]">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Clean Single-Line Footer Bar */}
              <div className="px-5 py-4 border-t border-[#121517]/8 flex items-center justify-between gap-2 bg-[#fbf9f5]">
                <div className="min-w-0">
                  <p className="label-caps text-[9px] text-[#75777a]">Tariff</p>
                  <p className="font-editorial text-xl text-[#121517] leading-tight">
                    Best Quote
                  </p>
                  <p className="text-[11px] text-[#75777a] leading-tight">
                    on enquiry
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={getWhatsAppUrl(pkg.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${pkg.title}`}
                    className="p-2.5 rounded-[4px] border border-[#25d366]/60 text-[#121517] hover:bg-[#25d366] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps text-[10px] whitespace-nowrap transition-colors"
                  >
                    View Dossier
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>

      {/* GSAP-Animated Pagination Bar (18 cards per page) */}
      {!maxItems && totalPages > 1 && (
        <div className="pt-8 border-t border-[#121517]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
            Showing {startIdx + 1}–{Math.min(startIdx + ITEMS_PER_PAGE, allFiltered.length)} of{" "}
            {allFiltered.length} Packages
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
