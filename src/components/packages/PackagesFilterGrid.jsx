"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { PACKAGES, PACKAGE_CATEGORIES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";
import TiltCard from "@/components/motion/TiltCard";

export default function PackagesFilterGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const gridRef = useRef(null);
  const tabBarRef = useRef(null);
  const pillRef = useRef(null);

  const filtered =
    selectedCategory === "All"
      ? PACKAGES
      : PACKAGES.filter(
          (pkg) =>
            pkg.category === selectedCategory ||
            (pkg.categories && pkg.categories.includes(selectedCategory))
        );

  useEffect(() => {
    const bar = tabBarRef.current;
    const pill = pillRef.current;
    if (bar && pill) {
      const activeBtn = bar.querySelector(`[data-tab="${selectedCategory}"]`);
      if (activeBtn) {
        gsap.to(pill, {
          x: activeBtn.offsetLeft,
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
        stagger: 0.065,
        ease: "back.out(1.2)",
        clearProps: "transform,opacity,filter",
      }
    );
  }, [selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar with GSAP Sliding Pill */}
      <div
        ref={tabBarRef}
        className="relative flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#121517]/10"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          className="absolute top-0 left-0 rounded-full bg-[#121517] dark:bg-[#e0aa3e] pointer-events-none z-0"
        />
        {PACKAGE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              data-tab={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative z-10 px-4 py-2 rounded-full label-caps text-[10px] transition-colors duration-300 ${
                active
                  ? "text-[#e0aa3e] dark:text-[#121517] font-semibold"
                  : "text-[#44474a] border border-[#121517]/15 hover:border-[#c5a880] hover:text-[#121517]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Equal-Height Packages Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#0d0f11]/90 text-[#e0aa3e] label-caps text-[9px]">
                    {pkg.badge}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-white label-caps text-[10px]">
                    <Clock className="w-3 h-3 text-[#e0aa3e]" />
                    {pkg.duration}
                  </span>
                </Link>

                <div className="p-6 space-y-3">
                  <p className="label-caps text-[10px] text-[#725b38]">{pkg.category}</p>
                  <h2 className="font-editorial text-2xl text-[#121517]">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="hover:text-[#725b38] transition-colors"
                    >
                      {pkg.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#44474a] leading-relaxed">{pkg.subtitle}</p>
                  <p className="text-xs text-[#75777a] flex items-start gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#725b38] shrink-0 mt-0.5" />
                    <span>{pkg.route}</span>
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[#121517]/8">
                    {pkg.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="text-xs text-[#44474a] flex items-start gap-2">
                        <span className="text-[#c5a880]">✦</span>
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
                  <p className="font-editorial text-lg xl:text-xl text-[#121517] whitespace-nowrap">
                    {pkg.priceLabel}
                  </p>
                  <p className="text-[11px] text-[#75777a] whitespace-nowrap">
                    {pkg.priceUnit}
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
    </div>
  );
}
