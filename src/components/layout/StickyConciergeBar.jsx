"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  Phone,
  X,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const WHATSAPP_TOPICS = [
  {
    title: "Kashmir & Divine Yatra (6N/7D)",
    subtitle: "Starts ₹11,999/- per person",
    msg: "Jai Mata Di! I would like to enquire about the Kashmir & Divine Yatra (6N/7D) package starting at ₹11,999/-.",
  },
  {
    title: "Helicopter / VIP Darshan / RFID",
    subtitle: "Katra ⇄ Sanjichhat & Bhawan guidance",
    msg: "Jai Mata Di! I need assistance with Katra Helicopter, VIP Darshan, or RFID Yatra Pass.",
  },
  {
    title: "Mountain Fleet & Cab Quote",
    subtitle: "Dzire, Innova Crysta, Tempo & Coach",
    msg: "Jai Mata Di! I would like a cab / Tempo Traveller quote from Satyam Sai Tour & Travels.",
  },
  {
    title: "Custom Family / Sangh Itinerary",
    subtitle: "Speak directly with Amit Thakur",
    msg: "Jai Mata Di! I would like to plan a custom family or group yatra with Amit Thakur.",
  },
];

export default function StickyConciergeBar() {
  const pathname = usePathname();
  const [waOpen, setWaOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!waOpen || !drawerRef.current) return;
    gsap.fromTo(
      drawerRef.current,
      { y: 18, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
    );
  }, [waOpen]);

  if (pathname?.startsWith("/booking")) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print flex flex-col items-end gap-3">
      {/* Expandable WhatsApp Concierge Menu */}
      {waOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-label="WhatsApp Concierge Quick Menu"
          className="w-[310px] sm:w-[350px] rounded-[10px] bg-[#0d0f11]/95 backdrop-blur-xl text-[#f5f3ef] border border-[#e0aa3e]/45 shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#171a1e] border-b border-[#262c34] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#e0aa3e]/60 shrink-0">
                <Image
                  src="/images/amit-thakur.jpg"
                  alt={SITE.proprietor}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="label-caps text-[9px] text-[#e0aa3e]">
                  Direct Katra Concierge
                </p>
                <p className="font-editorial text-lg text-[#f5f3ef] leading-tight">
                  WhatsApp {SITE.proprietor}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setWaOpen(false)}
              aria-label="Close WhatsApp menu"
              className="p-1.5 rounded-full text-[#a9adb5] hover:text-white hover:bg-[#242930]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 space-y-2">
            {WHATSAPP_TOPICS.map((topic) => (
              <a
                key={topic.title}
                href={getWhatsAppUrl(topic.msg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setWaOpen(false)}
                className="flex items-center justify-between gap-3 p-3 rounded-[6px] bg-[#171a1e] hover:bg-[#1d2126] border border-[#262c34] hover:border-[#25d366]/60 transition-colors group"
              >
                <div>
                  <p className="text-xs font-semibold text-[#f5f3ef] group-hover:text-[#25d366] transition-colors">
                    {topic.title}
                  </p>
                  <p className="text-[11px] text-[#a9adb5]">{topic.subtitle}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#a9adb5] group-hover:text-[#25d366] group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>

          <div className="px-3 pb-3 pt-1 flex items-center gap-2">
            <a
              href={SITE.telHref}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-[4px] border border-[#3d444e] hover:border-[#e0aa3e] text-[#f5f3ef] label-caps text-[10px] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#e0aa3e]" />
              Call
            </a>
            <Link
              href="/booking"
              onClick={() => setWaOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-[4px] bg-[#e0aa3e] hover:bg-[#eec061] text-[#121517] label-caps text-[10px] font-semibold transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              Book Form
            </Link>
          </div>
        </div>
      )}

      {/* Architectural Nocturne + Emerald Pill Concierge Trigger */}
      <button
        type="button"
        onClick={() => setWaOpen((prev) => !prev)}
        aria-label="Open WhatsApp Concierge"
        aria-expanded={waOpen}
        data-cursor="CHAT"
        className="group inline-flex items-center gap-2.5 p-1.5 sm:pl-2 sm:pr-4 sm:py-2 rounded-full bg-[#0d0f11]/95 backdrop-blur-md text-[#f5f3ef] border border-[#e0aa3e]/45 hover:border-[#25d366] shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5"
      >
        <span className="relative w-9 h-9 rounded-full bg-[#25d366] text-[#121517] flex items-center justify-center shrink-0">
          {waOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <WhatsAppIcon className="w-5 h-5" />
          )}
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#25d366] ring-2 ring-[#0d0f11] animate-pulse" />
        </span>
        <span className="hidden sm:block text-left leading-tight">
          <span className="block label-caps text-[9px] text-[#e0aa3e]">
            Katra Desk
          </span>
          <span className="block text-xs font-semibold text-[#f5f3ef] group-hover:text-[#25d366] transition-colors">
            WhatsApp Concierge
          </span>
        </span>
      </button>
    </div>
  );
}
