import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE, getWhatsAppUrl } from "@/data/site";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Travel Guide | Satyam Sai Tour & Travels" };
  return {
    title: `${post.title} | Satyam Sai Tour & Travels`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="bg-[#fbf9f5] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] transition-colors">
      <article className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-10">
        <div className="space-y-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444] hover:text-[#121517] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Travel Guides
          </Link>

          <p className="label-caps text-[10px] text-[#75777a] dark:text-[#a9adb5]">
            {post.category} • {post.readTime} • {post.date}
          </p>

          <h1 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef] leading-tight">
            {post.title}
          </h1>

          <p className="text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden border border-[#121517]/10 dark:border-[#262c34]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 1000px) 100vw, 1000px"
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section
              key={sec.heading}
              className="bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-3"
            >
              <h2 className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Enquiry CTA */}
        <div className="bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#dc2626]/35 rounded-[8px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
              Direct Katra Ground Desk • Best Quote on enquiry
            </p>
            <p className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef] mt-1">
              Need a private cab or custom family package?
            </p>
          </div>
          <ResponsiveButtonGroup className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl(`Jai Mata Di! I read "${post.title}" and would like the Best Quote on enquiry.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#25d366] text-[#121517] label-caps font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={SITE.telHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              {SITE.phone}
            </a>
          </ResponsiveButtonGroup>
        </div>

        {/* More Guides */}
        <div className="pt-8 border-t border-[#121517]/10 dark:border-white/10 space-y-4">
          <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#ef4444]">
            More Travel Guides
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="p-4 rounded-[6px] bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] hover:border-[#dc2626] transition-colors flex flex-col justify-between gap-3"
              >
                <span className="font-editorial text-lg text-[#121517] dark:text-[#f5f3ef]">
                  {r.title}
                </span>
                <span className="inline-flex items-center gap-1 label-caps text-[9px] text-[#b91c1c] dark:text-[#ef4444]">
                  Read <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
