"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, CheckCircle2, AlertCircle, Send, Check, Compass } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrubText from "@/components/motion/ScrubText";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function QuickEnquirySection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    packageSlug: "kashmir-divine-yatra",
    travelDate: "",
    travellers: "4 Guests (Family Innova)",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectedPkg =
    PACKAGES.find((p) => p.slug === form.packageSlug) || PACKAGES[0];

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim()))
      nextErrors.phone = "Please enter a valid 10-digit phone or WhatsApp number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (!form.travelDate) nextErrors.travelDate = "Please select your preferred travel date.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppSummary = () => {
    return `Jai Mata Di! Custom Expedition Request for Satyam Sai Tour & Travels:\n• Circuit: ${selectedPkg.title} (${selectedPkg.duration})\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Email: ${form.email || "Not provided"}\n• Travel Date: ${form.travelDate}\n• Party / Tier: ${form.travellers}\n• Notes: ${form.message || "None"}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="quick-enquiry" className="py-20 lg:py-28 bg-[#fbf9f5]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
        {/* Top Editorial Header + Direct Proprietor Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#121517]/10">
          <div className="max-w-2xl space-y-3">
            <p className="label-caps text-[#725b38]">
              Bespoke Expedition Builder • Katra Ground Desk
            </p>
            <SplitHeading
              text="Customize Your Himalayan Pilgrimage or Holiday"
              highlightWord="Himalayan"
              variant="scrub"
              className="font-editorial text-3xl sm:text-5xl text-[#121517] leading-[1.1] tracking-tight"
            />
            <ScrubText
              text={`Select a circuit below, choose your travel dates, and send your personalized dossier directly to Proprietor ${SITE.proprietor} at Railway Road, Katra.`}
              className="text-sm sm:text-base text-[#44474a] leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 p-4 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier shrink-0">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#c5a880] shrink-0">
              <Image
                src="/images/amit-thakur.jpg"
                alt={SITE.proprietor}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="pr-2">
              <p className="label-caps text-[9px] text-[#725b38]">
                Direct Proprietor
              </p>
              <p className="font-editorial text-lg text-[#121517] leading-tight">
                {SITE.proprietor}
              </p>
              <a
                href={SITE.telHref}
                className="text-xs font-semibold text-[#44474a] hover:text-[#725b38]"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Main Interactive Builder Canvas (Light Atelier in Light Mode, Nocturne in Dark Mode) */}
        <div className="bg-white dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] border border-[#121517]/10 dark:border-[#262c34] rounded-[10px] p-6 sm:p-10 shadow-atelier space-y-8 transition-colors">
          {/* Step 1: Visual Circuit Selector Strip */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="label-caps text-[10px] text-[#725b38] dark:text-[#e0aa3e]">
                Step 01 // Choose Your Himalayan Circuit
              </p>
              <span className="label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] hidden sm:inline">
                {selectedPkg.route}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {PACKAGES.map((pkg) => {
                const isSelected = pkg.slug === form.packageSlug;
                return (
                  <button
                    key={pkg.slug}
                    type="button"
                    onClick={() => setForm({ ...form, packageSlug: pkg.slug })}
                    className={`group text-left p-4 rounded-[8px] border transition-all duration-300 flex items-center gap-3.5 ${
                      isSelected
                        ? "bg-[#0d0f11] dark:bg-[#1d2126] text-[#f5f3ef] border-[#e0aa3e] shadow-[0_0_24px_rgba(224,170,62,0.14)]"
                        : "bg-[#fbf9f5] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/12 dark:border-[#262c34] hover:border-[#c5a880] dark:hover:border-[#3d444e]"
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-[6px] overflow-hidden shrink-0">
                      <Image
                        src={pkg.heroImage}
                        alt={pkg.title}
                        fill
                        sizes="56px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`label-caps text-[9px] ${isSelected ? "text-[#e0aa3e]" : "text-[#725b38] dark:text-[#e0aa3e]"}`}>
                          {pkg.duration}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#e0aa3e] shrink-0" />}
                      </div>
                      <p className="font-editorial text-lg truncate">
                        {pkg.title}
                      </p>
                      <p className={`text-[11px] truncate ${isSelected ? "text-[#a9adb5]" : "text-[#44474a] dark:text-[#a9adb5]"}`}>
                        {pkg.priceLabel} {pkg.priceUnit}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Traveler & Date Configuration */}
          {submitted ? (
            <div className="py-8 space-y-6 border-t border-[#121517]/10 dark:border-[#262c34]">
              <div className="flex items-start gap-4 p-6 rounded-[8px] bg-[#f5f3ef] dark:bg-[#171a1e] border border-[#25d366]/45">
                <CheckCircle2 className="w-6 h-6 text-[#25d366] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h4 className="font-editorial text-2xl text-[#121517] dark:text-[#f5f3ef]">
                    Custom Dossier Ready for {selectedPkg.title}
                  </h4>
                  <p className="text-sm text-[#44474a] dark:text-[#a9adb5] leading-relaxed">
                    This frontend portal prepares your itinerary summary without storing
                    data on a server. Click below to dispatch your details directly to{" "}
                    <strong className="text-[#121517] dark:text-[#f5f3ef]">{SITE.proprietor}</strong> on WhatsApp.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(buildWhatsAppSummary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#25d366] hover:bg-[#20bd5a] text-[#121517] label-caps font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Send to Amit Thakur on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-3.5 rounded-[4px] border border-[#121517]/20 dark:border-[#3d444e] text-[#121517] dark:text-[#f5f3ef] hover:border-[#c5a880] dark:hover:border-[#e0aa3e] label-caps transition-colors"
                >
                  Modify Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6 pt-6 border-t border-[#121517]/10 dark:border-[#262c34]">
              <p className="label-caps text-[10px] text-[#725b38] dark:text-[#e0aa3e]">
                Step 02 // Traveler &amp; Departure Details
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="qe-name" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="qe-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rajesh Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#c5a880] dark:focus:border-[#e0aa3e] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#ba1a1a] dark:text-[#ffb4ab] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="qe-phone" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="qe-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#c5a880] dark:focus:border-[#e0aa3e] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#ba1a1a] dark:text-[#ffb4ab] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="qe-email" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Email Address (Optional)
                  </label>
                  <input
                    id="qe-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#c5a880] dark:focus:border-[#e0aa3e] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#ba1a1a] dark:text-[#ffb4ab] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="qe-date" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Preferred Travel Date *
                  </label>
                  <CustomDatePicker
                    id="qe-date"
                    value={form.travelDate}
                    onChange={(val) => setForm({ ...form, travelDate: val })}
                    ariaInvalid={Boolean(errors.travelDate)}
                  />
                  {errors.travelDate && (
                    <p className="mt-1.5 text-xs text-[#ba1a1a] dark:text-[#ffb4ab] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.travelDate}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="qe-pax" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Group Size / Vehicle Tier
                  </label>
                  <CustomSelect
                    id="qe-pax"
                    value={form.travellers}
                    onChange={(val) => setForm({ ...form, travellers: val })}
                    options={[
                      "2 Guests (Couple Sedan)",
                      "4 Guests (Family Innova)",
                      "6–7 Guests (Innova Crysta)",
                      "10+ Guests (17-Seater Coach)",
                      "25+ Guests (Deluxe Coach)",
                    ]}
                  />
                </div>

                <div>
                  <label htmlFor="qe-msg" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Special Requirements
                  </label>
                  <input
                    id="qe-msg"
                    type="text"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Elders, Helicopter, Sattvic meals..."
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#c5a880] dark:focus:border-[#e0aa3e] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
                  />
                </div>
              </div>

              {/* Bottom Live Summary Action Bar */}
              <div className="pt-6 border-t border-[#121517]/10 dark:border-[#262c34] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#44474a] dark:text-[#a9adb5]">
                  <Compass className="w-4 h-4 text-[#725b38] dark:text-[#e0aa3e] shrink-0" />
                  <span>
                    Selected: <strong className="text-[#121517] dark:text-[#f5f3ef]">{selectedPkg.title}</strong> •{" "}
                    {form.travellers}
                    {form.travelDate ? ` • ${form.travelDate}` : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#e0aa3e] hover:bg-[#eec061] text-[#121517] label-caps font-semibold transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Enquiry
                  </button>
                  <a
                    href={SITE.telHref}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#121517]/20 dark:border-[#3d444e] hover:border-[#c5a880] dark:hover:border-[#e0aa3e] text-[#121517] dark:text-[#f5f3ef] label-caps transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#725b38] dark:text-[#e0aa3e]" />
                    Call {SITE.phone}
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
