const STANDARD_KASHMIR_TIERS = [
  {
    id: "couple-sedan",
    badge: "COUPLE TIER",
    label: "02 PAX (Couple)",
    vehicle: "AC Sedan (Swift Dzire / Toyota Etios)",
    priceFormatted: "Best Quote on enquiry",
  },
  {
    id: "family-innova",
    badge: "FAMILY FAVORITE",
    label: "04 PAX (Family)",
    vehicle: "Dedicated Luxury AC Innova Crysta",
    priceFormatted: "Best Quote on enquiry",
  },
  {
    id: "group-tempo",
    badge: "BEST VALUE",
    label: "10+ PAX (Group / Tempo)",
    vehicle: "Executive Tempo Traveller / Urbania",
    priceFormatted: "Best Quote on enquiry",
  },
];

const KASHMIR_COMMON_INCLUSIONS = [
  "Budget 2★ / 3★ / 4★ / 5★ Luxury Properties as per your selected tier",
  "Daily breakfast & dinner with verified hygienic hospitality",
  "Private cab (Sedan, Innova, Tempo Traveller, or Urbania) for full circuit",
  "Dal Lake Shikara Ride & Gondola ticket coordination",
  "All highway tolls, state taxes, parking & chauffeur allowances",
  "Safe solo & family tours with Meet & Greet Guide + 24x7 On-Tour Support",
];

const KASHMIR_COMMON_EXCLUSIONS = [
  "Airfare or railway tickets to Jammu / Katra / Srinagar",
  "Union-cab transfers at Sonamarg Zero Point / Pahalgam Aru–Betaab–Chandanwari",
  "Pony rides, ATV/skiing gear rentals & optional adventure passes",
  "Monument entry fees & personal expenses",
];

export const KASHMIR_EXCURSION_PACKAGES = [
  {
    slug: "kashmir-excursion-2n3d",
    title: "Kashmir Express Excursion",
    subtitle: "Srinagar Local Sightseeing & Gulmarg or Sonamarg Day Tour",
    category: "Kashmir Valley",
    categories: ["Kashmir Valley", "Honeymoon & Family"],
    badge: "EXPRESS KASHMIR • 2N/3D",
    duration: "2 Nights / 3 Days",
    route: "Katra / Jammu ⇄ Srinagar → Gulmarg or Sonamarg",
    elevation: "Up to 13,780 ft (Gulmarg / Zero Point)",
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Customizable 2★–5★ hotels with Sedan, Innova, Tempo, or Urbania",
    heroImage: "/images/dal-lake-sunset.jpg",
    routeMap: "/images/maps/kashmir-2n3d.jpg",
    gallery: [
      "/images/dal-lake-sunset.jpg",
      "/images/gulmarg-gondola.jpg",
      "/images/dal-lake-shikara.jpg",
      "/images/dal-lake-houseboat.jpg",
    ],
    highlights: [
      "Srinagar arrival from Katra, Jammu Airport, or Jammu Station (~250–270 km)",
      "Dal Lake Shikara Ride, Mughal Gardens (Nishat, Shalimar, Chashme Shahi, Pari Mahal)",
      "Shankaracharya Temple, Nigeen Lake, Botanical Garden, Lal Chowk & Boulevard Road",
      "Day 2 Choice: Gulmarg (Drung Waterfall, Gondola Phase 1 & 2, Snow Activities) or Sonamarg (Thajiwas Glacier & Zero Point)",
    ],
    inclusions: KASHMIR_COMMON_INCLUSIONS,
    exclusions: KASHMIR_COMMON_EXCLUSIONS,
    tiers: STANDARD_KASHMIR_TIERS,
    groupBenchmark: {
      summary: "All-inclusive private taxi & hotel packages tailored for 2 to 16+ guests",
      rooms: "Budget 2★ to 5★ luxury rooms & houseboats",
    },
    itinerary: [
      {
        day: "01",
        title: "Arrival & Srinagar Local Sightseeing",
        tag: "Srinagar",
        description:
          "Pickup from Katra, Jammu Airport, or Jammu Station (~250–270 km | 6–7 hrs) to Srinagar. Cover Dal Lake Shikara Ride, Mughal Gardens (Nishat, Shalimar, Chashme Shahi, Pari Mahal), Shankaracharya Temple, Nigeen Lake, Botanical Garden, and Lal Chowk & Boulevard Road.",
      },
      {
        day: "02",
        title: "Gulmarg Gondola OR Sonamarg Glacier Excursion",
        tag: "Option A / B",
        description:
          "Option A — Gulmarg (~55 km | 1.5–2 hrs): Tangmarg & Drung Waterfall (~3.5 km), Gondola Phase 1 (Kongdori) & Phase 2 (Apharwat Peak), plus skiing, sledging & ATV snow activities. Option B — Sonamarg (~90 km | 2.5–3 hrs): Thajiwas Glacier pony ride/trek, Sindh River Valley, Zojila Pass & Zero Point (~24 km).",
      },
      {
        day: "03",
        title: "Return to Katra / Jammu Station / Airport",
        tag: "Departure",
        description:
          "Morning breakfast and scenic return drive (~250–270 km | 6–7 hrs) to Katra, Jammu Railway Station, or Jammu Airport for onward departure.",
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like the Best Quote for the 2 Nights / 3 Days Kashmir Express Excursion package.",
  },
  {
    slug: "kashmir-excursion-3n4d",
    title: "Kashmir Discovery Excursion",
    subtitle: "Srinagar Heritage, Gulmarg / Sonamarg & Optional Pahalgam Return",
    category: "Kashmir Valley",
    categories: ["Kashmir Valley", "Honeymoon & Family"],
    badge: "POPULAR SHORT BREAK • 3N/4D",
    duration: "3 Nights / 4 Days",
    route: "Katra / Jammu → Srinagar → Gulmarg / Sonamarg → Pahalgam",
    elevation: "Up to 13,780 ft (Apharwat Peak)",
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Customizable 2★–5★ stays with Meet & Greet Guide + 24x7 support",
    heroImage: "/images/dal-lake-morning.jpg",
    routeMap: "/images/maps/kashmir-3n4d.jpg",
    gallery: [
      "/images/dal-lake-morning.jpg",
      "/images/gulmarg-apharwat.jpg",
      "/images/pahalgam-lidder.jpg",
      "/images/dal-lake-shikara.jpg",
    ],
    highlights: [
      "Full-day Srinagar sightseeing: Dal Lake Shikara, 4 Mughal Gardens, Shankaracharya Temple & Nigeen Lake",
      "Day 3 excursion to Gulmarg (Drung Waterfall & Gondola Phase 1 & 2) or Sonamarg (Thajiwas Glacier & Zero Point)",
      "Optional Day 4 return via Pahalgam (Aru Valley, Betaab Valley, Chandanwari & Lidder River) for late departures",
      "Private yellow-plate cab with all tolls, parking & 24x7 Katra–Srinagar support",
    ],
    inclusions: KASHMIR_COMMON_INCLUSIONS,
    exclusions: KASHMIR_COMMON_EXCLUSIONS,
    tiers: STANDARD_KASHMIR_TIERS,
    groupBenchmark: {
      summary: "All-inclusive private cab & hotel stays for couples, families & groups",
      rooms: "Budget 2★ to 5★ luxury hotels & Dal Lake houseboats",
    },
    itinerary: [
      {
        day: "01",
        title: "Arrival in Srinagar",
        tag: "Arrival",
        description:
          "Start from Katra, Jammu Airport, or Jammu Station (~250–270 km | 6–7 hrs). Scenic highway drive to Srinagar, hotel check-in, and evening relaxation.",
      },
      {
        day: "02",
        title: "Srinagar Local Sightseeing",
        tag: "Srinagar",
        description:
          "Dal Lake Shikara Ride, Mughal Gardens (Nishat, Shalimar, Chashme Shahi, Pari Mahal), Shankaracharya Temple, Nigeen Lake, Botanical Garden, and Lal Chowk & Boulevard Road.",
      },
      {
        day: "03",
        title: "Gulmarg OR Sonamarg Alpine Excursion",
        tag: "Option A / B",
        description:
          "Option A — Gulmarg (~55 km | 1.5–2 hrs): Tangmarg, Drung Waterfall (~3.5 km), Gondola Phase 1 & Phase 2, skiing & sledging. Option B — Sonamarg (~90 km | 2.5–3 hrs): Thajiwas Glacier, Sindh River Valley, Zojila Pass & Zero Point (~24 km).",
      },
      {
        day: "04",
        title: "Return to Katra / Jammu (Optional Pahalgam Route)",
        tag: "Departure",
        description:
          "Return drive (~250–270 km | 6–7 hrs) to Katra, Jammu Station, or Jammu Airport. Late train/flight guests can opt for en-route Pahalgam sightseeing covering Aru Valley (~12 km), Betaab Valley (~10 km), Chandanwari (~16 km) & Lidder River.",
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like the Best Quote for the 3 Nights / 4 Days Kashmir Discovery Excursion package.",
  },
  {
    slug: "kashmir-excursion-4n5d",
    title: "Kashmir Classic Valley Tour",
    subtitle: "Srinagar, Gulmarg Gondola & Choice of Sonamarg or Pahalgam",
    category: "Kashmir Valley",
    categories: ["Kashmir Valley", "Honeymoon & Family"],
    badge: "FAMILY FAVORITE • 4N/5D",
    duration: "4 Nights / 5 Days",
    route: "Katra / Jammu → Srinagar → Gulmarg → Sonamarg or Pahalgam",
    elevation: "Up to 13,780 ft (Gulmarg / Zojila)",
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Includes Srinagar, Gulmarg + Sonamarg or Pahalgam with private cab",
    heroImage: "/images/gulmarg-apharwat.jpg",
    routeMap: "/images/maps/kashmir-4n5d.jpg",
    gallery: [
      "/images/gulmarg-apharwat.jpg",
      "/images/pahalgam-betaab.jpg",
      "/images/dal-lake-sunset.jpg",
      "/images/gulmarg-gondola.jpg",
    ],
    highlights: [
      "Unhurried Srinagar sightseeing including Dal Lake Shikara, Mughal Gardens, Shankaracharya Temple & Nigeen Lake",
      "Dedicated Day 3 in Gulmarg: Tangmarg, Drung Waterfall, Gondola Phase 1 & 2, Skiing, Sledging & ATV",
      "Day 4 choice between Sonamarg (Thajiwas Glacier & Zero Point) or Pahalgam (Pampore Saffron Fields, Avantipora Ruins, Aru, Betaab & Chandanwari)",
      "Private vehicle + Budget 2★ to 5★ hotel options + 24x7 tour coordination",
    ],
    inclusions: KASHMIR_COMMON_INCLUSIONS,
    exclusions: KASHMIR_COMMON_EXCLUSIONS,
    tiers: STANDARD_KASHMIR_TIERS,
    groupBenchmark: {
      summary: "Ideal 5-day Kashmir itinerary with zero rushing between valleys",
      rooms: "Verified 2★ to 5★ hotels with daily breakfast & dinner",
    },
    itinerary: [
      {
        day: "01",
        title: "Arrival in Srinagar",
        tag: "Arrival",
        description:
          "Pickup from Katra, Jammu Airport, or Jammu Station (~250–270 km | 6–7 hrs) and scenic transit to Srinagar for hotel check-in and overnight rest.",
      },
      {
        day: "02",
        title: "Srinagar Local Sightseeing",
        tag: "Srinagar",
        description:
          "Full-day Srinagar tour covering Dal Lake Shikara Ride, Nishat, Shalimar, Chashme Shahi & Pari Mahal Mughal Gardens, Shankaracharya Temple, Nigeen Lake, Botanical Garden & Boulevard Road.",
      },
      {
        day: "03",
        title: "Gulmarg Snow & Gondola Day",
        tag: "Gulmarg",
        description:
          "Drive ~55 km (1.5–2 hrs) via Tangmarg & Drung Waterfall (~3.5 km). Experience Gondola Phase 1 (Kongdori) and Phase 2 (Apharwat Peak), skiing, sledging & ATV snow activities.",
      },
      {
        day: "04",
        title: "Sonamarg Glacier OR Pahalgam Valley",
        tag: "Option A / B",
        description:
          "Option A — Sonamarg (~90 km): Thajiwas Glacier pony/trek, Sindh River Valley, Zojila Pass & Zero Point (~24 km). Option B — Pahalgam (~90 km): Pampore Saffron Fields, Avantipora Ruins, Aru Valley (~12 km), Betaab Valley (~10 km), Chandanwari (~16 km) & Lidder River.",
      },
      {
        day: "05",
        title: "Return to Katra / Jammu Drop",
        tag: "Departure",
        description:
          "Morning breakfast in Srinagar followed by comfortable return transfer (~250–270 km | 6–7 hrs) to Katra, Jammu Station, or Jammu Airport.",
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like the Best Quote for the 4 Nights / 5 Days Kashmir Classic Valley Tour.",
  },
  {
    slug: "kashmir-excursion-5n6d",
    title: "Complete Kashmir Excursion",
    subtitle: "Srinagar, Gulmarg, Sonamarg & Pahalgam — All 4 Valleys Covered",
    category: "Kashmir Valley",
    categories: ["Kashmir Valley", "Honeymoon & Family"],
    badge: "ALL 4 VALLEYS • 5N/6D",
    duration: "5 Nights / 6 Days",
    route: "Katra / Jammu → Srinagar → Gulmarg → Sonamarg → Pahalgam",
    elevation: "Up to 13,780 ft (Apharwat & Zojila)",
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Covers every major Kashmir valley without skipping a single spot",
    heroImage: "/images/pahalgam-betaab.jpg",
    routeMap: "/images/maps/kashmir-5n6d.jpg",
    gallery: [
      "/images/pahalgam-betaab.jpg",
      "/images/gulmarg-gondola.jpg",
      "/images/dal-lake-sunset.jpg",
      "/images/pahalgam-lidder.jpg",
    ],
    highlights: [
      "All 4 iconic Kashmir destinations: Srinagar, Gulmarg, Sonamarg & Pahalgam",
      "Srinagar Dal Lake Shikara, 4 Mughal Gardens, Shankaracharya Temple, Nigeen Lake & Lal Chowk",
      "Gulmarg Gondola Phase 1 & 2, Drung Waterfall + Sonamarg Thajiwas Glacier & Zero Point",
      "Pahalgam via Pampore Saffron Fields & Avantipora Ruins to Aru, Betaab & Chandanwari",
    ],
    inclusions: KASHMIR_COMMON_INCLUSIONS,
    exclusions: KASHMIR_COMMON_EXCLUSIONS,
    tiers: STANDARD_KASHMIR_TIERS,
    groupBenchmark: {
      summary: "Most balanced 6-day Kashmir circuit covering Srinagar, Gulmarg, Sonamarg & Pahalgam",
      rooms: "Customizable 2★ to 5★ hotels + Shikara & Gondola coordination",
    },
    itinerary: [
      {
        day: "01",
        title: "Arrival in Srinagar",
        tag: "Arrival",
        description:
          "Start from Katra, Jammu Airport, or Jammu Station (~250–270 km | 6–7 hrs) to Srinagar. Check in and unwind near Dal Lake.",
      },
      {
        day: "02",
        title: "Srinagar Local Sightseeing",
        tag: "Srinagar",
        description:
          "Dal Lake Shikara Ride, Mughal Gardens (Nishat, Shalimar, Chashme Shahi, Pari Mahal), Shankaracharya Temple, Nigeen Lake, Botanical Garden, Lal Chowk & Boulevard Road.",
      },
      {
        day: "03",
        title: "Gulmarg Excursion",
        tag: "Gulmarg",
        description:
          "Drive via Tangmarg & Drung Waterfall (~3.5 km) to Gulmarg. Enjoy Gondola Phase 1 (Kongdori) & Phase 2 (Apharwat Peak), skiing, sledging & ATV snow activities.",
      },
      {
        day: "04",
        title: "Sonamarg Meadow & Glacier",
        tag: "Sonamarg",
        description:
          "Full-day drive (~90 km | 2.5–3 hrs) to Sonamarg covering Thajiwas Glacier (pony ride/trek), Sindh River Valley, Zojila Pass & Zero Point (~24 km).",
      },
      {
        day: "05",
        title: "Pahalgam Valley & Ruins",
        tag: "Pahalgam",
        description:
          "Scenic drive (~90 km | 2.5–3 hrs) passing Pampore Saffron Fields & Avantipora Ruins. Explore Aru Valley (~12 km), Betaab Valley (~10 km), Chandanwari (~16 km), Lidder River & Pahalgam Market.",
      },
      {
        day: "06",
        title: "Return to Katra / Jammu Drop",
        tag: "Departure",
        description:
          "Return transfer (~250–270 km | 6–7 hrs) to Katra, Jammu Railway Station, or Jammu Airport.",
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like the Best Quote for the 5 Nights / 6 Days Complete Kashmir Excursion package.",
  },
  {
    slug: "kashmir-excursion-6n7d",
    title: "Grand Kashmir Houseboat & Valley Stay",
    subtitle: "Srinagar Houseboat, Overnight Gulmarg, Sonamarg & Overnight Pahalgam",
    category: "Kashmir Valley",
    categories: ["Kashmir Valley", "Honeymoon & Family"],
    badge: "HONEYMOON & LUXURY • 6N/7D",
    duration: "6 Nights / 7 Days",
    route: "Srinagar Houseboat → Gulmarg (1N) → Sonamarg → Pahalgam (1N)",
    elevation: "Up to 13,780 ft (Apharwat Peak)",
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Includes Dal Lake Houseboat + overnight stays in both Gulmarg & Pahalgam",
    heroImage: "/images/dal-lake-houseboat.jpg",
    routeMap: "/images/maps/kashmir-6n7d.jpg",
    gallery: [
      "/images/dal-lake-houseboat.jpg",
      "/images/gulmarg-apharwat.jpg",
      "/images/pahalgam-lidder.jpg",
      "/images/dal-lake-sunset.jpg",
    ],
    highlights: [
      "Day 1 Srinagar Arrival & authentic Dal Lake Houseboat stay",
      "Full Srinagar local sightseeing: Shikara Ride, Mughal Gardens, Shankaracharya Temple & Nigeen Lake",
      "Overnight stay in Gulmarg (Days 3 & 4) with Tangmarg, Drung Waterfall & Gondola Phase 1 & 2",
      "Sonamarg Day Trip (Thajiwas Glacier & Zero Point) + Overnight stay in Pahalgam (Aru, Betaab & Chandanwari)",
    ],
    inclusions: KASHMIR_COMMON_INCLUSIONS,
    exclusions: KASHMIR_COMMON_EXCLUSIONS,
    tiers: STANDARD_KASHMIR_TIERS,
    groupBenchmark: {
      summary: "Signature 7-day Kashmir stay with Houseboat + Gulmarg Stay + Pahalgam Stay",
      rooms: "Dal Lake Houseboat + 2★–5★ luxury valley properties",
    },
    itinerary: [
      {
        day: "01",
        title: "Arrival & Srinagar Houseboat Stay",
        tag: "Houseboat",
        description:
          "Pickup from Katra, Jammu Airport, or Jammu Station (~250–270 km | 6–7 hrs). Arrive in Srinagar and check into your traditional Dal Lake Houseboat.",
      },
      {
        day: "02",
        title: "Srinagar Local Sightseeing",
        tag: "Srinagar",
        description:
          "Dal Lake Shikara Ride, Mughal Gardens (Nishat, Shalimar, Chashme Shahi, Pari Mahal), Shankaracharya Temple, Nigeen Lake, Botanical Garden, Lal Chowk & Boulevard Road.",
      },
      {
        day: "03",
        title: "Gulmarg Arrival & Valley Stay (Night 1)",
        tag: "Gulmarg Stay",
        description:
          "Drive via Tangmarg & Drung Waterfall (~3.5 km) to Gulmarg for an overnight mountain resort stay amidst pine-covered snow meadows.",
      },
      {
        day: "04",
        title: "Gulmarg Gondola Phase 1 & 2 & Snow Sports",
        tag: "Apharwat Peak",
        description:
          "Ride Gondola Phase 1 (Kongdori) and Phase 2 (Apharwat Peak), followed by skiing, sledging & ATV snow activities before returning to Srinagar.",
      },
      {
        day: "05",
        title: "Sonamarg Day Trip",
        tag: "Sonamarg",
        description:
          "Full-day excursion (~90 km | 2.5–3 hrs) to Sonamarg covering Thajiwas Glacier (pony ride/trek), Sindh River Valley, Zojila Pass & Zero Point (~24 km).",
      },
      {
        day: "06",
        title: "Pahalgam Overnight Stay",
        tag: "Pahalgam Stay",
        description:
          "Drive (~90 km | 2.5–3 hrs) via Pampore Saffron Fields & Avantipora Ruins. Visit Aru Valley (~12 km), Betaab Valley (~10 km), Chandanwari (~16 km), Lidder River & Pahalgam Market with overnight Pahalgam stay.",
      },
      {
        day: "07",
        title: "Return to Katra / Jammu Drop",
        tag: "Departure",
        description:
          "Breakfast in Pahalgam and comfortable return transfer (~250–270 km | 6–7 hrs) to Katra, Jammu Railway Station, or Jammu Airport.",
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like the Best Quote for the 6 Nights / 7 Days Grand Kashmir Houseboat & Valley Stay package.",
  },
];
