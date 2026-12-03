"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Check } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export default function TierCalculator({ pkg }) {
  const tiers = pkg.tiers || [];
  const [selectedId, setSelectedId] = useState(tiers[0]?.id || "");
  const activeTier = tiers.find((t) => t.id === selectedId) || tiers[0];

  if (!tiers.length) return null;

  return (
    <div className="bg-white dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-6 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#121517]/10 dark:border-[#262c34] pb-5">
        <div>
          <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626]">
            Official Benchmark Tariffs
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef] mt-1">
            Select Group Size &amp; Vehicle Tier
          </h3>
        </div>
        {activeTier && (
          <div className="text-right">
            <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">Tariff</p>
            <p className="font-editorial text-2xl sm:text-3xl text-[#b91c1c] dark:text-[#ef4444] leading-tight">
              Best Quote
            </p>
            <p className="text-[11px] text-[#75777a] dark:text-[#a9adb5]">
              on enquiry
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => {
          const isSelected = tier.id === selectedId;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedId(tier.id)}
              className={`flex flex-col justify-between items-start h-full text-left p-5 rounded-[6px] border transition-all ${
                isSelected
                  ? "bg-[#0d0f11] dark:bg-[#1d2126] text-[#f5f3ef] border-[#dc2626] shadow-[0_0_20px_rgba(220, 38, 38,0.12)]"
                  : "bg-[#fbf9f5] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/15 dark:border-[#262c34] hover:border-[#dc2626] dark:hover:border-[#3d444e]"
              }`}
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`label-caps text-[9px] ${isSelected ? "text-[#dc2626]" : "text-[#b91c1c] dark:text-[#dc2626]"}`}>
                    {tier.badge}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-[#dc2626]" />}
                </div>
                <p className="font-semibold text-sm">{tier.label}</p>
                <p className={`text-xs mt-1 ${isSelected ? "text-[#a9adb5]" : "text-[#44474a] dark:text-[#a9adb5]"}`}>
                  {tier.vehicle}
                </p>
              </div>
              <p className={`font-editorial text-lg mt-3 ${isSelected ? "text-[#ef4444]" : "text-[#121517] dark:text-[#ef4444]"}`}>
                Best Quote on enquiry
              </p>
            </button>
          );
        })}
      </div>

      {activeTier && (
        <div className="p-4 rounded-[6px] bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="text-[#121517] dark:text-[#f5f3ef]">
            <strong className="text-[#b91c1c] dark:text-[#dc2626]">
              Selected Tier ({activeTier.label}):
            </strong>{" "}
            {activeTier.vehicle} — Best Quote on enquiry
          </span>
          {pkg.groupBenchmark?.rooms && (
            <span className="text-[#44474a] dark:text-[#a9adb5]">{pkg.groupBenchmark.rooms}</span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href={`/booking?package=${pkg.slug}&tier=${activeTier?.id || ""}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
        >
          Proceed to Booking Request
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href={getWhatsAppUrl(
            `Jai Mata Di! I would like to book ${pkg.title} (${activeTier?.label} — ${activeTier?.vehicle} at ${activeTier?.priceFormatted} per person).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#25d366]/60 text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Book This Tier on WhatsApp
        </a>
      </div>
    </div>
  );
}
