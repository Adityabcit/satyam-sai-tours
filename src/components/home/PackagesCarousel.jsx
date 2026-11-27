"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MessageCircle } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";

export default function PackagesCarousel() {
  const swiperRef = useRef(null);
  const carouselPackages = PACKAGES.filter((p) => p.slug !== "kashmir-divine-yatra");

  return (
    <section className="py-20 lg:py-28 bg-[#f5f3ef] border-y border-[#121517]/8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="label-caps text-[#725b38] mb-3">Curated Expeditions</p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] tracking-tight">
              Curated Himalayan Circuits
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/packages"
              className="label-caps text-[#121517] hover:text-[#725b38] border-b border-[#121517]/30 pb-1 transition-colors"
            >
              View All Packages
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous package"
                className="w-10 h-10 rounded-[4px] border border-[#121517]/15 bg-white hover:border-[#c5a880] flex items-center justify-center text-[#121517] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next package"
                className="w-10 h-10 rounded-[4px] border border-[#121517]/15 bg-white hover:border-[#c5a880] flex items-center justify-center text-[#121517] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 3.3 },
          }}
          className="!pb-4"
        >
          {carouselPackages.map((pkg) => (
            <SwiperSlide key={pkg.slug} className="!h-auto flex">
              <article className="w-full h-full flex flex-col bg-white border border-[#121517]/8 rounded-[8px] overflow-hidden shadow-atelier atelier-card group hover:border-[#c5a880]/60 transition-colors duration-300">
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#eae8e4]"
                >
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-[#121517]/90 text-[#e0aa3e] label-caps text-[9px]">
                    {pkg.badge}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-white label-caps text-[10px]">
                    <Clock className="w-3 h-3 text-[#e0aa3e]" />
                    {pkg.duration}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="label-caps text-[10px] text-[#725b38] mb-1.5">
                      {pkg.category}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#121517] mb-2">
                      <Link href={`/packages/${pkg.slug}`} className="hover:text-[#725b38] transition-colors">
                        {pkg.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#44474a] leading-relaxed mb-4">
                      {pkg.subtitle}
                    </p>
                    <ul className="space-y-1.5 border-t border-[#121517]/8 pt-3">
                      {pkg.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="text-xs text-[#44474a] flex items-start gap-2">
                          <span className="text-[#c5a880] mt-0.5">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#121517]/8 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="label-caps text-[9px] text-[#75777a]">Tariff</p>
                      <p className="font-editorial text-xl text-[#121517] whitespace-nowrap">
                        {pkg.priceLabel}
                      </p>
                      <p className="text-[11px] text-[#75777a] whitespace-nowrap">{pkg.priceUnit}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={getWhatsAppUrl(pkg.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${pkg.title} on WhatsApp`}
                        className="p-2.5 rounded-[4px] border border-[#25d366]/50 text-[#121517] hover:bg-[#25d366] hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                      <Link
                        href={`/packages/${pkg.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white label-caps text-[10px] whitespace-nowrap transition-colors"
                      >
                        Dossier
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
