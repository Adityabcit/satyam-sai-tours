"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Phone,
  CheckCircle2,
  AlertCircle,
  Send,
  Check,
  Compass,
  ChevronDown,
  X,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrubText from "@/components/motion/ScrubText";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const SPECIAL_REQUIREMENT_OPTIONS = [
  "Helicopter Tickets (Katra–Sanjichhat)",
  "Senior Citizen / Wheelchair / Palki",
  "VIP Darshan / Attka Aarti Slot",
  "Pure Vegetarian / Sattvic Meals (MAP)",
  "Budget Stay (₹1,000/- Economy)",
  "4-Star / 5-Star Luxury Hotels",
  "Dal Lake Houseboat Stay",
  "Gulmarg Gondola Phase 1 & 2",
  "Extra Bed / Triple Sharing Room",
  "Postpaid SIM / Station Pickup",
];

function parseRequirementTokens(value) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function QuickEnquirySection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    packageSlugs: ["kashmir-divine-yatra"],
    travelDate: "",
    travellers: "4 Guests (Family Innova)",
    requirements: [],
  });
  const [reqDraft, setReqDraft] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [reqDropdownOpen, setReqDropdownOpen] = useState(false);
  const reqBoxRef = useRef(null);
  const reqInputRef = useRef(null);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (reqBoxRef.current && !reqBoxRef.current.contains(e.target)) {
        setReqDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const selectedPkgs = PACKAGES.filter((p) =>
    form.packageSlugs.includes(p.slug)
  );
  const activePkgs = selectedPkgs.length ? selectedPkgs : [PACKAGES[0]];

  const togglePackage = (slug) => {
    setForm((prev) => {
      const exists = prev.packageSlugs.includes(slug);
      if (exists && prev.packageSlugs.length === 1) {
        return prev;
      }
      return {
        ...prev,
        packageSlugs: exists
          ? prev.packageSlugs.filter((s) => s !== slug)
          : [...prev.packageSlugs, slug],
      };
    });
  };

  const addRequirementPills = (items) => {
    const cleaned = items.map((s) => s.trim()).filter(Boolean);
    if (!cleaned.length) return;
    setForm((prev) => {
      const next = [...prev.requirements];
      cleaned.forEach((item) => {
        if (!next.some((r) => r.toLowerCase() === item.toLowerCase())) {
          next.push(item);
        }
      });
      return { ...prev, requirements: next };
    });
  };

  const removeRequirementPill = (item) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.filter(
        (r) => r.toLowerCase() !== item.toLowerCase()
      ),
    }));
  };

  const toggleRequirementOption = (option) => {
    setForm((prev) => {
      const exists = prev.requirements.some(
        (r) => r.toLowerCase() === option.toLowerCase()
      );
      return {
        ...prev,
        requirements: exists
          ? prev.requirements.filter(
              (r) => r.toLowerCase() !== option.toLowerCase()
            )
          : [...prev.requirements, option],
      };
    });
  };

  const handleReqInputChange = (e) => {
    const val = e.target.value;
    if (val.includes(",")) {
      const parts = val.split(",");
      const trailing = parts.pop() ?? "";
      addRequirementPills(parts);
      setReqDraft(trailing.trimStart());
    } else {
      setReqDraft(val);
    }
  };

  const handleReqKeyDown = (e) => {
    if (e.key === "Enter" && reqDraft.trim()) {
      e.preventDefault();
      addRequirementPills([reqDraft]);
      setReqDraft("");
    } else if (e.key === "Backspace" && !reqDraft && form.requirements.length) {
      e.preventDefault();
      setForm((prev) => ({
        ...prev,
        requirements: prev.requirements.slice(0, -1),
      }));
    }
  };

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
    const circuitsText = activePkgs
      .map((p) => `${p.title} (${p.duration})`)
      .join(", ");
    const allReqs = [
      ...form.requirements,
      ...(reqDraft.trim() ? [reqDraft.trim()] : []),
    ].join(", ");
    return `Jai Mata Di! Custom Expedition Request for Satyam Sai Tour & Travels:\n• Circuits (${activePkgs.length}): ${circuitsText}\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Email: ${form.email || "Not provided"}\n• Travel Date: ${form.travelDate}\n• Party / Tier: ${form.travellers}\n• Special Requirements: ${allReqs || "None"}`;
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
            <p className="label-caps text-[#b91c1c]">
              Bespoke Expedition Builder • Katra Ground Desk
            </p>
            <SplitHeading
              text="Customize Your Himalayan Pilgrimage or Holiday"
              highlightWord="Himalayan"
              variant="scrub"
              className="font-editorial text-3xl sm:text-5xl text-[#121517] leading-[1.1] tracking-tight"
            />
            <ScrubText
              text={`Select one or more circuits below, choose your travel dates, and send your personalized dossier directly to Proprietor ${SITE.proprietor} at Railway Road, Katra.`}
              className="text-sm sm:text-base text-[#44474a] leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 p-4 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier shrink-0">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#dc2626] shrink-0">
              <Image
                src="/images/amit-thakur.jpg"
                alt={SITE.proprietor}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="pr-2">
              <p className="label-caps text-[9px] text-[#b91c1c]">
                Direct Proprietor
              </p>
              <p className="font-editorial text-lg text-[#121517] leading-tight">
                {SITE.proprietor}
              </p>
              <a
                href={SITE.telHref}
                className="text-xs font-semibold text-[#44474a] hover:text-[#b91c1c]"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Main Interactive Builder Canvas (Light Atelier in Light Mode, Nocturne in Dark Mode) */}
        <div className="bg-white dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] border border-[#121517]/10 dark:border-[#262c34] rounded-[10px] p-6 sm:p-10 shadow-atelier space-y-8 transition-colors">
          {/* Step 1: Multi-Select Visual Circuit Selector Strip */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626]">
                Step 01 // Choose Your Himalayan Circuits (Multi-Select)
              </p>
              <span className="label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5]">
                {activePkgs.length} {activePkgs.length === 1 ? "Circuit" : "Circuits"} Selected
                <span className="hidden md:inline"> • {activePkgs[0].route}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {PACKAGES.map((pkg) => {
                const isSelected = form.packageSlugs.includes(pkg.slug);
                return (
                  <button
                    key={pkg.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => togglePackage(pkg.slug)}
                    className={`group text-left p-4 rounded-[8px] border transition-all duration-300 flex items-center gap-3.5 ${
                      isSelected
                        ? "bg-[#0d0f11] dark:bg-[#1d2126] text-[#f5f3ef] border-[#dc2626] shadow-[0_0_24px_rgba(220,38,38,0.14)]"
                        : "bg-[#fbf9f5] dark:bg-[#171a1e] text-[#121517] dark:text-[#f5f3ef] border-[#121517]/12 dark:border-[#262c34] hover:border-[#dc2626] dark:hover:border-[#3d444e]"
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
                        <span
                          className={`label-caps text-[9px] ${
                            isSelected
                              ? "text-[#dc2626]"
                              : "text-[#b91c1c] dark:text-[#dc2626]"
                          }`}
                        >
                          {pkg.duration}
                        </span>
                        <span
                          className={`w-4 h-4 rounded-[3px] flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? "bg-[#dc2626] border-[#dc2626] text-white"
                              : "border-[#121517]/25 dark:border-white/25"
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <p className="font-editorial text-lg truncate">
                        {pkg.title}
                      </p>
                      <p
                        className={`text-[11px] truncate ${
                          isSelected
                            ? "text-[#a9adb5]"
                            : "text-[#44474a] dark:text-[#a9adb5]"
                        }`}
                      >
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
                    Custom Dossier Ready for{" "}
                    {activePkgs.map((p) => p.title).join(" + ")}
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
                  className="px-5 py-3.5 rounded-[4px] border border-[#121517]/20 dark:border-[#3d444e] text-[#121517] dark:text-[#f5f3ef] hover:border-[#dc2626] dark:hover:border-[#dc2626] label-caps transition-colors"
                >
                  Modify Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6 pt-6 border-t border-[#121517]/10 dark:border-[#262c34]">
              <p className="label-caps text-[10px] text-[#b91c1c] dark:text-[#dc2626]">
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
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#dc2626] dark:focus:border-[#dc2626] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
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
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#dc2626] dark:focus:border-[#dc2626] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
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
                    className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] dark:bg-[#171a1e] border border-[#121517]/20 dark:border-[#3d444e] focus:border-[#dc2626] dark:focus:border-[#dc2626] focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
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

                {/* Hybrid Multi-Select Search/Type Input + Dropdown */}
                <div ref={reqBoxRef} className="relative">
                  <label htmlFor="qe-msg" className="block label-caps text-[10px] text-[#44474a] dark:text-[#a9adb5] mb-2">
                    Special Requirements (Select or Type with ,)
                  </label>
                  <div
                    onClick={() => {
                      setReqDropdownOpen(true);
                      reqInputRef.current?.focus();
                    }}
                    className="relative h-12 flex items-center pl-4 pr-10 rounded-[4px] bg-[#fbf9f5] dark:bg-[#121518] border border-[#121517]/20 dark:border-[#3d444e] focus-within:border-[#dc2626] dark:focus-within:border-[#dc2626] cursor-text"
                  >
                    <input
                      ref={reqInputRef}
                      id="qe-msg"
                      type="text"
                      data-pill-input
                      value={reqDraft}
                      onFocus={() => setReqDropdownOpen(true)}
                      onChange={handleReqInputChange}
                      onKeyDown={handleReqKeyDown}
                      placeholder={
                        form.requirements.length
                          ? `${form.requirements.length} selected — type or pick more...`
                          : "Select options or type: Elders, Helicopter..."
                      }
                      className="w-full bg-transparent focus:outline-none text-sm text-[#121517] dark:text-[#f5f3ef] placeholder:text-[#75777a] dark:placeholder:text-[#6c727d]"
                    />
                    <button
                      type="button"
                      aria-label="Toggle special requirements options"
                      aria-expanded={reqDropdownOpen}
                      onClick={(e) => {
                        e.stopPropagation();
                        setReqDropdownOpen((o) => !o);
                      }}
                      className="absolute right-0 top-0 h-12 w-10 flex items-center justify-center text-[#44474a] dark:text-[#a9adb5] hover:text-[#dc2626]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          reqDropdownOpen ? "rotate-180 text-[#dc2626]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {reqDropdownOpen && (
                    <div
                      role="listbox"
                      aria-multiselectable="true"
                      className="absolute left-0 right-0 top-full mt-1.5 z-40 max-h-64 overflow-y-auto rounded-[6px] bg-white dark:bg-[#171a1e] border border-[#121517]/15 dark:border-[#3d444e] shadow-xl p-1.5 space-y-0.5"
                    >
                      {reqDraft.trim() &&
                        !SPECIAL_REQUIREMENT_OPTIONS.some(
                          (o) => o.toLowerCase() === reqDraft.trim().toLowerCase()
                        ) && (
                          <button
                            type="button"
                            onClick={() => {
                              addRequirementPills([reqDraft]);
                              setReqDraft("");
                              reqInputRef.current?.focus();
                            }}
                            className="w-full text-left px-3 py-2 rounded-[4px] text-xs font-medium text-[#b91c1c] dark:text-[#ef4444] bg-[#dc2626]/8 hover:bg-[#dc2626]/15 flex items-center justify-between transition-colors"
                          >
                            <span>+ Add &ldquo;{reqDraft.trim()}&rdquo;</span>
                            <span className="label-caps text-[9px] opacity-75">Enter / ,</span>
                          </button>
                        )}
                      {SPECIAL_REQUIREMENT_OPTIONS.filter(
                        (option) =>
                          !reqDraft.trim() ||
                          option.toLowerCase().includes(reqDraft.trim().toLowerCase())
                      ).map((option) => {
                        const checked = form.requirements.some(
                          (r) => r.toLowerCase() === option.toLowerCase()
                        );
                        return (
                          <button
                            key={option}
                            type="button"
                            role="option"
                            aria-selected={checked}
                            onClick={() => toggleRequirementOption(option)}
                            className={`w-full text-left px-3 py-2 rounded-[4px] text-xs flex items-center gap-2.5 transition-colors ${
                              checked
                                ? "bg-[#dc2626]/10 text-[#b91c1c] dark:text-[#ef4444] font-medium"
                                : "text-[#121517] dark:text-[#f5f3ef] hover:bg-[#fbf9f5] dark:hover:bg-[#1d2126]"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 ${
                                checked
                                  ? "bg-[#dc2626] border-[#dc2626] text-white"
                                  : "border-[#121517]/25 dark:border-white/25"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Full-Width Selected Special Requirements Pill Bar */}
              {form.requirements.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 px-4 py-3 rounded-[6px] bg-[#fbf9f5] dark:bg-[#121518] border border-[#121517]/10 dark:border-[#262c34]">
                  <span className="label-caps text-[9px] text-[#75777a] dark:text-[#a9adb5] mr-1">
                    Requirements ({form.requirements.length}):
                  </span>
                  {form.requirements.map((req) => (
                    <span
                      key={req}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#dc2626]/12 text-[#b91c1c] dark:text-[#ef4444] border border-[#dc2626]/25 text-xs font-medium"
                    >
                      <span>{req}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${req}`}
                        onClick={() => removeRequirementPill(req)}
                        className="p-0.5 rounded-full hover:bg-[#dc2626] hover:text-white transition-colors shrink-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {form.requirements.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, requirements: [] }))
                      }
                      className="ml-auto label-caps text-[9px] text-[#75777a] hover:text-[#dc2626] dark:text-[#a9adb5] dark:hover:text-[#ef4444] transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>
              )}

              {/* Bottom Live Summary Action Bar */}
              <div className="pt-6 border-t border-[#121517]/10 dark:border-[#262c34] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#44474a] dark:text-[#a9adb5]">
                  <Compass className="w-4 h-4 text-[#b91c1c] dark:text-[#dc2626] shrink-0" />
                  <span>
                    Selected:{" "}
                    <strong className="text-[#121517] dark:text-[#f5f3ef]">
                      {activePkgs.map((p) => p.title).join(", ")}
                    </strong>{" "}
                    • {form.travellers}
                    {form.travelDate ? ` • ${form.travelDate}` : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Enquiry
                  </button>
                  <a
                    href={SITE.telHref}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border border-[#121517]/20 dark:border-[#3d444e] hover:border-[#dc2626] dark:hover:border-[#dc2626] text-[#121517] dark:text-[#f5f3ef] label-caps transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#b91c1c] dark:text-[#dc2626]" />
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
