import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Users, Briefcase, MapPin, ArrowRight } from "lucide-react";
import { FLEET } from "@/data/fleet";
import { SITE, getWhatsAppUrl } from "@/data/site";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

export const metadata = {
  title: "Mountain Fleet & Commercial Cabs",
  description:
    "100% commercial yellow-plate mountain vehicles: Dzire/Etios, Toyota Innova Crysta, 12–26 seater Tempo Traveller, and 27–45 seater Deluxe Coach in Katra & Kashmir.",
};

export default function FleetPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="max-w-3xl space-y-4">
            <p className="label-caps text-[#b91c1c]">
              100% Commercial Yellow-Plate Permitted Fleet
            </p>
            <SplitHeading
              as="h1"
              text="The Satyam Sai Mountain Fleet"
              highlightWord="Mountain"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed">
              Every vehicle is commercially permitted for Jammu, Katra, Kashmir Valley,
              and Ladakh mountain corridors—driven by route-experienced chauffeurs
              under direct oversight of {SITE.proprietor}.
            </p>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          {FLEET.map((vehicle) => (
            <article
              key={vehicle.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier"
            >
              <div className="lg:col-span-5 relative min-h-[260px] bg-[#eae8e4]">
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
                      <Users className="w-4 h-4 text-[#b91c1c] shrink-0" />
                      <span>
                        <strong className="text-[#121517]">Ideal For:</strong>{" "}
                        {vehicle.idealFor}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Briefcase className="w-4 h-4 text-[#b91c1c] shrink-0" />
                      <span>
                        <strong className="text-[#121517]">Luggage:</strong>{" "}
                        {vehicle.luggage}
                      </span>
                    </p>
                    <p className="sm:col-span-2 flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#b91c1c] shrink-0" />
                      <span>
                        <strong className="text-[#121517]">Route Suitability:</strong>{" "}
                        {vehicle.terrain}
                      </span>
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#121517]/8">
                    {vehicle.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-[#44474a]">
                        <Check className="w-3.5 h-3.5 text-[#b91c1c] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-[#b91c1c] bg-[#f5f3ef] px-4 py-2.5 rounded-[4px] border border-[#dc2626]/30">
                    {vehicle.benchmarkNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#121517]/8">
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
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
