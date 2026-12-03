import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE, getWhatsAppUrl } from "@/data/site";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export const metadata = {
  title: "Katra VIP & Pilgrim Services",
  description:
    "Katra–Sanjichhat helicopter booking guidance, VIP Darshan assistance, RFID Yatra Pass registration, Pony/Palki/Battery Car coordination, Bhawan stays, and Attka Aarti.",
};

const HERO_SERVICE_SLIDES = SERVICES.map((srv) => ({
  badge: srv.code,
  title: srv.title,
  subtitle: srv.subtitle,
  meta: "Katra Desk",
  image: srv.image,
  href: `#service-${srv.id}`,
  ctaLabel: "View Service",
}));

export default function ServicesPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Header */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="label-caps text-[#b91c1c]">
              Pilgrim VIP Concierge • Railway Road, Katra
            </p>
            <SplitHeading
              as="h1"
              text="Katra Special Pilgrimage Services"
              highlightWord="Pilgrimage"
              className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#44474a] leading-relaxed max-w-2xl">
              Eliminate confusion and long queues. Amit Thakur&apos;s on-ground Katra
              desk coordinates every step of your Mata Vaishno Devi darshan—from
              mandatory RFID cards to helicopter, hotels, and Corporate MICE guidance.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_SERVICE_SLIDES}
              eyebrow="Ground Protocol"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              Direct Katra Ground Coordination
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Complete Yatra, Hotel, Transport &amp; Corporate MICE Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <article
                key={srv.id}
                id={`service-${srv.id}`}
                className="scroll-mt-28 bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#eae8e4]">
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="label-caps text-[10px] text-[#b91c1c]">{srv.code}</p>
                    <h2 className="font-editorial text-2xl text-[#121517]">{srv.title}</h2>
                    <p className="text-xs font-semibold text-[#b91c1c]">{srv.subtitle}</p>
                    <p className="text-sm text-[#44474a] leading-relaxed">
                      {srv.description}
                    </p>
                    <ul className="space-y-2 pt-3 border-t border-[#121517]/8">
                      {srv.details.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-[#44474a]">
                          <Check className="w-3.5 h-3.5 text-[#b91c1c] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-[#121517]/8 bg-[#fbf9f5]">
                  <a
                    href={getWhatsAppUrl(srv.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps text-[10px] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25d366]" />
                    Coordinate via WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Nocturne Direct Desk CTA */}
          <div className="mt-16 p-8 sm:p-12 rounded-[8px] bg-[#0d0f11] text-[#f5f3ef] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="label-caps text-[#dc2626]">Direct Katra Ground Support</p>
              <h2 className="font-editorial text-3xl sm:text-4xl">
                Planning a Yatra with Senior Citizens or a Large Family Sangh?
              </h2>
              <p className="text-sm text-[#a9adb5]">
                Speak directly with {SITE.proprietor} before booking train or flight
                tickets so we can align your RFID, battery car, or helicopter window.
              </p>
            </div>
            <ResponsiveButtonGroup className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE.telHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] bg-[#dc2626] text-white label-caps font-semibold hover:bg-[#b91c1c] transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#3d444e] text-[#f5f3ef] hover:border-[#dc2626] label-caps transition-colors"
              >
                Contact Desk
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ResponsiveButtonGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
