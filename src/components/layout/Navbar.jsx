"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin } from "lucide-react";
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
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 no-print">
      {/* Top Nocturne Utility Strip */}
      <div className="bg-[#0d0f11] text-[#f5f3ef] border-b border-[#262c34]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-4 text-[#a9adb5]">
            <span className="label-caps text-[10px] text-[#e0aa3e]">
              {SITE.tagline}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 label-caps text-[10px]">
              <MapPin className="w-3 h-3 text-[#e0aa3e]" />
              Railway Road, Katra (J&amp;K) – 182320
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline label-caps text-[10px] text-[#a9adb5]">
              Host: <strong className="text-[#f5f3ef] font-medium">{SITE.proprietor}</strong>
            </span>
            <a
              href={SITE.telHref}
              className="inline-flex items-center gap-1.5 label-caps text-[10px] text-[#f5f3ef] hover:text-[#e0aa3e] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#e0aa3e]" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Light Mode Alpine Atelier Navigation Bar */}
      <div className="bg-[#fbf9f5]/95 backdrop-blur-md border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 h-20 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#c5a880]/60 bg-white shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/logo.png"
                alt="Satyam Sai Tour & Travels Emblem"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-editorial text-lg sm:text-xl text-[#121517] tracking-tight">
                Satyam Sai
              </span>
              <span className="block label-caps text-[9px] text-[#725b38] tracking-[0.18em]">
                Tour &amp; Travels • Katra
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Rolling Dual-Layer Hover (xl+ so zero 2-line wrap below 1440px) */}
          <nav className="hidden xl:flex items-center gap-5" aria-label="Main Navigation">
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
                      ? "text-[#121517] font-semibold"
                      : "text-[#44474a] hover:text-[#121517]"
                  }`}
                >
                  <span className="relative block overflow-hidden h-[20px] leading-[20px]">
                    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block font-editorial italic text-[#725b38] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                    >
                      {link.label}
                    </span>
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#c5a880] origin-center transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggleButton />

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden sm:inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border border-[#121517]/15 dark:border-[#262c34] bg-[#f5f3ef] dark:bg-[#171a1e] hover:border-[#25d366] text-[#121517] dark:text-[#f5f3ef] transition-all duration-300 group"
            >
              <span className="relative w-6 h-6 rounded-full bg-[#25d366] text-[#121517] flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#25d366] ring-2 ring-[#f5f3ef] dark:ring-[#171a1e] animate-pulse" />
              </span>
              <span className="text-left leading-none">
                <span className="block label-caps text-[8px] text-[#725b38] dark:text-[#e0aa3e]">
                  24/7 Desk
                </span>
                <span className="block text-[11px] font-semibold">WhatsApp</span>
              </span>
            </a>

            <Link
              href="/booking"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white border-b-2 border-[#c5a880] label-caps text-[10px] font-semibold whitespace-nowrap transition-colors"
            >
              Book Request
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2.5 rounded-[4px] border border-[#121517]/15 text-[#121517] hover:bg-[#f0eeea] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 top-[113px] z-40 bg-[#fbf9f5] border-t border-[#121517]/10 overflow-y-auto">
          <nav className="px-6 py-8 flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 px-4 rounded-[4px] border-b border-[#121517]/8 font-editorial text-xl transition-colors ${
                    isActive
                      ? "bg-[#f0eeea] text-[#121517] border-l-2 border-l-[#c5a880]"
                      : "text-[#44474a] hover:bg-[#f5f3ef] hover:text-[#121517]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-6 pt-6 border-t border-[#121517]/10 flex flex-col gap-3">
              <Link
                href="/booking"
                className="w-full text-center py-3.5 rounded-[4px] bg-[#121517] text-white label-caps font-semibold"
              >
                Start Booking Request
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#25d366] text-[#121517] label-caps font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Amit Thakur
              </a>
              <a
                href={SITE.telHref}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] border border-[#121517]/20 text-[#121517] label-caps font-semibold"
              >
                <Phone className="w-4 h-4 text-[#725b38]" />
                Call {SITE.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
