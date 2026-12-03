"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { FLEET } from "@/data/fleet";
import { getWhatsAppUrl } from "@/data/site";

const ITEMS_PER_PAGE = 6;

export default function FleetPaginatedList() {
  const [currentPage, setCurrentPage] = useState(1);
  const listRef = useRef(null);
  const topRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(FLEET.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const displayed = FLEET.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = el.querySelectorAll("[data-fleet-item]");
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { y: 24, opacity: 0, filter: "blur(4px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity,filter",
      }
    );
  }, [safePage]);

  return (
    <div ref={topRef} className="scroll-mt-28 space-y-10">
      <div ref={listRef} className="space-y-10">
        {displayed.map((vehicle) => (
          <article
            key={vehicle.id}
            id={`vehicle-${vehicle.id}`}
            data-fleet-item
            className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier"
          >
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#eae8e4]">
              <Image
                src={vehicle.image}
                alt={vehicle.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              {vehicle.featured && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] label-caps text-[10px]">
                  MOST REQUESTED
                </span>
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="label-caps text-[10px] text-[#b91c1c]">
                    {vehicle.category}
                  </span>
                  <span className="label-caps text-[10px] text-[#121517] bg-[#f5f3ef] px-3 py-1 rounded-[4px]">
                    {vehicle.capacity}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl text-[#121517]">
                  {vehicle.name}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#44474a]">
                  <p className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#121517]">Ideal For:</strong>{" "}
                      {vehicle.idealFor}
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#121517]">Luggage:</strong>{" "}
                      {vehicle.luggage}
                    </span>
                  </p>
                  <p className="flex items-start gap-2 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#121517]">Route Suitability:</strong>{" "}
                      {vehicle.terrain}
                    </span>
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#121517]/8">
                  {vehicle.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[#44474a]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#b91c1c] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#b91c1c] bg-[#f5f3ef] px-4 py-2.5 rounded-[4px] border border-[#dc2626]/30">
                  {vehicle.benchmarkNote}
                </p>
              </div>

              <ResponsiveButtonGroup className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#121517]/8">
                <a
                  href={getWhatsAppUrl(vehicle.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp
                </a>
                <Link
                  href={`/booking?vehicle=${vehicle.id}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps transition-colors"
                >
                  Request Vehicle
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </ResponsiveButtonGroup>
            </div>
          </article>
        ))}
      </div>

      {/* GSAP-Animated Fleet Pagination Bar (6 vehicles per page) */}
      <div className="pt-8 border-t border-[#121517]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
          Showing {startIdx + 1}–{Math.min(startIdx + ITEMS_PER_PAGE, FLEET.length)} of{" "}
          {FLEET.length} Vehicles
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
    </div>
  );
}
