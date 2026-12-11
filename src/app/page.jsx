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
import KatraServicesShowcase from "@/components/home/KatraServicesShowcase";
import MountainFleetShowcase from "@/components/home/MountainFleetShowcase";
import KashmirExcursionsShowcase from "@/components/home/KashmirExcursionsShowcase";
import FaqAccordion from "@/components/home/FaqAccordion";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";
import { SERVICE_PAGE_LIST } from "@/data/servicePages";
import { BLOG_POSTS } from "@/data/blogs";

export default function HomePage() {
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

      {/* 2B. Katra Special Services (GSAP Showcase) */}
      <KatraServicesShowcase />

      {/* 2C. The Satyam Sai Mountain Fleet (GSAP Filterable Showcase) */}
      <MountainFleetShowcase />

      {/* 3. Kashmir Valley Excursions Interactive Showcase (2N/3D to 6N/7D) */}
      <KashmirExcursionsShowcase />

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
