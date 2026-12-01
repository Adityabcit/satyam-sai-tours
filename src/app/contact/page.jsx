import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from "lucide-react";
import QuickEnquirySection from "@/components/home/QuickEnquirySection";
import { SITE, getWhatsAppUrl } from "@/data/site";

export const metadata = {
  title: "Contact & Bespoke Concierge Desk",
  description:
    "Reach Proprietor Amit Thakur (+91 96972 90062, amitthakur693@gmail.com) at our Katra Head Office (Railway Road, Katra), Srinagar Desk, or Leh Desk.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="label-caps text-[#b91c1c]">
                Concierge &amp; Outpost Directory
              </p>
              <h1 className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight">
                Direct Proprietor Concierge &amp; Himalayan Desks
              </h1>
              <p className="text-base sm:text-lg text-[#44474a] leading-relaxed max-w-2xl">
                Connect directly with Proprietor {SITE.proprietor} and our stationed
                Katra, Srinagar, and Leh ground desks. Zero impersonal switchboards.
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-[8px] bg-[#f5f3ef] border border-[#121517]/10 space-y-3">
              <p className="label-caps text-[10px] text-[#b91c1c]">
                {SITE.certification}
              </p>
              <p className="font-editorial text-2xl text-[#121517]">
                {SITE.proprietor}
              </p>
              <p className="text-xs text-[#44474a]">
                Branch Network: {SITE.branchNetwork}
              </p>
              <div className="space-y-1.5 text-sm">
                {SITE.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 text-[#121517] hover:text-[#b91c1c] font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#b91c1c]" />
                    {ph}
                  </a>
                ))}
                {SITE.emails.map((em) => (
                  <a
                    key={em}
                    href={`mailto:${em}`}
                    className="flex items-center gap-2 text-[#44474a] hover:text-[#b91c1c]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#b91c1c]" />
                    {em}
                  </a>
                ))}
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps text-[10px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Direct WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Physical Stations */}
      <section className="py-16 lg:py-20 border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">
              Established Ground Stations
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
              Three Regional Desks Across Jammu, Kashmir &amp; Ladakh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE.offices.map((office) => (
              <div
                key={office.id}
                className="bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#0d0f11]">
                    <Image
                      src={office.image}
                      alt={office.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] label-caps text-[9px]">
                      {office.label}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-editorial text-2xl text-[#121517]">
                      {office.title}
                    </h3>
                    <p className="text-sm text-[#44474a] leading-relaxed flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </p>
                    <div className="pt-3 border-t border-[#121517]/8 space-y-1.5 text-xs text-[#44474a]">
                      <p>
                        <strong className="text-[#121517]">Desk Lead:</strong>{" "}
                        {office.lead}
                      </p>
                      <p>
                        <strong className="text-[#121517]">Hours:</strong>{" "}
                        {office.hours}
                      </p>
                      <p>
                        <strong className="text-[#121517]">Specialty:</strong>{" "}
                        {office.specialty}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#121517]/8 bg-[#fbf9f5] flex items-center justify-between">
                  <a
                    href={SITE.telHref}
                    className="label-caps text-[10px] text-[#121517] hover:text-[#b91c1c]"
                  >
                    {SITE.phone}
                  </a>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 label-caps text-[10px] text-[#b91c1c] hover:text-[#121517]"
                  >
                    Open Map <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Validated Custom Itinerary Enquiry Form */}
      <QuickEnquirySection />
    </div>
  );
}
