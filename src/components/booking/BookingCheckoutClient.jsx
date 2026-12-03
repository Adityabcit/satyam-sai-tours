"use client";

import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import {
  Check,
  AlertCircle,
  MessageCircle,
  Phone,
  ShieldCheck,
  CreditCard,
  QrCode,
  Building2,
  ArrowRight,
  Info,
} from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { FLEET } from "@/data/fleet";
import { SITE, getWhatsAppUrl } from "@/data/site";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import CustomNumberInput from "@/components/ui/CustomNumberInput";
import RollingPrice from "@/components/booking/RollingPrice";

const ADD_ONS = [
  {
    id: "helicopter-guidance",
    label: "Katra ⇄ Sanjichhat Helicopter Slot Guidance",
    note: "Official Shrine Board slot coordination & helipad transfer",
    tag: "COORDINATION",
  },
  {
    id: "battery-car-palki",
    label: "Senior Citizen Battery Car / Palki Assistance",
    note: "Adhkuwari ⇄ Bhawan priority mobility planning",
    tag: "ELDER CARE",
  },
  {
    id: "attka-aarti",
    label: "Attka Aarti Darshan Slot Guidance",
    note: "Morning or evening sanctum aarti coordination",
    tag: "SACRED",
  },
  {
    id: "sattvic-meals",
    label: "100% Sattvic Pure Veg (No Onion / Garlic) Preference",
    note: "Coordinated across Katra & Srinagar partner kitchens",
    tag: "COMPLIMENTARY",
  },
];

function BookingCheckoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPkg = searchParams.get("package") || "kashmir-divine-yatra";
  const initialTierParam = searchParams.get("tier");
  const initialVehicle = searchParams.get("vehicle") || "";
  const matchedFleet = useMemo(
    () => FLEET.find((v) => v.id === initialVehicle) || null,
    [initialVehicle]
  );

  const resolvedInitialTier =
    initialTierParam || matchedFleet?.defaultTierId || "group-coach";
  const resolvedInitialAdults =
    matchedFleet?.defaultAdults ||
    (resolvedInitialTier === "couple-sedan"
      ? 2
      : resolvedInitialTier === "family-innova"
      ? 4
      : 4);

  const [selectedPkgSlug, setSelectedPkgSlug] = useState(
    PACKAGES.some((p) => p.slug === initialPkg) ? initialPkg : "kashmir-divine-yatra"
  );
  const [selectedTierId, setSelectedTierId] = useState(resolvedInitialTier);
  const [selectedVehicleId, setSelectedVehicleId] = useState(
    matchedFleet ? matchedFleet.id : "innova-crysta"
  );
  const [vehicleOverrideActive, setVehicleOverrideActive] = useState(Boolean(matchedFleet));
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(resolvedInitialAdults);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors] = useState(0);

  useEffect(() => {
    if (matchedFleet) {
      setSelectedVehicleId(matchedFleet.id);
      if (!initialTierParam) {
        setSelectedTierId(matchedFleet.defaultTierId);
      }
      setAdults(matchedFleet.defaultAdults);
      setVehicleOverrideActive(true);
    } else if (initialTierParam) {
      setSelectedTierId(initialTierParam);
      setVehicleOverrideActive(false);
    }
  }, [matchedFleet, initialTierParam]);

  const [leadName, setLeadName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [pickupPoint, setPickupPoint] = useState("Katra Railway Station (SVDK)");

  const [selectedAddOns, setSelectedAddOns] = useState(["sattvic-meals"]);
  const [paymentMethod, setPaymentMethod] = useState("upi-demo");
  const [errors, setErrors] = useState({});

  const activePkg = useMemo(
    () => PACKAGES.find((p) => p.slug === selectedPkgSlug) || PACKAGES[0],
    [selectedPkgSlug]
  );

  const activeTier = useMemo(() => {
    if (!activePkg.tiers?.length) return null;
    return (
      activePkg.tiers.find((t) => t.id === selectedTierId) || activePkg.tiers[0]
    );
  }, [activePkg, selectedTierId]);

  const syncTierForTravelers = (nextAdults, nextChildren, nextSeniors) => {
    const total =
      Number(nextAdults || 0) + Number(nextChildren || 0) + Number(nextSeniors || 0);
    const autoTierId =
      total <= 2 ? "couple-sedan" : total <= 7 ? "family-innova" : "group-coach";

    if (activePkg.tiers?.some((t) => t.id === autoTierId)) {
      setSelectedTierId(autoTierId);
      setVehicleOverrideActive(
        Boolean(matchedFleet && matchedFleet.defaultTierId === autoTierId)
      );
    } else {
      const autoVehicleId =
        total <= 2
          ? "dzire-etios"
          : total <= 7
          ? "innova-crysta"
          : "tempo-traveller";
      setSelectedVehicleId(autoVehicleId);
    }
  };

  const estimatedTotal = useMemo(() => {
    if (!activeTier) return null;
    return activeTier.price * Number(adults || 1);
  }, [activeTier, adults]);

  const asideRef = useRef(null);
  const tariffRef = useRef(null);
  const hasMountedPreviewRef = useRef(false);

  const targetTierText = activeTier ? activeTier.label : activePkg.category;
  const targetVehicleText =
    (vehicleOverrideActive && matchedFleet
      ? matchedFleet.name
      : activeTier
      ? activeTier.vehicle
      : FLEET.find((v) => v.id === selectedVehicleId)?.name) || "";

  const [displayTierText, setDisplayTierText] = useState(targetTierText);
  const [displayVehicleText, setDisplayVehicleText] = useState(targetVehicleText);
  const [isTypingVehicle, setIsTypingVehicle] = useState(false);

  const prevTierRef = useRef(targetTierText);
  const prevVehicleRef = useRef(targetVehicleText);

  // Subtle gold pulse when Google-style rolling digit tariff changes
  useEffect(() => {
    if (!hasMountedPreviewRef.current || !tariffRef.current) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.fromTo(
      tariffRef.current,
      { scale: 1.045, y: 3 },
      { scale: 1, y: 0, duration: 0.42, ease: "power3.out", overwrite: "auto" }
    );
  }, [estimatedTotal]);

  // GSAP delete-then-rewrite typewriter effect when Tier or Vehicle changes
  useEffect(() => {
    const oldTier = prevTierRef.current;
    const oldVeh = prevVehicleRef.current;
    if (oldTier === targetTierText && oldVeh === targetVehicleText) return;

    prevTierRef.current = targetTierText;
    prevVehicleRef.current = targetVehicleText;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayTierText(targetTierText);
      setDisplayVehicleText(targetVehicleText);
      return;
    }

    setIsTypingVehicle(true);
    const tierProxy = { len: oldTier.length };
    const vehProxy = { len: oldVeh.length };

    const tl = gsap.timeline({
      onComplete: () => {
        setDisplayTierText(targetTierText);
        setDisplayVehicleText(targetVehicleText);
        setIsTypingVehicle(false);
      },
    });

    // Phase 1: Delete old text character-by-character
    tl.to(
      tierProxy,
      {
        len: 0,
        duration: 0.16,
        ease: "power2.in",
        onUpdate: () =>
          setDisplayTierText(oldTier.slice(0, Math.round(tierProxy.len))),
      },
      0
    ).to(
      vehProxy,
      {
        len: 0,
        duration: 0.18,
        ease: "power2.in",
        onUpdate: () =>
          setDisplayVehicleText(oldVeh.slice(0, Math.round(vehProxy.len))),
      },
      0
    );

    // Phase 2: Rewrite new text character-by-character
    tl.to(
      tierProxy,
      {
        len: targetTierText.length,
        duration: 0.26,
        ease: "power2.out",
        onUpdate: () =>
          setDisplayTierText(
            targetTierText.slice(0, Math.round(tierProxy.len))
          ),
      },
      0.19
    ).to(
      vehProxy,
      {
        len: targetVehicleText.length,
        duration: 0.3,
        ease: "power2.out",
        onUpdate: () =>
          setDisplayVehicleText(
            targetVehicleText.slice(0, Math.round(vehProxy.len))
          ),
      },
      0.21
    );

    return () => tl.kill();
  }, [targetTierText, targetVehicleText]);

  // GSAP stagger transition on preview dossier header & travelers when plan/travelers update
  useEffect(() => {
    if (!hasMountedPreviewRef.current) {
      hasMountedPreviewRef.current = true;
      return;
    }
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !asideRef.current) return;

    const items = asideRef.current.querySelectorAll("[data-preview-item]");
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 8, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.36,
        stagger: 0.04,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [selectedPkgSlug, adults, children, seniors]);

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const validate = () => {
    const next = {};
    if (!leadName.trim()) next.leadName = "Lead traveler name is required.";
    if (!/^[+\d\s()-]{8,18}$/.test(phone.trim()))
      next.phone = "Enter a valid phone or WhatsApp number.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Enter a valid email address.";
    if (!city.trim()) next.city = "Please enter your origin city.";
    if (!travelDate) next.travelDate = "Please select your preferred departure date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const vehicleObj = FLEET.find((v) => v.id === selectedVehicleId);
    const payload = {
      referenceCode: `REQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      isDemoRequest: true,
      packageSlug: activePkg.slug,
      packageTitle: activePkg.title,
      duration: activePkg.duration,
      route: activePkg.route,
      tierLabel: activeTier ? activeTier.label : "Custom Quote",
      vehicleName: activeTier ? activeTier.vehicle : vehicleObj?.name || "Innova Crysta",
      perPersonRate: "Best Quote on enquiry",
      estimatedTotal: "Best Quote on enquiry",
      travelDate,
      pickupPoint,
      adults,
      children,
      seniors,
      leadName,
      phone,
      email: email || "Not provided",
      city,
      addOns: ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map((a) => a.label),
      paymentMethod,
    };

    try {
      sessionStorage.setItem("satyam_sai_booking_request", JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }

    router.push("/booking/confirmation");
  };

  return (
    <div className="bg-[#fbf9f5]">
      {/* Top Demonstration Notice Banner */}
      <div className="bg-[#2a0b0e] text-[#fecaca] border-b border-[#dc2626]/30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-3 flex items-center gap-3 text-xs">
          <Info className="w-4 h-4 text-[#dc2626] shrink-0" />
          <p>
            <strong>Booking Request / Frontend Demonstration:</strong> This checkout
            prepares your itinerary dossier and demonstration summary. No live payment
            is processed and no card details are collected or transmitted.
          </p>
        </div>
      </div>

      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="mb-10">
            <p className="label-caps text-[#b91c1c] mb-2">
              Booking Request &amp; Demonstration Checkout
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl text-[#121517]">
              Configure Your Expedition Dossier
            </h1>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {/* Left 8 Columns: Steps */}
            <div className="lg:col-span-8 space-y-8">
              {/* Step 1: Circuit & Dates */}
              <div className="bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-6">
                <div className="flex items-center justify-between border-b border-[#121517]/8 pb-4">
                  <div>
                    <p className="label-caps text-[10px] text-[#b91c1c]">
                      Section 01 // Expedition Circuit
                    </p>
                    <h2 className="font-editorial text-2xl text-[#121517] mt-1">
                      Package, Vehicle &amp; Travel Dates
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="bk-pkg" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Select Package
                    </label>
                    <CustomSelect
                      id="bk-pkg"
                      value={selectedPkgSlug}
                      onChange={(val) => setSelectedPkgSlug(val)}
                      options={PACKAGES.map((p) => ({
                        value: p.slug,
                        label: `${p.title} (${p.duration})`,
                      }))}
                    />
                  </div>

                  <div>
                    <label htmlFor="bk-date" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Preferred Arrival Date *
                    </label>
                    <CustomDatePicker
                      id="bk-date"
                      value={travelDate}
                      onChange={(val) => setTravelDate(val)}
                      ariaInvalid={Boolean(errors.travelDate)}
                    />
                    {errors.travelDate && (
                      <p className="mt-1.5 text-xs text-[#ba1a1a] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.travelDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tier selector if package has tiers, else Fleet selector */}
                {activePkg.tiers ? (
                  <div>
                    <p className="label-caps text-[10px] text-[#44474a] mb-2.5">
                      Select Benchmark Vehicle Tier
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activePkg.tiers.map((tier) => {
                        const active = activeTier?.id === tier.id;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => {
                              setSelectedTierId(tier.id);
                              setVehicleOverrideActive(false);
                            }}
                            className={`flex flex-col justify-between items-start h-full text-left p-4 rounded-[6px] border transition-colors ${
                              active
                                ? "bg-[#0d0f11] text-[#f5f3ef] border-[#dc2626]"
                                : "bg-[#fbf9f5] text-[#121517] border-[#121517]/15 hover:border-[#dc2626]"
                            }`}
                          >
                            <div className="w-full">
                              <p className={`label-caps text-[9px] ${active ? "text-[#ef4444]" : "text-[#b91c1c] dark:text-[#ef4444]"}`}>
                                {tier.badge}
                              </p>
                              <p className="text-xs font-semibold mt-1">{tier.label}</p>
                              <p className={`text-[11px] mt-0.5 ${active ? "text-[#a9adb5]" : "text-[#75777a]"}`}>
                                {tier.vehicle}
                              </p>
                            </div>
                            <div className={`mt-3 ${active ? "text-[#ef4444]" : "text-[#b91c1c] dark:text-[#ef4444]"}`}>
                              <span className="block font-editorial text-lg leading-tight">
                                Best Quote
                              </span>
                              <span className={`block text-[11px] leading-tight ${active ? "text-[#a9adb5]" : "text-[#75777a] dark:text-[#a9adb5]"}`}>
                                on enquiry
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="bk-vehicle" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Preferred Mountain Vehicle
                    </label>
                    <CustomSelect
                      id="bk-vehicle"
                      value={selectedVehicleId}
                      onChange={(val) => setSelectedVehicleId(val)}
                      options={FLEET.map((v) => ({
                        value: v.id,
                        label: `${v.name} (${v.capacity})`,
                      }))}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-adults" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Adults (12+)
                    </label>
                    <CustomNumberInput
                      id="bk-adults"
                      ariaLabel="Adults"
                      min={1}
                      max={45}
                      value={adults}
                      onChange={(val) => {
                        setAdults(val);
                        syncTierForTravelers(val, children, seniors);
                      }}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-children" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Child (&lt;12)
                    </label>
                    <CustomNumberInput
                      id="bk-children"
                      ariaLabel="Children"
                      min={0}
                      max={20}
                      value={children}
                      onChange={(val) => {
                        setChildren(val);
                        syncTierForTravelers(adults, val, seniors);
                      }}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-seniors" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Seniors (60+)
                    </label>
                    <CustomNumberInput
                      id="bk-seniors"
                      ariaLabel="Seniors"
                      min={0}
                      max={20}
                      value={seniors}
                      onChange={(val) => {
                        setSeniors(val);
                        syncTierForTravelers(adults, children, val);
                      }}
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label htmlFor="bk-pickup" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Pickup Hub
                    </label>
                    <CustomSelect
                      id="bk-pickup"
                      value={pickupPoint}
                      onChange={(val) => setPickupPoint(val)}
                      options={[
                        "Katra Railway Station (SVDK)",
                        "Jammu Airport (IXJ)",
                        "Jammu Tawi Station (JAT)",
                        "Srinagar Airport (SXR)",
                        "Delhi Airport / Railway Station (DEL)",
                        "Chandigarh / Pathankot Station",
                        "Amritsar Railway Station / Airport (ATQ)",
                        "Leh Airport (IXL)",
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Lead Pilgrim Details */}
              <div className="bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-6">
                <div className="border-b border-[#121517]/8 pb-4">
                  <p className="label-caps text-[10px] text-[#b91c1c]">
                    Section 02 // Passenger Record
                  </p>
                  <h2 className="font-editorial text-2xl text-[#121517] mt-1">
                    Lead Traveler &amp; Contact Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="bk-name" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Lead Traveler Full Name *
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Rajeshwar Sharma"
                      className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] border border-[#121517]/20 focus:border-[#121517] focus:outline-none text-sm text-[#121517]"
                    />
                    {errors.leadName && (
                      <p className="mt-1.5 text-xs text-[#ba1a1a] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.leadName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] border border-[#121517]/20 focus:border-[#121517] focus:outline-none text-sm text-[#121517]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#ba1a1a] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-email" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Email Address (Optional)
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] border border-[#121517]/20 focus:border-[#121517] focus:outline-none text-sm text-[#121517]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#ba1a1a] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-city" className="block label-caps text-[10px] text-[#44474a] mb-2">
                      Origin City &amp; State *
                    </label>
                    <input
                      id="bk-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Pune, Maharashtra"
                      className="w-full h-12 px-4 rounded-[4px] bg-[#fbf9f5] border border-[#121517]/20 focus:border-[#121517] focus:outline-none text-sm text-[#121517]"
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-xs text-[#ba1a1a] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.city}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 3: Sanctuary Enhancements */}
              <div className="bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-5">
                <div className="border-b border-[#121517]/8 pb-4">
                  <p className="label-caps text-[10px] text-[#b91c1c]">
                    Section 03 // Concierge Preferences
                  </p>
                  <h2 className="font-editorial text-2xl text-[#121517] mt-1">
                    VIP Pilgrimage &amp; Dietary Guidance
                  </h2>
                </div>

                <div className="space-y-3">
                  {ADD_ONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4 p-3.5 sm:p-4 rounded-[6px] border cursor-pointer transition-colors ${
                          checked
                            ? "bg-[#f5f3ef] border-[#dc2626]"
                            : "bg-[#fbf9f5] border-[#121517]/10 hover:border-[#dc2626]/60"
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddOn(addon.id)}
                            className="mt-1 w-4 h-4 accent-[#121517] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#121517]">
                              {addon.label}
                            </p>
                            <p className="text-xs text-[#44474a] mt-0.5">{addon.note}</p>
                          </div>
                        </div>
                        <span className="self-start px-2.5 py-0.5 rounded-[4px] bg-[#fee2e2] dark:bg-[#2a0b0e] text-[#991b1b] dark:text-[#fecaca] label-caps text-[9px] shrink-0">
                          {addon.tag}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Demonstration Payment Preference UI */}
              <div className="bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-8 shadow-atelier space-y-5">
                <div className="border-b border-[#121517]/8 pb-4">
                  <p className="label-caps text-[10px] text-[#b91c1c]">
                    Section 04 // Preferred Settlement Mode (Frontend Demo)
                  </p>
                  <h2 className="font-editorial text-2xl text-[#121517] mt-1">
                    Select Preferred Payment Method
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "upi-demo", label: "UPI / QR Code", icon: QrCode },
                    { id: "bank-demo", label: "NEFT / Bank Transfer", icon: Building2 },
                    { id: "katra-desk", label: "Pay at Katra Desk", icon: CreditCard },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-4 rounded-[6px] border text-left flex items-center gap-3 transition-colors ${
                          active
                            ? "bg-[#dc2626] text-white border-[#dc2626]"
                            : "bg-[#fbf9f5] text-[#121517] border-[#121517]/15 hover:border-[#dc2626]"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="label-caps text-[10px]">{m.label}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#44474a] bg-[#f5f3ef] p-4 rounded-[4px] border border-[#121517]/10">
                  <strong>Frontend Demonstration Notice:</strong> Submitting this form
                  generates a printable <em>Booking Request Summary</em> and lets you
                  dispatch it directly to Amit Thakur on WhatsApp ({SITE.phone}). No
                  online payment is charged here.
                </p>
              </div>
            </div>

            {/* Right 4 Columns: Nocturne Summary Ledger */}
            <aside
              ref={asideRef}
              className="lg:col-span-4 lg:sticky lg:top-28 mb-20 lg:mb-20 bg-[#0d0f11] text-[#f5f3ef] border border-[#262c34] rounded-[8px] p-6 sm:p-7 shadow-nocturne space-y-6"
            >
              <div data-preview-item className="flex items-center gap-3 pb-4 border-b border-[#262c34]">
                <div className="relative w-14 h-14 rounded-[6px] overflow-hidden shrink-0">
                  <Image
                    src={activePkg.heroImage}
                    alt={activePkg.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="label-caps text-[9px] text-[#ef4444]">
                    {activePkg.duration}
                  </p>
                  <h3 className="font-editorial text-xl text-[#f5f3ef]">
                    {activePkg.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm border-b border-[#262c34] pb-5">
                <div className="flex justify-between gap-2">
                  <span className="text-[#a9adb5]">Tier / Category</span>
                  <span className="text-right font-medium min-h-[1.25rem]">
                    {displayTierText}
                    {isTypingVehicle && (
                      <span className="inline-block w-[1.5px] h-[0.9em] bg-[#dc2626] ml-0.5 align-middle animate-pulse" />
                    )}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#a9adb5]">Vehicle</span>
                  <span className="text-right font-medium min-h-[1.25rem]">
                    {displayVehicleText}
                    {isTypingVehicle && (
                      <span className="inline-block w-[1.5px] h-[0.9em] bg-[#dc2626] ml-0.5 align-middle animate-pulse" />
                    )}
                  </span>
                </div>
                <div data-preview-item className="flex justify-between gap-2">
                  <span className="text-[#a9adb5]">Travelers</span>
                  <span className="text-right font-medium tabular-nums">
                    {adults} Adults{children > 0 ? `, ${children} Child` : ""}
                    {seniors > 0 ? `, ${seniors} Senior` : ""}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#a9adb5]">Highway Tolls &amp; Taxes</span>
                  <span className="text-[#ef4444] label-caps text-[10px]">INCLUDED</span>
                </div>
              </div>

              <div>
                <p className="label-caps text-[10px] text-[#a9adb5]">
                  Tariff Quote
                </p>
                <div
                  ref={tariffRef}
                  className="mt-1 origin-left"
                >
                  <p className="font-editorial text-2xl sm:text-3xl text-[#ef4444] leading-tight">
                    Best Quote
                  </p>
                  <p className="text-xs text-[#a9adb5] mt-0.5">
                    on enquiry
                  </p>
                </div>
                <p data-preview-item className="text-xs text-[#a9adb5] mt-1 tabular-nums">
                  Tailored for {adults} Adults{children > 0 ? `, ${children} Child` : ""}{seniors > 0 ? `, ${seniors} Senior` : ""}
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[4px] bg-[#dc2626] hover:bg-[#b91c1c] text-white label-caps font-semibold transition-colors"
                >
                  Generate Booking Request
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={getWhatsAppUrl(
                    `Jai Mata Di! I am interested in ${activePkg.title} for ${adults} adults on ${travelDate || "upcoming dates"}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[4px] border border-[#25d366]/60 text-[#25d366] hover:bg-[#25d366] hover:text-[#121517] label-caps text-[10px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Consult on WhatsApp
                </a>
              </div>

              <div className="pt-4 border-t border-[#262c34] space-y-2 text-[11px] text-[#a9adb5]">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#dc2626]" />
                  Direct Katra Desk: {SITE.proprietor} ({SITE.phone})
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#dc2626]" />
                  Frontend Demonstration • No Card Charged
                </p>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function BookingCheckoutClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-[#fbf9f5]">
          <p className="label-caps text-[#b91c1c]">Loading Booking Request Desk...</p>
        </div>
      }
    >
      <BookingCheckoutInner />
    </Suspense>
  );
}
