import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { SITE, getWhatsAppUrl } from "@/data/site";
import TierCalculator from "@/components/packages/TierCalculator";
import ItineraryTimeline from "@/components/packages/ItineraryTimeline";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export const metadata = {
  title: "Kashmir & Divine Yatra (6N/7D) — Best Quote on Enquiry",
  description:
    "Official 6 Nights / 7 Days Kashmir & Divine Yatra circuit: Mata Vaishno Devi, Holy Shiv Khori, Peeda Rajma Halt, Srinagar Dal Lake, Gulmarg Gondola & Pahalgam.",
};

const HERO_YATRA_SLIDES = [
  {
    badge: "DAY 01–02 • KATRA",
    title: "Mata Vaishno Devi Bhawan",
    subtitle: "Railway Road arrival, SMVDSB RFID card & Holy Pindies darshan",
    meta: "5,200 FT",
    image: "/images/vaishno-devi-bhawan.jpg",
    href: "#quick-yatra-timeline",
    ctaLabel: "Timeline",
  },
  {
    badge: "DAY 03 • REASI",
    title: "Shiv Khori & Baba Dhansar",
    subtitle: "Natural Swayambhu Shivling cave & emerald Karua Jheel springs",
    meta: "Reasi",
    image: "/images/shiv-khori-cave.jpg",
    href: "#quick-yatra-timeline",
    ctaLabel: "Timeline",
  },
  {
    badge: "DAY 05 • GULMARG",
    title: "Gulmarg Gondola & Apharwat",
    subtitle: "Asia's highest operating cable car across Kongdoori snowfields",
    meta: "13,780 FT",
    image: "/images/gulmarg-gondola.jpg",
    href: "#quick-yatra-timeline",
    ctaLabel: "Timeline",
  },
  {
    badge: "DAY 06 • SRINAGAR",
    title: "Mughal Gardens & Dal Lake",
    subtitle: "Shankaracharya Temple, Nishat Bagh & sunset wooden Shikara cruise",
    meta: "Srinagar",
    image: "/images/dal-lake-sunset.jpg",
    href: "#quick-yatra-timeline",
    ctaLabel: "Timeline",
  },
];

export default function KashmirYatraPage() {
  const pkg = PACKAGES.find((p) => p.slug === "kashmir-divine-yatra");

  return (
    <div className="bg-[#fbf9f5]">
      {/* Cinematic Hero */}
      <section className="relative bg-[#0d0f11] text-[#f5f3ef] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/gulmarg-gondola.jpg"
            alt="Kashmir & Divine Yatra — Gulmarg Gondola & Mata Vaishno Devi"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#0d0f11]/65 to-[#0d0f11]/85" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#dc2626] text-white shadow-sm label-caps text-[10px]">
              Official 6 Nights / 7 Days Benchmark Package
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[64px] leading-[1.08] tracking-tight">
              Kashmir &amp; <span className="italic text-[#ef4444] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">Divine Yatra</span>
            </h1>
            <p className="text-base sm:text-lg text-[#f5f3ef]/85 leading-relaxed">
              Mata Vaishno Devi Bhawan, Mystic Shiv Khori &amp; Baba Dhansar, Chenab
              Expressway &amp; Peeda Rajma Halt, Srinagar Dal Lake Shikara, Gulmarg
              Gondola &amp; Pahalgam —{" "}
              <strong className="text-[#ef4444] font-semibold">Best Quote on enquiry</strong>.
            </p>
            <ResponsiveButtonGroup className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/booking?package=kashmir-divine-yatra"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
              >
                Request Booking
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppUrl(pkg.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#25d366]/60 text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Reserve on WhatsApp
              </a>
              <a
                href={SITE.telHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-white/20 hover:border-[#dc2626] text-[#f5f3ef] label-caps transition-colors"
              >
                <Phone className="w-4 h-4 text-[#dc2626]" />
                {SITE.phone}
              </a>
            </ResponsiveButtonGroup>
          </div>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_YATRA_SLIDES}
              eyebrow="7-Day Highlights"
              darkGlass
            />
          </div>
        </div>
      </section>

      {/* Tier Calculator + Inclusions + 7-Day Stepper */}
      <section className="py-16 lg:py-24 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16">
          <TierCalculator pkg={pkg} />

          {/* Core Inclusions Grid */}
          <div className="space-y-6">
            <div>
              <p className="label-caps text-[#b91c1c] mb-2">
                Included Across Every Tier
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
                Core Pilgrimage &amp; Valley Inclusions
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkg.highlights.map((item, idx) => (
              <div
                key={item}
                className="p-6 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier flex items-start gap-3.5"
              >
                <span className="w-7 h-7 rounded-full bg-[#f5f3ef] border border-[#dc2626]/50 flex items-center justify-center text-[#b91c1c] shrink-0">
                  <Check className="w-4 h-4" />
                </span>
                <div>
                  <p className="label-caps text-[9px] text-[#75777a] mb-1">
                    Inclusion 0{idx + 1}
                  </p>
                  <p className="text-sm font-medium text-[#121517] leading-relaxed">
                    {item}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* 7-Day Expedition Stepper */}
          <div id="quick-yatra-timeline" className="scroll-mt-24 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="label-caps text-[#b91c1c] mb-2">
                  Complete 7-Day Expedition Stepper
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517]">
                  Day-by-Day Journey Timeline
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#f5f3ef] border border-[#121517]/10 text-xs text-[#44474a]">
                <ShieldCheck className="w-4 h-4 text-[#b91c1c]" />
                All Highway Tolls, State Taxes &amp; Driver Allowances Included
              </div>
            </div>

            <ItineraryTimeline itinerary={pkg.itinerary} />
          </div>
        </div>
      </section>
    </div>
  );
}
