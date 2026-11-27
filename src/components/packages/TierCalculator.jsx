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
          <p className="label-caps text-[10px] text-[#725b38] dark:text-[#e0aa3e]">
            Official Benchmark Tariffs
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef] mt-1">
            Select Group Size &amp; Vehicle Tier
          </h3>
        </div>
        {activeTier && (
          <div className="text-right">
            <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">Selected Rate</p>
            <p className="font-editorial text-3xl text-[#725b38] dark:text-[#e0aa3e]">
              {activeTier.priceFormatted}{" "}
              <span className="text-xs font-sans text-[#75777a] dark:text-[#a9adb5]">/ person</span>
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
              className={`text-left p-5 rounded-[6px] border transition-all ${
                isSelected
                  ? "bg-[#0d0f11] dark:bg-[#1d2126] text-[#f5f3ef] border-[#e0aa3e] shadow-[0_0_20px_rgba(224,170,62,0.12)]"
                  : "bg-[#fbf9f5] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/15 dark:border-[#262c34] hover:border-[#c5a880] dark:hover:border-[#3d444e]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`label-caps text-[9px] ${isSelected ? "text-[#e0aa3e]" : "text-[#725b38] dark:text-[#e0aa3e]"}`}>
                  {tier.badge}
                </span>
                {isSelected && <Check className="w-4 h-4 text-[#e0aa3e]" />}
              </div>
              <p className="font-semibold text-sm">{tier.label}</p>
              <p className={`text-xs mt-1 ${isSelected ? "text-[#a9adb5]" : "text-[#44474a] dark:text-[#a9adb5]"}`}>
                {tier.vehicle}
              </p>
              <p className={`font-editorial text-2xl mt-3 ${isSelected ? "text-[#e0aa3e]" : "text-[#121517] dark:text-[#e0aa3e]"}`}>
                {tier.priceFormatted}{" "}
                <span className={`text-[11px] font-sans ${isSelected ? "text-[#a9adb5]" : "text-[#75777a] dark:text-[#a9adb5]"}`}>
                  per person
                </span>
              </p>
            </button>
          );
        })}
      </div>

      {pkg.groupBenchmark && (
        <div className="p-4 rounded-[6px] bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="text-[#121517] dark:text-[#f5f3ef]">
            <strong className="text-[#725b38] dark:text-[#e0aa3e]">Official Group Benchmark:</strong>{" "}
            {pkg.groupBenchmark.summary}
          </span>
          <span className="text-[#44474a] dark:text-[#a9adb5]">{pkg.groupBenchmark.rooms}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href={`/booking?package=${pkg.slug}&tier=${activeTier?.id || ""}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#e0aa3e] hover:bg-[#eec061] text-[#121517] label-caps font-semibold transition-colors"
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
