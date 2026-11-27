import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, X as XIcon, Clock, MapPin, Mountain, MessageCircle } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { getWhatsAppUrl, SITE } from "@/data/site";
import TierCalculator from "@/components/packages/TierCalculator";
import ItineraryTimeline from "@/components/packages/ItineraryTimeline";

export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.title} (${pkg.duration})`,
    description: `${pkg.subtitle}. ${pkg.priceNote}. Orchestrated by Satyam Sai Tour & Travels, Katra.`,
  };
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();

  const related = PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  return (
    <div className="bg-[#fbf9f5]">
      {/* Hero */}
      <section className="relative bg-[#0d0f11] text-[#f5f3ef] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image
            src={pkg.heroImage}
            alt={pkg.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#0d0f11]/70 to-[#0d0f11]/85" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <nav aria-label="Breadcrumb" className="label-caps text-[10px] text-[#a9adb5] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#e0aa3e]">Home</Link>
            <span>/</span>
            <Link href="/packages" className="hover:text-[#e0aa3e]">Packages</Link>
            <span>/</span>
            <span className="text-[#e0aa3e]">{pkg.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-[4px] bg-[#261e0e] border border-[#e0aa3e]/40 text-[#e0aa3e] label-caps text-[10px]">
                {pkg.badge}
              </span>
              <h1 className="font-editorial text-4xl sm:text-6xl text-[#f5f3ef] leading-[1.08]">
                {pkg.title}
              </h1>
              <p className="text-base sm:text-lg text-[#f5f3ef]/85 max-w-2xl">
                {pkg.subtitle}
              </p>

              <div className="flex flex-wrap gap-5 pt-3 text-xs text-[#a9adb5]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#e0aa3e]" />
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mountain className="w-4 h-4 text-[#e0aa3e]" />
                  {pkg.elevation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#e0aa3e]" />
                  {pkg.route}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#171a1e]/95 border border-[#3d444e] rounded-[8px] p-6 space-y-4">
              <div>
                <p className="label-caps text-[10px] text-[#a9adb5]">Tariff</p>
                <p className="font-editorial text-3xl sm:text-4xl text-[#e0aa3e] mt-1">
                  {pkg.priceLabel}{" "}
                  <span className="text-xs font-sans text-[#a9adb5]">{pkg.priceUnit}</span>
                </p>
                <p className="text-xs text-[#a9adb5] mt-1">{pkg.priceNote}</p>
              </div>
              <div className="flex flex-col gap-2.5">
                <Link
                  href={`/booking?package=${pkg.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] bg-[#e0aa3e] hover:bg-[#eec061] text-[#121517] label-caps font-semibold transition-colors"
                >
                  Request Booking
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(pkg.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] border border-[#25d366]/60 text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp {SITE.proprietor}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16">
          {/* Tier Calculator if available */}
          {pkg.tiers && <TierCalculator pkg={pkg} />}

          {/* Highlights & Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="label-caps text-[#725b38]">Circuit Highlights</p>
              <h2 className="font-editorial text-3xl text-[#121517]">
                What Makes This Journey Seamless
              </h2>
              <ul className="space-y-3 pt-2">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#44474a]">
                    <Check className="w-4 h-4 text-[#725b38] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {pkg.gallery.slice(0, 4).map((img, i) => (
                <div
                  key={img}
                  className={`relative rounded-[8px] overflow-hidden border border-[#121517]/10 ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${pkg.title} visual ${i + 1}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Day-by-Day Itinerary */}
          <div className="space-y-8">
            <div>
              <p className="label-caps text-[#725b38] mb-2">Expedition Stepper</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
                Day-by-Day Journey Timeline
              </h2>
            </div>
            <ItineraryTimeline itinerary={pkg.itinerary} />
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier">
              <p className="label-caps text-[#725b38] mb-2">Verified Inclusions</p>
              <h3 className="font-editorial text-2xl text-[#121517] mb-5">
                Included in Your Package
              </h3>
              <ul className="space-y-3">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-[#44474a]">
                    <Check className="w-4 h-4 text-[#725b38] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#f5f3ef] border border-[#121517]/10 rounded-[8px] p-6 sm:p-8">
              <p className="label-caps text-[#75777a] mb-2">Transparent Exclusions</p>
              <h3 className="font-editorial text-2xl text-[#121517] mb-5">
                Not Included (Billed at Actuals / Optional)
              </h3>
              <ul className="space-y-3">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2.5 text-sm text-[#44474a]">
                    <XIcon className="w-4 h-4 text-[#75777a] shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Packages */}
          <div className="pt-8 border-t border-[#121517]/10">
            <h2 className="font-editorial text-3xl text-[#121517] mb-8">
              Other Curated Circuits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/packages/${rel.slug}`}
                  className="bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden hover:border-[#c5a880] transition-colors group"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={rel.heroImage}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="label-caps text-[10px] text-[#725b38]">{rel.duration}</p>
                    <h3 className="font-editorial text-xl text-[#121517] mt-1">{rel.title}</h3>
                    <p className="text-xs text-[#44474a] mt-1">{rel.priceLabel} {rel.priceUnit}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
