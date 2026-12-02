import PackagesFilterGrid from "@/components/packages/PackagesFilterGrid";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";

export const metadata = {
  title: "Tour & Pilgrimage Packages",
  description:
    "Explore curated Mata Vaishno Devi, Kashmir & Divine Yatra, Bhaderwah, Patnitop, Leh-Ladakh, Shri Amarnath Ji Yatra, and Himachal circuits by Satyam Sai Tour & Travels.",
};

export default function PackagesPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Page Header */}
      <section className="py-16 lg:py-24 border-b border-[#121517]/10 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <Reveal className="max-w-3xl space-y-4">
            <p className="label-caps text-[#b91c1c]">
              Curated Himalayan &amp; Pilgrimage Circuits
            </p>
            <SplitHeading
              as="h1"
              text="Sacred Pilgrimages & Alpine Expeditions"
              highlightWord="Alpine"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.1] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed">
              Every itinerary is orchestrated directly from our Jammu, Katra, Srinagar,
              Bhaderwah, Manali, and Amritsar desks with commercial yellow-plate mountain
              vehicles and transparent all-inclusive highway tolls.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <PackagesFilterGrid />
        </div>
      </section>
    </div>
  );
}
