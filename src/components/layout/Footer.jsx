import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#f5f3ef] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] border-t border-[#121517]/10 dark:border-[#262c34] transition-colors no-print">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#121517]/10 dark:border-[#262c34]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#dc2626]/50 bg-white dark:bg-[#181b1f]">
                <Image
                  src="/images/logo.png"
                  alt="Satyam Sai Tour & Travels"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef]">
                  Satyam Sai Tour &amp; Travels
                </p>
                <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626]">
                  {SITE.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
              Registered Katra Destination Management Company (DMC) &amp;
              commercial yellow-plate ground operator. Orchestrating Mata
              Vaishno Devi darshans, Kashmir Valley holidays, and Leh-Ladakh
              expeditions under direct proprietor oversight by{" "}
              <strong className="text-[#121517] dark:text-[#f5f3ef] font-medium">
                {SITE.proprietor}
              </strong>
              .
            </p>

            <div className="space-y-2 pt-2 text-sm">
              {SITE.phones.map((ph) => (
                <a
                  key={ph}
                  href={`tel:${ph.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-[#121517] dark:text-[#f5f3ef] hover:text-[#dc2626] dark:hover:text-[#dc2626] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#dc2626]" />
                  <span>{ph}</span>
                </a>
              ))}
              {SITE.emails.map((em) => (
                <a
                  key={em}
                  href={`mailto:${em}`}
                  className="flex items-center gap-2.5 text-[#44474a] dark:text-[#a9adb5] hover:text-[#dc2626] dark:hover:text-[#dc2626] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#dc2626]" />
                  <span>{em}</span>
                </a>
              ))}
              <p className="text-xs text-[#44474a] dark:text-[#a9adb5] pt-1">
                {SITE.certification} • {SITE.branchNetwork}
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-[4px] bg-[#25d366]/15 border border-[#25d366]/50 text-[#121517] dark:text-[#25d366] hover:bg-[#25d366] hover:text-white dark:hover:text-[#121517] label-caps text-[10px] font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 stroke-[#15803d] group-hover:stroke-white dark:stroke-[#25d366] dark:group-hover:stroke-[#121517] transition-colors" />
                Speak Directly With Amit Thakur
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="label-caps text-[#b91c1c] dark:text-[#dc2626]">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#44474a] dark:text-[#a9adb5]">
              <li>
                <Link
                  href="/packages"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  All Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/kashmir-yatra"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Kashmir &amp; Divine Yatra
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Destinations Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/fleet"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Mountain Fleet
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Katra VIP Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Travel Guides (Blog)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Contact Concierge
                </Link>
              </li>
            </ul>
          </div>

          {/* Destination Service Pages */}
          <div className="lg:col-span-3 space-y-4">
            <p className="label-caps text-[#b91c1c] dark:text-[#dc2626]">
              Destination Services
            </p>
            <ul className="space-y-2.5 text-sm text-[#44474a] dark:text-[#a9adb5]">
              <li>
                <Link
                  href="/vaishno-devi-tour-package"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Vaishno Devi Tour &amp; Katra Taxi
                </Link>
              </li>
              <li>
                <Link
                  href="/kashmir-taxi-service"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Katra to Srinagar &amp; Kashmir Taxi
                </Link>
              </li>
              <li>
                <Link
                  href="/shiv-khori-4-devi-tour"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Shiv Khori &amp; 4 Devi Darshan
                </Link>
              </li>
              <li>
                <Link
                  href="/patnitop-bhaderwah-taxi"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Patnitop &amp; Bhaderwah Cab
                </Link>
              </li>
              <li>
                <Link
                  href="/leh-ladakh-tour-package"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Leh Ladakh Cab &amp; Bike Tour
                </Link>
              </li>
              <li>
                <Link
                  href="/himachal-amritsar-taxi"
                  className="hover:text-[#121517] dark:hover:text-[#f5f3ef] transition-colors"
                >
                  Amritsar, Dalhousie &amp; Himachal
                </Link>
              </li>
            </ul>
          </div>

          {/* Regional Desks */}
          <div className="lg:col-span-3 space-y-4">
            <p className="label-caps text-[#b91c1c] dark:text-[#dc2626]">
              Regional Concierge Desks
            </p>
            <div className="space-y-4 text-sm">
              {SITE.offices.map((office) => (
                <div key={office.id} className="space-y-1">
                  <p className="font-medium text-[#121517] dark:text-[#f5f3ef] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#dc2626] shrink-0" />
                    {office.title}
                  </p>
                  <p className="text-xs text-[#44474a] dark:text-[#a9adb5] pl-5 leading-relaxed">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 space-y-3 text-xs text-[#44474a] dark:text-[#6c727d]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>
              © {new Date().getFullYear()} {SITE.name}. Proprietor:{" "}
              {SITE.proprietor}. All Rights Reserved.
            </p>
            <p className="label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5]">
              Regd. Katra DMC • Commercial Yellow-Plate Permitted Fleet • Jai
              Mata Di
            </p>
          </div>
          <p className="text-center sm:text-right text-[11px] text-[#44474a] dark:text-[#8a909b]">
            Created by{" "}
            <a
              href="http://blackcapit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#121517] dark:text-[#f5f3ef] hover:text-[#dc2626] dark:hover:text-[#ef4444] underline underline-offset-4 decoration-[#121517]/25 dark:decoration-white/25 hover:decoration-[#dc2626] dark:hover:decoration-[#ef4444] transition-colors"
            >
              Black Cap IT
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
