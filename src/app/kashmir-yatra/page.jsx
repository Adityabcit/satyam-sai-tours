import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import KashmirPackagesClient from "@/components/packages/KashmirPackagesClient";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";
import SplitHeading from "@/components/motion/SplitHeading";

export const metadata = {
  title: "Kashmir Tour Packages & Valley Excursions — Best Quote on Enquiry",
  description:
    "Explore all Satyam Sai Kashmir packages from Katra & Jammu: 2N/3D to 6N/7D Srinagar, Gulmarg Gondola, Sonamarg Glacier, Pahalgam & Vaishno Devi + Kashmir circuits.",
};

const HERO_KASHMIR_SLIDES = [
  {
    badge: "2N / 3D • EXPRESS",
    title: "Kashmir Express Excursion",
    subtitle: "Srinagar Dal Lake Shikara, Mughal Gardens & Gulmarg or Sonamarg day tour",
    meta: "2N / 3D",
    image: "/images/dal-lake-sunset.jpg",
    href: "/packages/kashmir-excursion-2n3d",
    ctaLabel: "View 2N/3D",
  },
  {
    badge: "4N / 5D • CLASSIC",
    title: "Kashmir Classic Valley Tour",
    subtitle: "Srinagar heritage, Gulmarg Gondola & choice of Sonamarg or Pahalgam",
    meta: "4N / 5D",
    image: "/images/gulmarg-gondola.jpg",
    href: "/packages/kashmir-excursion-4n5d",
    ctaLabel: "View 4N/5D",
  },
  {
    badge: "5N / 6D • COMPLETE",
    title: "Complete Kashmir Excursion",
    subtitle: "Srinagar, Gulmarg, Sonamarg Zero Point & Pahalgam Aru–Betaab valleys",
    meta: "5N / 6D",
    image: "/images/pahalgam-betaab.jpg",
    href: "/packages/kashmir-excursion-5n6d",
    ctaLabel: "View 5N/6D",
  },
  {
    badge: "6N / 7D • GRAND STAY",
    title: "Grand Houseboat & Valley Stay",
    subtitle: "Dal Lake Houseboat plus overnight stays in Gulmarg & Pahalgam",
    meta: "6N / 7D",
    image: "/images/dal-lake-houseboat.jpg",
    href: "/packages/kashmir-excursion-6n7d",
    ctaLabel: "View 6N/7D",
  },
];

const KASHMIR_CORE_PROMISES = [
  "Budget 2★, 3★, 4★ & 5★ Luxury Properties tailored to your comfort",
  "Private yellow-plate cab (Sedan, Innova Crysta, Tempo Traveller, or Urbania)",
  "Dal Lake Shikara Ride & Gulmarg Gondola ticket coordination",
  "All highway tolls, state taxes, parking & chauffeur allowances included",
  "Safe solo & family tours with Meet & Greet Guide + 24x7 support",
  "Direct Katra, Jammu Station & Jammu Airport pickup & drop",
];

export default function KashmirYatraPage() {
  return (
    <div className="bg-[#fbf9f5] dark:bg-[#0d0f11] transition-colors">
      {/* Cinematic Hero */}
      <section className="relative bg-[#0d0f11] text-[#f5f3ef] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/gulmarg-gondola.jpg"
            alt="Kashmir Valley Packages — Srinagar, Gulmarg, Sonamarg & Pahalgam"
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
              Srinagar • Gulmarg • Sonamarg • Pahalgam
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[64px] leading-[1.08] tracking-tight">
              Kashmir Valley{" "}
              <span className="italic text-[#ef4444] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Tour Packages
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#f5f3ef]/85 leading-relaxed">
              From quick 2N/3D Srinagar–Gulmarg breaks to complete 6N/7D Houseboat &amp;
              Valley stays, plus combined Mata Vaishno Devi &amp; Ladakh circuits —{" "}
              <strong className="text-[#ef4444] font-semibold">Best Quote on enquiry</strong>.
            </p>
            <ResponsiveButtonGroup className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#kashmir-packages"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
              >
                Explore Kashmir Packages
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Jai Mata Di! I would like to enquire about your Kashmir Tour Packages."
                )}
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
              slides={HERO_KASHMIR_SLIDES}
              eyebrow="Kashmir Packages"
              darkGlass
            />
          </div>
        </div>
      </section>

      {/* All Kashmir Packages Section */}
      <section
        id="kashmir-packages"
        className="py-16 lg:py-24 scroll-mt-24 overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="label-caps text-[#b91c1c] dark:text-[#ef4444] mb-2">
                Curated Kashmir Circuits • Individual Package Dossiers
              </p>
              <SplitHeading
                as="h2"
                text="All Kashmir Valley & Yatra Packages"
                highlightWord="Kashmir"
                className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef]"
              />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#121517]/10 dark:border-white/10 text-xs text-[#44474a] dark:text-[#a9adb5]">
              <ShieldCheck className="w-4 h-4 text-[#b91c1c] dark:text-[#ef4444] shrink-0" />
              All Highway Tolls, State Taxes &amp; Driver Allowances Included
            </div>
          </div>

          <KashmirPackagesClient />

          {/* Kashmir Valley Overview Route Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-6 border-t border-[#121517]/10 dark:border-white/10">
            <div className="lg:col-span-5 space-y-5">
              <p className="label-caps text-[#b91c1c] dark:text-[#ef4444]">
                Excursion Route Map — Kashmir Valley
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517] dark:text-[#f5f3ef]">
                Every Valley Connected Seamlessly
              </h2>
              <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                Whether you fly into Srinagar Airport or start by cab from Katra / Jammu,
                our local mountain chauffeurs connect Dal Lake, Mughal Gardens, Gulmarg
                Gondola, Tangmarg &amp; Drung, Sonamarg Thajiwas Glacier &amp; Zero Point,
                and Pahalgam&apos;s Aru &amp; Betaab Valleys on one transparent itinerary.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {KASHMIR_CORE_PROMISES.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-[6px] bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-white/10 flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#b91c1c] dark:text-[#ef4444] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#121517] dark:text-[#f5f3ef] leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href="/images/maps/kashmir-valley-overview.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#1e2328] dark:hover:bg-[#b91c1c] text-white label-caps text-[10px] font-semibold transition-colors"
                >
                  Open Full Valley Route Map
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#121517]/10 rounded-[10px] p-4 sm:p-6 shadow-atelier">
              <div className="relative w-full aspect-[3/4] max-h-[680px] mx-auto">
                <Image
                  src="/images/maps/kashmir-valley-overview.jpg"
                  alt="Satyam Sai Tour and Travels — Excursion Route Map Kashmir Valley"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain rounded-[6px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
