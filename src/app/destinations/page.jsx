import DestinationsGuideClient from "@/components/destinations/DestinationsGuideClient";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import { DESTINATIONS, ROUTE_MATRIX, YATRA_DIRECTIVES } from "@/data/destinations";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { MessageCircle } from "lucide-react";

export const metadata = {
  title: "Destinations & Himalayan Circuit Guide",
  description:
    "Explore Mata Vaishno Devi, Patnitop, Bhaderwah, Srinagar, Gulmarg, Sonamarg, Pahalgam, Leh-Ladakh, Shimla, Manali, Dharamshala, Amritsar & Delhi gateways.",
};

const HERO_DESTINATION_SLIDES = [
  "mata-vaishno-devi-katra",
  "srinagar-dal-lake",
  "bhaderwah-mini-kashmir",
  "shimla-manali-rohtang-himachal",
  "amritsar-golden-temple-char-devi",
]
  .map((slug) => DESTINATIONS.find((d) => d.slug === slug))
  .filter(Boolean)
  .map((dest) => ({
    badge: dest.category,
    title: dest.name,
    subtitle: dest.region,
    meta: dest.elevation,
    image: dest.image,
    href: `/destinations/${dest.slug}`,
    ctaLabel: "Explore",
  }));

export default function DestinationsPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Header */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="label-caps text-[#b91c1c]">
              Alpine Destinations &amp; Circuit Dossier
            </p>
            <SplitHeading
              as="h1"
              text="Sacred Heights, Glacial Lakes & Celestial Valleys"
              highlightWord="Celestial"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed max-w-2xl">
              An ISO-Certified curation of sacred shrines, mountain ridges, and alpine
              valleys across Katra, Jammu, Patnitop, Bhaderwah, Kashmir, Ladakh,
              Himachal (Shimla, Manali, Dharamshala), Amritsar &amp; Delhi—orchestrated
              directly by Proprietor {SITE.proprietor}.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_DESTINATION_SLIDES}
              eyebrow="Regional Highlights"
            />
          </div>
        </div>
      </section>

      {/* Destinations Filter & Dossiers */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-8">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              13 Regional Destination Dossiers
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Explore Circuits Across Jammu, Kashmir, Himachal, Ladakh &amp; Punjab
            </h2>
          </div>
          <DestinationsGuideClient />
        </div>
      </section>

      {/* Himalayan Health & Yatra Directives */}
      <section className="py-16 lg:py-20 bg-[#f5f3ef] border-y border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              Preparedness &amp; Altitude Guidance
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Himalayan Health &amp; Yatra Directives
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {YATRA_DIRECTIVES.map((dir) => (
              <div
                key={dir.code}
                className="p-6 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier space-y-3"
              >
                <p className="label-caps text-[10px] text-[#b91c1c]">{dir.code}</p>
                <h3 className="font-editorial text-xl text-[#121517]">{dir.title}</h3>
                <p className="text-sm text-[#44474a] leading-relaxed">
                  {dir.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Himalayan Route Matrix */}
      <section className="py-16 lg:py-20 bg-[#fbf9f5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-8">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">Highway Telemetry</p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Himalayan Route Matrix &amp; Drive Times
            </h2>
          </div>

          <div className="overflow-x-auto bg-white border border-[#121517]/10 rounded-[8px] shadow-atelier">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#121517]/10 bg-[#f5f3ef]">
                  <th className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">Highway Corridor</th>
                  <th className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">Distance</th>
                  <th className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">Drive Time</th>
                  <th className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">Terrain &amp; Halts</th>
                  <th className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">Recommended</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#121517]/8 text-sm">
                {ROUTE_MATRIX.map((row) => (
                  <tr key={row.segment} className="hover:bg-[#fbf9f5] transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#121517]">{row.segment}</td>
                    <td className="py-4 px-5 text-[#44474a]">{row.distance}</td>
                    <td className="py-4 px-5 text-[#44474a]">{row.driveTime}</td>
                    <td className="py-4 px-5 text-[#44474a]">{row.terrain}</td>
                    <td className="py-4 px-5 label-caps text-[10px] text-[#b91c1c]">{row.departure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 rounded-[8px] bg-[#0d0f11] text-[#f5f3ef] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="label-caps text-[#ef4444] mb-1">Custom Route Planning</p>
              <h3 className="font-editorial text-2xl sm:text-3xl">
                Need a combined Katra, Kashmir, Himachal, Ladakh or Amritsar itinerary?
              </h3>
            </div>
            <a
              href={getWhatsAppUrl("Jai Mata Di! I would like to plan a custom multi-destination itinerary.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Consult Amit Thakur
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
