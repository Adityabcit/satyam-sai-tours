import { SITE } from "@/data/site";
import { FLEET } from "@/data/fleet";
import SplitHeading from "@/components/motion/SplitHeading";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import FleetPaginatedList from "@/components/fleet/FleetPaginatedList";

export const metadata = {
  title: "Mountain Fleet & Commercial Cabs",
  description:
    "100% commercial yellow-plate mountain vehicles: Dzire/Etios, Toyota Innova Crysta, 12–26 seater Tempo Traveller, and 27–45 seater Deluxe Coach in Katra & Kashmir.",
};

const HERO_FLEET_IMAGES = {
  "dzire-etios": "/images/fleet-hero-dzire.jpg",
  "innova-crysta": "/images/fleet-hero-innova.jpg",
  "tempo-traveller": "/images/fleet-hero-tempo.jpg",
  "deluxe-coach": "/images/fleet-hero-tempo.jpg",
  "force-urbania": "/images/fleet-hero-innova.jpg",
  "royal-enfield-bike": "/images/fleet-hero-bike.jpg",
};

const HERO_FLEET_SLIDES = FLEET.filter((v) =>
  ["dzire-etios", "innova-crysta", "tempo-traveller", "royal-enfield-bike"].includes(
    v.id
  )
).map((v) => ({
  badge: v.category,
  title: v.name,
  subtitle: v.idealFor,
  meta: v.capacity,
  image: HERO_FLEET_IMAGES[v.id] || v.image,
  href: `/booking?vehicle=${v.id}`,
  ctaLabel: "Book Cab",
}));

export default function FleetPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Header */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="label-caps text-[#b91c1c]">
              100% Commercial Yellow-Plate Permitted Fleet
            </p>
            <SplitHeading
              as="h1"
              text="The Satyam Sai Mountain Fleet"
              highlightWord="Mountain"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed max-w-2xl">
              Every vehicle is commercially permitted for Jammu, Katra, Kashmir Valley,
              Ladakh, Himachal, and Amritsar corridors—driven by route-experienced
              chauffeurs under direct oversight of {SITE.proprietor}.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_FLEET_SLIDES}
              eyebrow="JK Yellow-Plate Fleet"
            />
          </div>
        </div>
      </section>

      {/* Fleet Grid with 6-per-page GSAP Pagination */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              Sedans, SUVs, Tempo Travellers, Volvo Coaches &amp; Bikes
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Verified Vehicles for Jammu, Kashmir, Ladakh &amp; Himachal
            </h2>
          </div>
          <FleetPaginatedList />
        </div>
      </section>
    </div>
  );
}
