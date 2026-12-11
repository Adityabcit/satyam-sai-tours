"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";
import TiltCard from "@/components/motion/TiltCard";

const ITEMS_PER_PAGE = 6;

const KASHMIR_FILTER_TABS = [
  { id: "all", label: "All Kashmir Packages" },
  { id: "valley", label: "Pure Kashmir Valley" },
  { id: "yatra", label: "Vaishno Devi + Kashmir" },
  { id: "overland", label: "Kashmir + Ladakh & Amarnath" },
];

const KASHMIR_PACKAGE_ORDER = [
  "kashmir-excursion-2n3d",
  "kashmir-excursion-3n4d",
  "kashmir-excursion-4n5d",
  "kashmir-excursion-5n6d",
  "kashmir-excursion-6n7d",
  "kashmir-divine-yatra",
  "vaishno-devi-kashmir-gateway",
  "vaishno-devi-kashmir-classics",
  "vaishno-devi-grand-kashmir-8n9d",
  "vaishno-devi-kashmir-bhaderwah-9n10d",
  "kashmir-ladakh-10n11d",
  "shri-amarnath-ji-yatra",
];

const KASHMIR_PACKAGES = KASHMIR_PACKAGE_ORDER.map((slug) =>
  PACKAGES.find((p) => p.slug === slug)
).filter(Boolean);

function matchesFilter(pkg, tab) {
  if (tab === "all") return true;
  if (tab === "valley") return pkg.slug.startsWith("kashmir-excursion-");
  if (tab === "yatra") {
    return (
      pkg.slug === "kashmir-divine-yatra" ||
      pkg.slug.startsWith("vaishno-devi-kashmir") ||
      pkg.slug === "vaishno-devi-grand-kashmir-8n9d"
    );
  }
  if (tab === "overland") {
    return (
      pkg.slug === "kashmir-ladakh-10n11d" || pkg.slug === "shri-amarnath-ji-yatra"
    );
  }
  return true;
}

export default function KashmirPackagesClient() {
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);
  const filterBarRef = useRef(null);

  const allFiltered = KASHMIR_PACKAGES.filter((pkg) => matchesFilter(pkg, activeTab));
  const totalPages = Math.max(1, Math.ceil(allFiltered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const filtered = allFiltered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    filterBarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-kashmir-card]");
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeTab, safePage]);

  return (
    <div ref={filterBarRef} className="space-y-10 scroll-mt-24">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {KASHMIR_FILTER_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabSelect(tab.id)}
              className={`px-4 py-2 rounded-full label-caps text-[10px] transition-colors ${
                isActive
                  ? "bg-[#121517] dark:bg-[#dc2626] text-white font-semibold shadow-sm"
                  : "bg-white dark:bg-[#171a1e] text-[#44474a] dark:text-[#a9adb5] border border-[#121517]/15 dark:border-white/15 hover:border-[#dc2626]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Kashmir Packages Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {filtered.map((pkg) => (
          <TiltCard key={pkg.slug} className="h-full" maxTilt={4}>
            <article
              data-kashmir-card
              className="group bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-white/10 rounded-[10px] overflow-hidden shadow-atelier flex flex-col justify-between h-full transition-colors"
            >
              <div>
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="block relative aspect-[16/10] w-full overflow-hidden bg-[#0d0f11]"
                >
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/80 via-transparent to-[#0d0f11]/25" />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white label-caps text-[9px] shadow-sm">
                    {pkg.badge}
                  </span>
                  <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#f5f3ef]">
                    <Clock className="w-3.5 h-3.5 text-[#ef4444]" />
                    {pkg.duration}
                  </span>
                </Link>

                <div className="p-5 sm:p-6 space-y-3">
                  <p className="label-caps text-[9.5px] text-[#b91c1c] dark:text-[#ef4444]">
                    {pkg.category}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef] leading-snug">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="hover:text-[#dc2626] transition-colors"
                    >
                      {pkg.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#44474a] dark:text-[#a9adb5] leading-relaxed line-clamp-2">
                    {pkg.subtitle}
                  </p>
                  <p className="inline-flex items-start gap-1.5 text-xs text-[#75777a] dark:text-[#a9adb5] pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#dc2626] shrink-0 mt-0.5" />
                    <span>{pkg.route}</span>
                  </p>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-[#121517]/8 dark:border-white/10 flex items-center justify-between gap-2 bg-[#fbf9f5] dark:bg-[#121517]">
                <div className="min-w-0">
                  <p className="label-caps text-[9px] text-[#75777a] dark:text-[#a9adb5]">
                    Tariff
                  </p>
                  <p className="font-editorial text-xl text-[#121517] dark:text-[#f5f3ef] leading-tight">
                    Best Quote
                  </p>
                  <p className="text-[11px] text-[#75777a] dark:text-[#a9adb5] leading-tight">
                    on enquiry
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={getWhatsAppUrl(pkg.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${pkg.title}`}
                    className="p-2.5 rounded-[4px] border border-[#25d366]/60 text-[#121517] dark:text-[#25d366] hover:bg-[#25d366] hover:text-white dark:hover:text-[#121517] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#1e2328] dark:hover:bg-[#b91c1c] text-white label-caps text-[10px] whitespace-nowrap transition-colors"
                  >
                    View Package
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>

      {/* Pagination Bar (6 packages per page) */}
      {totalPages > 1 && (
        <div className="pt-8 border-t border-[#121517]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
            Showing {startIdx + 1}–{Math.min(startIdx + ITEMS_PER_PAGE, allFiltered.length)} of{" "}
            {allFiltered.length} Kashmir Packages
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
                      : "bg-white dark:bg-[#171a1e] text-[#44474a] dark:text-[#a9adb5] border border-[#121517]/15 dark:border-white/15 hover:border-[#dc2626]"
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
