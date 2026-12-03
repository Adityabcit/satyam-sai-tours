"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Printer,
  MessageCircle,
  Phone,
  ArrowLeft,
  Info,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

const FALLBACK_DEMO_DATA = {
  referenceCode: "DEMO-PREVIEW",
  isDemoRequest: true,
  packageTitle: "Kashmir & Divine Yatra",
  duration: "6 Nights / 7 Days",
  route: "Katra → Shiv Khori → Peeda → Srinagar → Gulmarg → Pahalgam",
  tierLabel: "04 PAX (Family)",
  vehicleName: "Dedicated Luxury AC Innova Crysta",
  perPersonRate: "Best Quote on enquiry",
  estimatedTotal: "Best Quote on enquiry",
  travelDate: "Sample Departure Date",
  pickupPoint: "Katra Railway Station (SVDK)",
  adults: 4,
  children: 0,
  seniors: 1,
  leadName: "Sample Guest Dossier",
  phone: "+91 98XXX XXXXX",
  email: "guest@example.com",
  city: "India",
  addOns: ["100% Sattvic Pure Veg (No Onion / Garlic) Preference"],
  paymentMethod: "katra-desk",
};

export default function ConfirmationVoucherClient() {
  const [data, setData] = useState(FALLBACK_DEMO_DATA);
  const [hasStoredRequest, setHasStoredRequest] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("satyam_sai_booking_request");
      if (raw) {
        setData(JSON.parse(raw));
        setHasStoredRequest(true);
      }
    } catch {
      // Fallback to demo preview
    }
  }, []);

  const whatsappText = `Jai Mata Di! Booking Request Summary (${data.referenceCode}):\n• Package: ${data.packageTitle} (${data.duration})\n• Tier/Vehicle: ${data.tierLabel} — ${data.vehicleName}\n• Lead Traveler: ${data.leadName} (${data.phone})\n• City: ${data.city}\n• Travel Date: ${data.travelDate}\n• Pickup: ${data.pickupPoint}\n• Party: ${data.adults} Adults, ${data.children} Children, ${data.seniors} Seniors\n• Estimated Tariff: ${data.estimatedTotal}`;

  return (
    <div className="bg-[#fbf9f5] py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Honest Demonstration Banner */}
        <div className="p-4 rounded-[6px] bg-[#2a0b0e] text-[#fecaca] border border-[#dc2626]/40 flex items-start gap-3 text-xs no-print">
          <Info className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
          <p>
            <strong>Booking Request Summary / Demonstration Voucher:</strong>{" "}
            {hasStoredRequest
              ? "Your frontend booking request has been prepared below. To confirm availability and lock your vehicle with Amit Thakur, please dispatch this summary via WhatsApp or phone."
              : "You are viewing a sample demonstration voucher. Submit the Booking Request form to populate your own traveler details."}
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#dc2626] text-white label-caps text-[10px]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Booking Request Summary • Demonstration Voucher
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl text-[#121517]">
              Expedition Request Dossier
            </h1>
            <p className="text-sm text-[#44474a] max-w-2xl">
              Share this dossier directly with Proprietor {SITE.proprietor} at Railway
              Road, Katra for live hotel, vehicle, and Shrine Board coordination.
            </p>
          </div>

          <ResponsiveButtonGroup className="flex flex-wrap gap-2.5 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#121517] text-white label-caps text-[10px] hover:bg-[#1e2328] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Summary
            </button>
            <a
              href={getWhatsAppUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#25d366] text-[#121517] label-caps text-[10px] font-semibold hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Send to WhatsApp
            </a>
          </ResponsiveButtonGroup>
        </div>

        {/* Main Voucher Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-[#121517]/15 rounded-[8px] p-6 sm:p-10 shadow-atelier space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#121517]/10">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#dc2626] shrink-0">
                  <Image
                    src="/images/logo.png"
                    alt="Satyam Sai Tour & Travels"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="label-caps text-[10px] text-[#b91c1c]">
                    Satyam Sai Tour &amp; Travels • Katra HQ
                  </p>
                  <h2 className="font-editorial text-2xl text-[#121517]">
                    Request Reference: {data.referenceCode}
                  </h2>
                </div>
              </div>
              <span className="px-3 py-1 rounded-[4px] bg-[#f5f3ef] border border-[#dc2626]/50 label-caps text-[10px] text-[#b91c1c]">
                PENDING KATRA DESK CONFIRMATION
              </span>
            </div>

            {/* Key Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="label-caps text-[9px] text-[#75777a]">Lead Traveler</p>
                <p className="font-semibold text-base text-[#121517] mt-1">
                  {data.leadName}
                </p>
                <p className="text-xs text-[#44474a]">{data.phone}</p>
                <p className="text-xs text-[#75777a]">{data.city}</p>
              </div>
              <div>
                <p className="label-caps text-[9px] text-[#75777a]">Selected Circuit</p>
                <p className="font-semibold text-base text-[#121517] mt-1">
                  {data.packageTitle}
                </p>
                <p className="text-xs text-[#44474a]">{data.duration}</p>
                <p className="text-xs text-[#75777a]">{data.tierLabel}</p>
              </div>
              <div>
                <p className="label-caps text-[9px] text-[#75777a]">Schedule &amp; Pickup</p>
                <p className="font-semibold text-base text-[#121517] mt-1">
                  {data.travelDate}
                </p>
                <p className="text-xs text-[#44474a]">{data.pickupPoint}</p>
                <p className="text-xs text-[#75777a]">{data.vehicleName}</p>
              </div>
            </div>

            <div className="p-5 rounded-[6px] bg-[#f5f3ef] border border-[#121517]/10 space-y-2">
              <p className="label-caps text-[10px] text-[#b91c1c]">
                Party Composition &amp; Preferences
              </p>
              <p className="text-sm text-[#121517]">
                <strong>Guests:</strong> {data.adults} Adults, {data.children} Children,{" "}
                {data.seniors} Senior Citizens
              </p>
              <p className="text-sm text-[#44474a]">
                <strong>Requested Guidance:</strong>{" "}
                {data.addOns?.length ? data.addOns.join(" • ") : "Standard Package"}
              </p>
            </div>

            <div className="pt-4 border-t border-[#121517]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#44474a] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#b91c1c]" />
                Railway Road, Katra, Jammu &amp; Kashmir – 182320
              </div>
              <div className="text-right">
                <p className="label-caps text-[9px] text-[#75777a]">
                  Proprietor Oversight
                </p>
                <p className="font-editorial text-xl text-[#121517]">
                  {SITE.proprietor}
                </p>
              </div>
            </div>
          </div>

          {/* Right Nocturne Settlement Summary */}
          <aside className="lg:col-span-4 mb-20 bg-[#0d0f11] text-[#f5f3ef] border border-[#262c34] rounded-[8px] p-6 sm:p-7 shadow-nocturne space-y-6">
            <div>
              <p className="label-caps text-[10px] text-[#ef4444]">
                Indicative Estimate
              </p>
              <h3 className="font-editorial text-2xl text-[#f5f3ef] mt-1">
                Tariff Summary
              </h3>
            </div>

            <div className="space-y-3 text-sm border-y border-[#262c34] py-4">
              <div className="flex justify-between">
                <span className="text-[#a9adb5]">Rate Basis</span>
                <span>{data.perPersonRate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#a9adb5]">Tolls &amp; State Taxes</span>
                <span className="text-[#ef4444]">Included</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#a9adb5]">Online Payment Taken</span>
                <span>No Online Charge (Enquiry Only)</span>
              </div>
            </div>

            <div>
              <p className="label-caps text-[10px] text-[#a9adb5]">
                Tariff Quote
              </p>
              <p className="font-editorial text-2xl text-[#ef4444] mt-1 leading-tight">
                Best Quote
              </p>
              <p className="text-xs text-[#a9adb5] mt-0.5">
                on enquiry
              </p>
            </div>

            <div className="space-y-3 no-print">
              <a
                href={getWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Dispatch to Amit Thakur
              </a>
              <a
                href={SITE.telHref}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] border border-[#3d444e] hover:border-[#dc2626] text-[#f5f3ef] label-caps text-[10px] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#dc2626]" />
                Call {SITE.phone}
              </a>
              <Link
                href="/booking"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-[#a9adb5] hover:text-white label-caps text-[10px]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Modify Request
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
