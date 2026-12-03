import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle, Phone, MapPin } from "lucide-react";
import { SERVICE_PAGE_LIST } from "@/data/servicePages";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE, getWhatsAppUrl } from "@/data/site";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export default function ServiceLandingTemplate({ page }) {
  const otherServices = SERVICE_PAGE_LIST.filter((s) => s.slug !== page.slug);

  return (
    <div className="bg-[#fbf9f5] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] transition-colors">
      {/* Hero Banner */}
      <section className="relative bg-[#0d0f11] text-[#f5f3ef] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src={page.heroImage}
            alt={page.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#0d0f11]/65 to-[#0d0f11]/85" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#dc2626] text-white shadow-sm label-caps text-[10px]">
              {page.eyebrow}
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#f5f3ef]">
              {page.h1}
            </h1>
            <p className="text-sm sm:text-base text-[#f5f3ef]/85 leading-relaxed">
              {page.intro}
            </p>
            <ResponsiveButtonGroup className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={`/booking?package=${page.relatedPackageSlug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
              >
                Request Best Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppUrl(page.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp {SITE.proprietor}
              </a>
              <a
                href={SITE.telHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-white/25 hover:border-[#dc2626] text-white label-caps transition-colors"
              >
                <Phone className="w-4 h-4 text-[#ef4444]" />
                {SITE.phone}
              </a>
            </ResponsiveButtonGroup>
          </div>
        </div>
      </section>

      {/* Main Content + Highlights */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Cols: Structured H2 / H3 Keyword Sections */}
          <div className="lg:col-span-8 space-y-8">
            {page.sections.map((sec) => (
              <div
                key={sec.h2}
                className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-4"
              >
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef]">
                    {sec.h2}
                  </h2>
                  <h3 className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] mt-1.5">
                    {sec.h3}
                  </h3>
                </div>
                <ul className="space-y-2.5 pt-3 border-t border-[#121517]/8 dark:border-[#262c34]">
                  {sec.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#44474a] dark:text-[#a9adb5]"
                    >
                      <Check className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right 4 Cols: Editorial Quote Card + Other Destination Services */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 shadow-atelier space-y-5">
              <div>
                <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                  Tariff &amp; Cab Allocation
                </p>
                <p className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef] mt-1 leading-tight">
                  Best Quote
                </p>
                <p className="text-xs text-[#75777a] dark:text-[#a9adb5]">
                  on enquiry • Tailored by dates &amp; group size
                </p>
              </div>

              <ul className="space-y-2 border-y border-[#121517]/10 dark:border-[#262c34] py-4">
                {page.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-[#44474a] dark:text-[#a9adb5]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#dc2626] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5">
                <Link
                  href={`/booking?package=${page.relatedPackageSlug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
                >
                  Open Booking Form
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(page.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] border border-[#25d366]/60 text-[#121517] dark:text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps text-[10px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Consult on WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-[#f5f3ef] dark:bg-[#121518] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 space-y-3">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                Destination Service Pages
              </p>
              <div className="flex flex-col gap-2">
                {otherServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="text-xs font-medium text-[#121517] dark:text-[#f5f3ef] hover:text-[#dc2626] dark:hover:text-[#ef4444] flex items-center justify-between py-1.5 border-b border-[#121517]/8 dark:border-white/8 last:border-b-0 transition-colors"
                  >
                    <span className="truncate pr-2">{s.h1}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#f5f3ef] dark:bg-[#121518] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 space-y-3">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
                Helpful Pilgrim &amp; Travel Guides
              </p>
              <div className="flex flex-col gap-2">
                {BLOG_POSTS.slice(0, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="text-xs text-[#44474a] dark:text-[#a9adb5] hover:text-[#dc2626] dark:hover:text-[#ef4444] py-1 transition-colors"
                  >
                    → {post.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
