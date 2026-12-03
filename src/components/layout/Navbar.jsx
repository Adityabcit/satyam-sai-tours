"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, X, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { ThemeToggleButton } from "@/components/theme/ThemeProvider";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/kashmir-yatra", label: "Kashmir Yatra" },
  { href: "/destinations", label: "Destinations" },
  { href: "/fleet", label: "Fleet" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerRef = useRef(null);
  const linkRefs = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // GSAP Drawer Open / Close Choreography
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const items = linkRefs.current.filter(Boolean);

    if (mobileOpen) {
      gsap.killTweensOf([drawer, ...items, ctaRef.current]);
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 1, yPercent: 0, pointerEvents: "auto" });
        gsap.set(items, { opacity: 1, x: 0 });
        if (ctaRef.current) gsap.set(ctaRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(drawer, { autoAlpha: 1, pointerEvents: "auto" });
      const tl = gsap.timeline();
      tl.fromTo(
        drawer,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.42, ease: "power4.out" }
      )
        .fromTo(
          items,
          { x: -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.035,
            ease: "power3.out",
          },
          "-=0.22"
        )
        .fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" },
          "-=0.18"
        );
    } else {
      gsap.killTweensOf([drawer, ...items, ctaRef.current]);
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }
      gsap.to(drawer, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.28,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(drawer, { autoAlpha: 0, pointerEvents: "none" });
        },
      });
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 no-print">
      {/* Top Nocturne Utility Strip */}
      <div className="bg-[#0d0f11] text-[#f5f3ef] border-b border-[#262c34]">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-8 lg:px-12 xl:px-16 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-4 text-[#a9adb5]">
            <span className="label-caps text-[9.5px] sm:text-[10px] text-[#ef4444]">
              {SITE.tagline}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 label-caps text-[10px]">
              <MapPin className="w-3 h-3 text-[#ef4444]" />
              Railway Road, Katra (J&amp;K) – 182320
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline label-caps text-[10px] text-[#a9adb5]">
              Host: <strong className="text-[#f5f3ef] font-medium">{SITE.proprietor}</strong>
            </span>
            <a
              href={SITE.telHref}
              className="inline-flex items-center gap-1.5 label-caps text-[9.5px] sm:text-[10px] text-[#f5f3ef] hover:text-[#ef4444] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#ef4444]" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#fbf9f5]/95 dark:bg-[#0d0f11]/95 backdrop-blur-md border-b border-[#121517]/10 dark:border-white/10 transition-colors">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-8 lg:px-12 xl:px-16 h-[72px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
            <div className="relative w-9 h-9 min-[380px]:w-11 min-[380px]:h-11 rounded-full overflow-hidden border border-[#dc2626]/60 bg-white shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Image
                src="/images/logo.png"
                alt="Satyam Sai Tour & Travels Emblem"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-editorial text-base min-[380px]:text-lg sm:text-xl text-[#121517] dark:text-[#f5f3ef] tracking-tight">
                Satyam Sai
              </span>
              <span className="block uppercase font-semibold text-[7.5px] min-[380px]:text-[9px] text-[#b91c1c] dark:text-[#dc2626] tracking-[0.04em] min-[380px]:tracking-[0.16em] whitespace-nowrap">
                Tour &amp; Travels • Katra
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (xl+ with balanced gap so 1280px laptops stay spacious) */}
          <nav
            className="hidden xl:flex items-center gap-4 2xl:gap-6"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-2 text-[13px] font-medium tracking-wide whitespace-nowrap ${
                    isActive
                      ? "text-[#121517] dark:text-[#f5f3ef] font-semibold"
                      : "text-[#44474a] dark:text-[#a9adb5] hover:text-[#121517] dark:hover:text-[#f5f3ef]"
                  }`}
                >
                  <span className="relative block overflow-hidden h-[20px] leading-[20px]">
                    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block font-editorial italic text-[#b91c1c] dark:text-[#dc2626] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                    >
                      {link.label}
                    </span>
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#dc2626] dark:bg-[#dc2626] origin-center transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Smart Single-Line WhatsApp Pill + Theme + CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeToggleButton />

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              data-cursor="CHAT"
              className="hidden sm:inline-flex items-center gap-2 h-9 pl-1.5 pr-3.5 rounded-full border border-[#121517]/15 dark:border-[#3d444e] bg-[#f5f3ef] dark:bg-[#171a1e] hover:border-[#25d366] dark:hover:border-[#25d366] text-[#121517] dark:text-[#f5f3ef] whitespace-nowrap shrink-0 transition-all duration-300 group"
            >
              <span className="relative w-6 h-6 rounded-full bg-[#25d366] text-[#121517] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#25d366] ring-2 ring-[#f5f3ef] dark:ring-[#171a1e] animate-pulse" />
              </span>
              <span className="text-[11px] font-semibold tracking-wide group-hover:text-[#15803d] dark:group-hover:text-[#25d366] transition-colors">
                WhatsApp
              </span>
            </a>

            <Link
              href="/booking"
              data-cursor="BOOK"
              className="hidden md:inline-flex items-center justify-center h-9 px-4 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] hover:bg-[#1e2328] dark:hover:bg-[#b91c1c] text-white dark:text-white border-b-2 border-[#dc2626] dark:border-[#991b1b] label-caps text-[10px] font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Book Request
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 flex items-center justify-center rounded-[4px] border border-[#121517]/15 dark:border-[#3d444e] bg-white dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] hover:bg-[#f0eeea] dark:hover:bg-[#242930] transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* GSAP-Animated Mobile / Tablet Navigation Drawer */}
      <div
        ref={drawerRef}
        style={{ opacity: 0, pointerEvents: "none", clipPath: "inset(0% 0% 100% 0%)" }}
        aria-hidden={!mobileOpen}
        className="xl:hidden fixed inset-0 top-[109px] z-40 bg-[#fbf9f5] dark:bg-[#0d0f11] border-t border-[#121517]/10 dark:border-white/10 overflow-y-auto"
      >
        <nav className="px-5 sm:px-6 py-4 sm:py-6 flex flex-col gap-1" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link, idx) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between py-2.5 px-3.5 rounded-[6px] border-b border-[#121517]/8 dark:border-white/8 transition-colors ${
                  isActive
                    ? "bg-[#f0eeea] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-l-2 border-l-[#dc2626] dark:border-l-[#dc2626]"
                    : "text-[#44474a] dark:text-[#a9adb5] hover:bg-[#f5f3ef] dark:hover:bg-[#171a1e] hover:text-[#121517] dark:hover:text-[#f5f3ef]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-editorial text-lg sm:text-xl">{link.label}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#b91c1c] dark:text-[#dc2626]" />
              </Link>
            );
          })}

          <div
            ref={ctaRef}
            className="mt-3 pt-3.5 border-t border-[#121517]/10 dark:border-white/10 flex flex-col gap-2"
          >
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 sm:py-3 rounded-[4px] bg-[#121517] dark:bg-[#dc2626] text-white dark:text-white label-caps font-semibold"
            >
              Start Booking Request
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-[4px] bg-[#25d366] text-[#121517] label-caps font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Amit Thakur
            </a>
            <a
              href={SITE.telHref}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-[4px] border border-[#121517]/20 dark:border-[#3d444e] text-[#121517] dark:text-[#f5f3ef] label-caps font-semibold"
            >
              <Phone className="w-4 h-4 text-[#b91c1c] dark:text-[#dc2626]" />
              Call {SITE.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
