"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Check, Map, MessageCircle, Camera } from "lucide-react";
import { KASHMIR_EXCURSION_PACKAGES } from "@/data/kashmirPackages";
import { getWhatsAppUrl } from "@/data/site";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrubText from "@/components/motion/ScrubText";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

const TAB_LABELS = {
  "kashmir-excursion-2n3d": "2N / 3D • Express",
  "kashmir-excursion-3n4d": "3N / 4D • Discovery",
  "kashmir-excursion-4n5d": "4N / 5D • Classic",
  "kashmir-excursion-5n6d": "5N / 6D • Complete",
  "kashmir-excursion-6n7d": "6N / 7D • Grand Stay",
};

export default function KashmirExcursionsShowcase() {
  const [selectedSlug, setSelectedSlug] = useState(
    KASHMIR_EXCURSION_PACKAGES[2]?.slug || KASHMIR_EXCURSION_PACKAGES[0]?.slug
  );
  const [showRouteMap, setShowRouteMap] = useState(false);

  const panelRef = useRef(null);
  const tabBarRef = useRef(null);
  const pillRef = useRef(null);
  const tabRefs = useRef({});
  const hasMountedRef = useRef(false);

  const activePkg =
    KASHMIR_EXCURSION_PACKAGES.find((p) => p.slug === selectedSlug) ||
    KASHMIR_EXCURSION_PACKAGES[0];

  // Sliding GSAP pill indicator on the duration tabs
  useLayoutEffect(() => {
    const bar = tabBarRef.current;
    const pill = pillRef.current;
    const activeBtn = tabRefs.current[activePkg?.slug];
    if (!bar || !pill || !activeBtn) return;

    const syncPill = (immediate = false) => {
      const left = activeBtn.offsetLeft;
      const top = activeBtn.offsetTop;
      const width = activeBtn.offsetWidth;
      const height = activeBtn.offsetHeight;

      if (immediate) {
        gsap.set(pill, { x: left, y: top, width, height, opacity: 1 });
      } else {
        gsap.to(pill, {
          x: left,
          y: top,
          width,
          height,
          opacity: 1,
          duration: 0.48,
          ease: "expo.out",
        });
      }
    };

    syncPill(!hasMountedRef.current);

    const ro = new ResizeObserver(() => syncPill(true));
    ro.observe(bar);
    return () => ro.disconnect();
  }, [activePkg?.slug]);

  // Multi-stage GSAP choreography on tab switch
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-excursion-media-wrap]",
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.62, ease: "power4.out", clearProps: "clipPath" },
        0
      )
        .fromTo(
          "[data-excursion-media]",
          { scale: 1.09, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity" },
          0
        )
        .fromTo(
          "[data-excursion-badge]",
          { y: -10, scale: 0.88, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)", clearProps: "transform,opacity" },
          0.14
        )
        .fromTo(
          "[data-excursion-route]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.06, clearProps: "transform,opacity" },
          0.12
        )
        .fromTo(
          "[data-excursion-day]",
          { y: 18, rotateX: -14, opacity: 0, transformOrigin: "50% 0%" },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.1
        )
        .fromTo(
          "[data-excursion-highlight]",
          { x: -12, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.35, stagger: 0.04, clearProps: "transform,opacity" },
          0.22
        );
    }, panel);

    return () => ctx.revert();
  }, [selectedSlug]);

  // Smooth GSAP unfold when toggling Scenic View <-> Illustrated Route Map
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const media = panel.querySelector("[data-excursion-media]");
    if (!media) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.fromTo(
      media,
      { scale: 0.94, opacity: 0.2 },
      { scale: 1, opacity: 1, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" }
    );
  }, [showRouteMap]);

  if (!activePkg) return null;

  return (
    <section className="py-20 lg:py-28 bg-[#fbf9f5] dark:bg-[#0d0f11] transition-colors">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="label-caps text-[#b91c1c] dark:text-[#ef4444] mb-3">
              Curated Kashmir Circuits • 2N/3D to 6N/7D
            </p>
            <SplitHeading
              text="Kashmir Valley Excursions"
              highlightWord="Kashmir"
              variant="scrub"
              className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef] tracking-tight"
            />
          </div>
          <ScrubText
            text="Pick your ideal Kashmir duration across Srinagar Dal Lake, Gulmarg Gondola, Sonamarg Glacier & Pahalgam — customizable 2★ to 5★ hospitality with private cab."
            className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] max-w-md"
          />
        </div>

        {/* Duration Selector Tabs with GSAP Sliding Ink Pill */}
        <div
          ref={tabBarRef}
          className="relative flex flex-wrap items-center gap-2.5"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#121517] dark:bg-[#dc2626] shadow-sm opacity-0 z-0"
          />
          {KASHMIR_EXCURSION_PACKAGES.map((pkg) => {
            const isActive = pkg.slug === activePkg.slug;
            return (
              <button
                key={pkg.slug}
                ref={(el) => {
                  tabRefs.current[pkg.slug] = el;
                }}
                type="button"
                onClick={() => {
                  setSelectedSlug(pkg.slug);
                  setShowRouteMap(false);
                }}
                className={`relative z-10 px-4 py-2.5 rounded-full label-caps text-[10px] transition-colors duration-200 ${
                  isActive
                    ? "text-white font-semibold"
                    : "bg-white/80 dark:bg-[#171a1e]/80 text-[#44474a] dark:text-[#a9adb5] border border-[#121517]/15 dark:border-white/15 hover:border-[#dc2626]"
                }`}
              >
                {TAB_LABELS[pkg.slug] || pkg.duration}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Card */}
        <div
          ref={panelRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left 7-Col Visual + Route */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] rounded-[8px] overflow-hidden border border-[#121517]/10 dark:border-[#262c34] shadow-atelier">
            <div
              data-excursion-media-wrap
              className="relative aspect-[16/10] w-full overflow-hidden bg-white"
            >
              {showRouteMap && activePkg.routeMap ? (
                <Image
                  data-excursion-media
                  src={activePkg.routeMap}
                  alt={`${activePkg.title} Illustrated Route Map`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain p-2 bg-white"
                />
              ) : (
                <>
                  <Image
                    data-excursion-media
                    src={activePkg.heroImage}
                    alt={activePkg.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/75 via-[#0d0f11]/15 to-transparent" />
                </>
              )}

              <span
                data-excursion-badge
                className="absolute top-4 left-4 px-3 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-sm label-caps text-[10px]"
              >
                {activePkg.badge}
              </span>

              {activePkg.routeMap && (
                <button
                  type="button"
                  onClick={() => setShowRouteMap((prev) => !prev)}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#0d0f11]/90 hover:bg-[#dc2626] text-white border border-white/20 label-caps text-[9.5px] font-semibold shadow-md transition-colors"
                >
                  {showRouteMap ? (
                    <>
                      <Camera className="w-3.5 h-3.5" />
                      Show Scenic View
                    </>
                  ) : (
                    <>
                      <Map className="w-3.5 h-3.5" />
                      View Route Map
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div data-excursion-route>
                <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] mb-1.5">
                  Scenic Circuit Route
                </p>
                <p className="font-editorial text-xl sm:text-2xl text-[#121517] dark:text-[#f5f3ef]">
                  {activePkg.route}
                </p>
              </div>
              <p
                data-excursion-route
                className="text-sm text-[#44474a] dark:text-[#a9adb5] leading-relaxed"
              >
                {activePkg.subtitle} — {activePkg.priceNote}.
              </p>
            </div>
          </div>

          {/* Right 5-Col Day-by-Day Snapshot & CTAs */}
          <div className="lg:col-span-5 bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 sm:p-8 shadow-atelier flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#121517]/10 dark:border-white/10">
                <div>
                  <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                    Duration
                  </p>
                  <p className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef] mt-1">
                    {activePkg.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
                    Tariff
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef] leading-tight">
                    Best Quote
                  </p>
                  <p className="text-[11px] text-[#75777a] dark:text-[#a9adb5]">
                    on enquiry
                  </p>
                </div>
              </div>

              {/* Day-by-Day Snapshot */}
              <div className="space-y-2.5" style={{ perspective: "700px" }}>
                <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                  Day-by-Day Snapshot
                </p>
                <div className="space-y-2">
                  {activePkg.itinerary.map((step) => (
                    <div
                      key={`${activePkg.slug}-${step.day}`}
                      data-excursion-day
                      className="flex items-start justify-between gap-3 p-2.5 rounded-[4px] bg-[#f5f3ef] dark:bg-[#121517] border border-[#121517]/8 dark:border-white/10"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#121517] dark:text-[#f5f3ef]">
                          Day {step.day}: {step.title}
                        </p>
                      </div>
                      <span className="label-caps text-[9px] text-[#b91c1c] dark:text-[#ef4444] shrink-0 mt-0.5">
                        {step.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Inclusions */}
              <ul className="space-y-2 pt-1">
                {activePkg.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    data-excursion-highlight
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#44474a] dark:text-[#a9adb5]"
                  >
                    <Check className="w-4 h-4 text-[#b91c1c] dark:text-[#ef4444] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ResponsiveButtonGroup className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#121517]/10 dark:border-white/10">
              <Link
                href={`/packages/${activePkg.slug}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#1e2328] dark:hover:bg-[#b91c1c] text-white border-b-2 border-[#dc2626] dark:border-[#991b1b] label-caps text-[10px] font-semibold transition-colors"
              >
                View Itinerary
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/kashmir-yatra"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-[4px] border border-[#121517]/20 dark:border-white/20 text-[#121517] dark:text-[#f5f3ef] hover:border-[#dc2626] label-caps text-[10px] font-semibold transition-colors"
              >
                All Kashmir Packages
              </Link>
              <a
                href={getWhatsAppUrl(activePkg.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-[4px] border border-[#25d366] text-[#121517] dark:text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps text-[10px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </ResponsiveButtonGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
