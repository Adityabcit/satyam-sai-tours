import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import HeroFeatureDeck from "@/components/motion/HeroFeatureDeck";
import { BLOG_POSTS } from "@/data/blogs";
import { SERVICE_PAGE_LIST } from "@/data/servicePages";

export const metadata = {
  title: "Pilgrimage & Himalayan Travel Guides (Blog) | Satyam Sai Tour & Travels",
  description:
    "Read Katra to Shiv Khori taxi route guide, Amarnath Yatra registration & Baltal vs Pahalgam guide, best time to visit Bhaderwah & Patnitop, and Vaishno Devi Helicopter/RFID tips.",
};

const HERO_BLOG_SLIDES = BLOG_POSTS.map((post) => ({
  badge: post.category,
  title: post.title,
  subtitle: post.excerpt,
  meta: post.readTime,
  image: post.image,
  href: `/blog/${post.slug}`,
  ctaLabel: "Read Guide",
}));

export default function BlogIndexPage() {
  return (
    <div className="bg-[#fbf9f5] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] transition-colors">
      <section className="py-14 lg:py-20 border-b border-[#121517]/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="label-caps text-[#b91c1c] dark:text-[#ef4444]">
              Pilgrim &amp; Travel Journal
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#121517] dark:text-[#f5f3ef] tracking-tight">
              Yatra Routes, Permits &amp;{" "}
              <span className="italic text-[#dc2626] dark:text-[#ef4444]">Valley Guides</span>
            </h1>
            <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed max-w-2xl">
              Practical local insights by Satyam Sai Tour &amp; Travels (Katra) — from
              Katra to Shiv Khori cab routes and Amarnath Yatra Baltal vs Pahalgam
              comparisons to Bhaderwah, Patnitop, and Vaishno Devi Helicopter &amp; RFID
              checklists.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroFeatureDeck
              slides={HERO_BLOG_SLIDES}
              eyebrow="Field Dispatches"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] dark:text-[#ef4444] mb-2">
              Verified Field Dispatches &amp; Checklists
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517] dark:text-[#f5f3ef]">
              Latest Travel Advisories &amp; Pilgrimage Guides
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] overflow-hidden shadow-atelier atelier-card flex flex-col justify-between group"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden bg-[#0d0f11]"
                  >
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/75 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] label-caps text-[9px]">
                      {post.category}
                    </span>
                  </Link>
                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-3 label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
                      <span className="inline-flex items-center gap-1 text-[#b91c1c] dark:text-[#ef4444]">
                        <BookOpen className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[#121517] dark:text-[#f5f3ef]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[#dc2626] dark:hover:text-[#ef4444] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-8 py-4 border-t border-[#121517]/8 dark:border-[#262c34] flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 label-caps text-[10px] font-semibold text-[#b91c1c] dark:text-[#ef4444] hover:text-[#121517] dark:hover:text-white transition-colors"
                  >
                    Read Full Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Destination Service Pages Directory */}
          <div className="mt-16 pt-12 border-t border-[#121517]/10 dark:border-white/10">
            <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] mb-4">
              Destination-Wise Service Pages
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_PAGE_LIST.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}`}
                  className="p-5 rounded-[8px] bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] hover:border-[#dc2626] transition-colors flex items-center justify-between gap-3"
                >
                  <span className="font-editorial text-lg text-[#121517] dark:text-[#f5f3ef]">
                    {s.h1}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#dc2626] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
