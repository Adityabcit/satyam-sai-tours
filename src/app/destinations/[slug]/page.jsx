import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Mountain, Calendar, MessageCircle } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { PACKAGES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} — Travel & Yatra Guide`,
    description: `${dest.tagline} Elevation: ${dest.elevation}. Best season: ${dest.bestSeason}.`,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) notFound();

  const relatedPkg =
    PACKAGES.find((p) => p.slug === dest.relatedPackageSlug) || PACKAGES[0];

  return (
    <div className="bg-[#fbf9f5]">
      {/* Hero */}
      <section className="relative bg-[#0d0f11] text-[#f5f3ef] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src={dest.image}
            alt={dest.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#0d0f11]/65 to-[#0d0f11]/85" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <nav aria-label="Breadcrumb" className="label-caps text-[10px] text-[#a9adb5] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#e0aa3e]">Home</Link>
            <span>/</span>
            <Link href="/destinations" className="hover:text-[#e0aa3e]">Destinations</Link>
            <span>/</span>
            <span className="text-[#e0aa3e]">{dest.name}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="label-caps text-[#e0aa3e]">{dest.region}</p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#f5f3ef] leading-[1.08]">
              {dest.name}
            </h1>
            <p className="text-base sm:text-lg text-[#f5f3ef]/85 leading-relaxed">
              {dest.tagline}
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-xs text-[#a9adb5]">
              <span className="inline-flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-[#e0aa3e]" />
                Elevation: {dest.elevation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#e0aa3e]" />
                Best Season: {dest.bestSeason}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <p className="label-caps text-[#725b38]">Overview &amp; Ground Support</p>
              <h2 className="font-editorial text-3xl text-[#121517]">
                Orchestrated by Our Local Ground Desk
              </h2>
              <p className="text-base text-[#44474a] leading-relaxed">{dest.overview}</p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {dest.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="p-4 rounded-[6px] bg-white border border-[#121517]/10"
                  >
                    <p className="label-caps text-[9px] text-[#725b38]">{h.label}</p>
                    <p className="font-editorial text-xl text-[#121517] mt-1">{h.value}</p>
                    <p className="text-xs text-[#75777a]">{h.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-6 self-start">
              <p className="label-caps text-[#725b38]">Concierge Assistance</p>
              <h3 className="font-editorial text-2xl text-[#121517]">
                Satyam Sai Ground Services Here
              </h3>
              <ul className="space-y-3">
                {dest.conciergeServices.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-[#44474a]">
                    <Check className="w-4 h-4 text-[#725b38] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#121517]/10 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(`Jai Mata Di! I would like to enquire about visiting ${dest.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Plan on WhatsApp
                </a>
                <Link
                  href={`/packages/${relatedPkg.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps transition-colors"
                >
                  View {relatedPkg.title}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Gallery */}
          {dest.gallery?.length > 1 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#121517]">Visual Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dest.gallery.map((img, i) => (
                  <div
                    key={img}
                    className="relative aspect-[16/10] rounded-[8px] overflow-hidden border border-[#121517]/10"
                  >
                    <Image
                      src={img}
                      alt={`${dest.name} view ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
