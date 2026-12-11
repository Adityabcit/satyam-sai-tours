import PackagesFilterGrid from "@/components/packages/PackagesFilterGrid";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import { PACKAGES } from "@/data/packages";

export const metadata = {
  title: "Tour & Pilgrimage Packages",
  description:
    "Explore curated Mata Vaishno Devi, Kashmir & Divine Yatra, Bhaderwah, Patnitop, Leh-Ladakh, Shri Amarnath Ji Yatra, and Himachal circuits by Satyam Sai Tour & Travels.",
};

const HERO_PACKAGE_SLIDES = [
  "mata-vaishno-devi-special",
  "kashmir-divine-yatra",
  "delhi-shimla-manali-dharamshala",
  "leh-ladakh-adventure",
  "vaishno-devi-char-devi-dharamshala-amritsar",
]
  .map((slug) => PACKAGES.find((p) => p.slug === slug))
  .filter(Boolean)
  .map((pkg) => ({
    badge: pkg.badge,
    title: pkg.title,
    subtitle: pkg.route,
    meta: pkg.duration,
    image: pkg.heroImage,
    href: `/packages/${pkg.slug}`,
    ctaLabel: "View Dossier",
  }));

export default function PackagesPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Page Header */}
      <section className="py-14 lg:py-20 border-b border-[#121517]/10 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-4">
            <p className="label-caps text-[#b91c1c]">
              Curated Himalayan &amp; Pilgrimage Circuits
            </p>
            <SplitHeading
              as="h1"
              text="Sacred Pilgrimages & Alpine Expeditions"
              highlightWord="Alpine"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.1] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed max-w-2xl">
              Every itinerary is orchestrated directly from our Jammu, Katra, Srinagar,
              Bhaderwah, Manali, and Amritsar desks with commercial yellow-plate mountain
              vehicles and transparent all-inclusive highway tolls.
            </p>
          </Reveal>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_PACKAGE_SLIDES}
              eyebrow="Signature Circuits"
            />
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-8">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              {PACKAGES.length} Curated Pilgrimage &amp; Holiday Circuits
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Browse All Tour Packages by Region &amp; Travel Style
            </h2>
          </div>
          <PackagesFilterGrid />
        </div>
      </section>
    </div>
  );
}
