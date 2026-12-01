import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Star, ShieldCheck, Users, Compass, Sparkles } from "lucide-react";
import CinematicHero from "@/components/motion/CinematicHero";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrubText from "@/components/motion/ScrubText";
import HorizontalCircuitStrip from "@/components/motion/HorizontalCircuitStrip";
import MagneticWrapper from "@/components/motion/MagneticButton";
import TiltCard from "@/components/motion/TiltCard";
import PackagesFilterGrid from "@/components/packages/PackagesFilterGrid";
import VisualStoriesSection from "@/components/home/VisualStoriesSection";
import QuickEnquirySection from "@/components/home/QuickEnquirySection";
import FaqAccordion from "@/components/home/FaqAccordion";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";
import { SERVICES } from "@/data/services";
import { FLEET } from "@/data/fleet";
import { SERVICE_PAGE_LIST } from "@/data/servicePages";
import { BLOG_POSTS } from "@/data/blogs";

export default function HomePage() {
  const signaturePkg = PACKAGES.find((p) => p.slug === "kashmir-divine-yatra");
  const primaryDestinations = DESTINATIONS.slice(0, 2);
  const secondaryDestinations = DESTINATIONS.slice(2, 5);

  return (
    <>
      {/* 1. Cinematic Multi-Scene GSAP Hero */}
      <CinematicHero />

      {/* 2. Pilgrim & Guest Rating Strip */}
      <section className="bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
            <div className="flex flex-col gap-1.5 border-l-2 border-[#dc2626] pl-4">
              <div className="flex items-center gap-1.5 text-[#dc2626]">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
                <span className="ml-1.5 label-caps text-[11px] font-semibold text-[#121517]">
                  4.9 / 5.0
                </span>
              </div>
              <h2 className="font-editorial text-xl text-[#121517]">
                Top-Rated Katra &amp; Kashmir Host
              </h2>
              <p className="text-xs text-[#44474a] leading-relaxed">
                Consistently rated by families &amp; yatris for punctual pickups and transparent local care.
              </p>
            </div>

            {[
              {
                score: "5.0 ★",
                label: "Darshan & RFID Assistance",
                detail: "Seamless Katra arrival, helicopter, battery car & Bhawan guidance.",
              },
              {
                score: "4.9 ★",
                label: "Mountain Fleet & Chauffeurs",
                detail: "Clean commercial yellow-plate cabs driven by highway-verified locals.",
              },
              {
                score: "4.9 ★",
                label: "ISO-Certified 24×7 Protocol",
                detail: "Direct helpline with Amit Thakur (+91 96972 90062 / +91 60052 33022).",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1.5 border-l-2 border-[#dc2626]/40 pl-4"
              >
                <span className="label-caps text-[10px] font-semibold text-[#b91c1c]">
                  {item.score} • Verified Service Rating
                </span>
                <h3 className="font-editorial text-lg text-[#121517]">
                  {item.label}
                </h3>
                <p className="text-xs text-[#44474a] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Signature Package: Kashmir & Divine Yatra (6N/7D) */}
      <section className="py-20 lg:py-28 bg-[#fbf9f5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="label-caps text-[#b91c1c] mb-3">
                Official Benchmark Package • {signaturePkg.duration}
              </p>
              <SplitHeading
                text={signaturePkg.title}
                highlightWord="Divine"
                variant="scrub"
                className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight"
              />
            </div>
            <ScrubText
              text={`${signaturePkg.subtitle} — private mountain transport from Katra pickup to Srinagar Airport drop.`}
              className="text-sm sm:text-base text-[#44474a] max-w-md"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 7-Col Image & Route Frame */}
            <Reveal variant="clip" className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] rounded-[8px] overflow-hidden border border-[#121517]/10 dark:border-[#262c34] shadow-atelier atelier-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={signaturePkg.heroImage}
                  alt={signaturePkg.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11]/75 via-[#0d0f11]/15 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-sm label-caps text-[10px]">
                  {signaturePkg.badge}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626] mb-2">
                    Scenic Circuit Route
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl text-[#121517] dark:text-[#f5f3ef]">
                    {signaturePkg.route}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    "Katra Arrival & RFID",
                    "Mata Vaishno Devi",
                    "Shiv Khori Cave",
                    "Peeda Rajma Halt",
                    "Gulmarg Gondola",
                    "Dal Lake Shikara",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-[4px] bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] text-[#44474a] dark:text-[#a9adb5] label-caps text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right 5-Col Tariff & Inclusions Dossier */}
            <Reveal
              delay={0.1}
              className="lg:col-span-5 bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#121517]/10">
                  <div>
                    <p className="label-caps text-[10px] text-[#b91c1c]">Duration</p>
                    <p className="font-editorial text-2xl text-[#121517] mt-1">
                      {signaturePkg.duration}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="label-caps text-[10px] text-[#75777a]">
                      Tariff
                    </p>
                    <p className="font-editorial text-2xl sm:text-3xl text-[#121517] leading-tight">
                      Best Quote
                    </p>
                    <p className="text-[11px] text-[#75777a]">on enquiry</p>
                  </div>
                </div>

                {/* Tier Breakdown */}
                <div className="space-y-2.5">
                  <p className="label-caps text-[10px] text-[#b91c1c]">
                    Transparent Vehicle Tiers
                  </p>
                  {signaturePkg.tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-[4px] bg-[#f5f3ef] border border-[#121517]/8"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#121517]">
                          {tier.label}
                        </p>
                        <p className="text-[11px] text-[#44474a]">{tier.vehicle}</p>
                      </div>
                      <span className="font-editorial text-sm sm:text-base text-[#b91c1c] shrink-0">
                        Best Quote on enquiry
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Inclusions */}
                <ul className="space-y-2 pt-1">
                  {signaturePkg.highlights.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#44474a]"
                    >
                      <Check className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#121517]/10">
                <MagneticWrapper className="flex-1">
                  <Link
                    href="/kashmir-yatra"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white border-b-2 border-[#dc2626] label-caps font-semibold transition-colors"
                  >
                    7-Day Itinerary
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagneticWrapper>
                <a
                  href={getWhatsAppUrl(signaturePkg.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#25d366] text-[#121517] hover:bg-[#25d366] label-caps font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3.5 Pinned Horizontal 7-Day Circuit Storytelling Strip (GSAP ScrollTrigger) */}
      <HorizontalCircuitStrip />

      {/* 4. Curated Himalayan Circuits Filter Grid */}
      <section className="py-20 lg:py-28 bg-[#f5f3ef] border-y border-[#121517]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="label-caps text-[#b91c1c] mb-3">Curated Expeditions</p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight">
                Curated Himalayan Circuits
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
            >
              View All Packages
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <PackagesFilterGrid maxItems={6} />
        </div>
      </section>

      {/* 5. Destinations Circuit Showcase */}
      <section className="py-20 lg:py-28 bg-[#fbf9f5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="label-caps text-[#b91c1c] mb-3">
                Sacred Shrines &amp; Alpine Glens
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight">
                Destinations Across Jammu, Kashmir &amp; Ladakh
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
            >
              Open Circuit Guide
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {/* 2 Primary Wide Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {primaryDestinations.map((dest) => (
              <TiltCard key={dest.slug}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  data-cursor="EXPLORE"
                  className="group relative aspect-[16/10] rounded-[8px] overflow-hidden bg-[#0d0f11] block border border-[#121517]/10"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/90 via-[#0d0f11]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-[#f5f3ef]">
                    <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] label-caps text-[9px] mb-2.5">
                      {dest.region} // {dest.elevation}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-[#f5f3ef]/80 max-w-lg">
                      {dest.tagline}
                    </p>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>

          {/* 3 Secondary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryDestinations.map((dest) => (
              <TiltCard key={dest.slug}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  data-cursor="VIEW"
                  className="group relative aspect-[4/3] rounded-[8px] overflow-hidden bg-[#0d0f11] block border border-[#121517]/10"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/90 via-[#0d0f11]/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-[#f5f3ef]">
                    <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] label-caps text-[9px] mb-2">
                      {dest.elevation} • {dest.bestSeason}
                    </span>
                    <h3 className="font-editorial text-xl sm:text-2xl">
                      {dest.name}
                    </h3>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Nocturne Visual Stories Showcase */}
      <VisualStoriesSection />

      {/* 7. Katra VIP Concierge Services & Mountain Fleet Preview */}
      <section className="py-20 lg:py-28 bg-[#fbf9f5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-20">
          {/* Services Grid */}
          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="label-caps text-[#b91c1c] mb-3">
                  Pilgrim VIP Concierge
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight">
                  Katra Special Services
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto"
              >
                All Services
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <Reveal
              stagger={0.07}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="p-6 sm:p-7 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier atelier-card flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="label-caps text-[10px] text-[#b91c1c] mb-2">
                      {srv.code}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#121517] mb-1.5">
                      {srv.title}
                    </h3>
                    <p className="text-xs font-medium text-[#b91c1c] mb-3">
                      {srv.subtitle}
                    </p>
                    <p className="text-sm text-[#44474a] leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl(srv.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 label-caps text-[10px] text-[#121517] hover:text-[#b91c1c] pt-3 border-t border-[#121517]/8 transition-colors"
                  >
                    Enquire on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Fleet Strip */}
          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="label-caps text-[#b91c1c] mb-3">
                  Verified Commercial Vehicles
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight">
                  The Satyam Sai Mountain Fleet
                </h2>
              </div>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
              >
                Inspect Full Fleet
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FLEET.map((vehicle) => (
                <TiltCard key={vehicle.id}>
                  <div
                    data-cursor="BOOK"
                    className="h-full bg-white border border-[#121517]/10 rounded-[8px] overflow-hidden shadow-atelier atelier-card group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-[#eae8e4] overflow-hidden">
                        <Image
                          src={vehicle.image}
                          alt={vehicle.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <p className="label-caps text-[10px] text-[#b91c1c]">
                          {vehicle.category}
                        </p>
                        <h3 className="font-editorial text-xl text-[#121517]">
                          {vehicle.name}
                        </h3>
                        <p className="text-xs text-[#44474a] leading-relaxed">
                          {vehicle.idealFor}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-[#121517]/8 flex items-center justify-between">
                      <span className="label-caps text-[10px] text-[#121517]">
                        {vehicle.capacity}
                      </span>
                      <a
                        href={getWhatsAppUrl(vehicle.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label-caps text-[10px] text-[#b91c1c] hover:text-[#121517]"
                      >
                        Book →
                      </a>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us — Editorial Seva Band */}
      <section className="py-16 lg:py-20 bg-[#f0eeea] border-y border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#b91c1c]" />
              <h3 className="font-editorial text-xl text-[#121517]">
                Zero Hidden Charges
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                All state road taxes, mountain tolls, parking, and driver allowances are
                clearly itemized in your tariff.
              </p>
            </div>
            <div className="space-y-2">
              <Users className="w-6 h-6 text-[#b91c1c]" />
              <h3 className="font-editorial text-xl text-[#121517]">
                Senior Citizen &amp; Family Care
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Patient pacing, RFID pass aid, and battery car / palki coordination for
                elders visiting Mata Vaishno Devi.
              </p>
            </div>
            <div className="space-y-2">
              <Compass className="w-6 h-6 text-[#b91c1c]" />
              <h3 className="font-editorial text-xl text-[#121517]">
                Mountain-Tested Chauffeurs
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Drivers experienced across Trikuta foothills, Banihal Tunnel, Gulmarg,
                Pahalgam, and Ladakh passes.
              </p>
            </div>
            <div className="space-y-2">
              <Sparkles className="w-6 h-6 text-[#b91c1c]" />
              <h3 className="font-editorial text-xl text-[#121517]">
                Atithi Devo Bhava
              </h3>
              <p className="text-sm text-[#44474a] leading-relaxed">
                Every journey is treated as sacred hospitality—personally overseen by
                Amit Thakur from Katra HQ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Quick Enquiry & Custom Itinerary Form */}
      <QuickEnquirySection />

      {/* 9.5 Destination Service Pages & Pilgrim Travel Guides (Blog) */}
      <section className="py-20 lg:py-24 bg-[#f5f3ef] border-t border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-14">
          {/* Destination Service Pages */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="label-caps text-[#b91c1c] mb-2">
                  Dedicated Destination Guides &amp; Cabs
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517] tracking-tight">
                  Destination-Wise Taxi &amp; Yatra Services
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
              >
                All Katra Services
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_PAGE_LIST.map((sp) => (
                <Link
                  key={sp.slug}
                  href={`/${sp.slug}`}
                  className="group p-5 rounded-[8px] bg-white border border-[#121517]/10 hover:border-[#dc2626] shadow-atelier transition-all flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="label-caps text-[9px] text-[#b91c1c] mb-1">
                      Best Quote on enquiry
                    </p>
                    <h3 className="font-editorial text-lg text-[#121517] group-hover:text-[#dc2626] transition-colors">
                      {sp.h1}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#dc2626] shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          {/* Blog / Pilgrim Guides */}
          <div className="space-y-6 pt-8 border-t border-[#121517]/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="label-caps text-[#b91c1c] mb-2">
                  Pilgrim &amp; Travel Journal
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517] tracking-tight">
                  Routes, Registrations &amp; Travel Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 label-caps text-[#121517] hover:text-[#b91c1c] border-b border-[#121517]/30 pb-1 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
              >
                Read All Guides
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-[#121517]/10 hover:border-[#dc2626] rounded-[8px] overflow-hidden shadow-atelier flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0f11]">
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="label-caps text-[9px] text-[#b91c1c]">
                        {post.category}
                      </p>
                      <h3 className="font-editorial text-lg text-[#121517] group-hover:text-[#dc2626] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#44474a] line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 pt-2 flex items-center justify-between label-caps text-[9px] text-[#b91c1c]">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Pilgrim & Traveler FAQs */}
      <FaqAccordion />
    </>
  );
}
