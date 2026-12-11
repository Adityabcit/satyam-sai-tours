import { CATALOG_PACKAGES } from "./catalogPackages";
import { KASHMIR_EXCURSION_PACKAGES } from "./kashmirPackages";

export const PACKAGES = [
  {
    slug: "kashmir-divine-yatra",
    title: "Kashmir & Divine Yatra",
    subtitle: "Mata Vaishno Devi, Holy Shiv Khori & Complete Kashmir Valley",
    category: "Pilgrimage",
    categories: ["Vaishno Devi & Katra", "Kashmir Valley", "Honeymoon & Family"],
    badge: "SIGNATURE BENCHMARK",
    duration: "6 Nights / 7 Days",
    route: "Katra → Shiv Khori → Peeda → Srinagar → Gulmarg → Pahalgam",
    elevation: "Up to 13,780 FT (Apharwat Peak)",
    startingPrice: null,
    priceLabel: "Best Quote on enquiry",
    priceUnit: "",
    priceNote: "Custom group & family tariffs tailored on enquiry (All Tolls & Taxes Included)",
    groupBenchmark: {
      summary: "Dedicated 10+ PAX Group Coach & Family Room Blocks — Best Quote on enquiry",
      rooms: "Includes clean 3-Star Category Rooms across Katra & Srinagar",
    },
    tiers: [
      {
        id: "group-coach",
        label: "10+ PAX (Group / Big Family)",
        vehicle: "Tempo Traveller / Force Urbania / Coach",
        price: null,
        priceFormatted: "Best Quote on enquiry",
        badge: "BEST VALUE",
      },
      {
        id: "family-innova",
        label: "04 PAX (Family)",
        vehicle: "AC Innova Crysta / Dzire / Etios",
        price: null,
        priceFormatted: "Best Quote on enquiry",
        badge: "FAMILY FAVORITE",
      },
      {
        id: "couple-sedan",
        label: "02 PAX (Couple)",
        vehicle: "Dedicated Sedan (AC) / Royal Enfield Bike",
        price: null,
        priceFormatted: "Best Quote on enquiry",
        badge: "COUPLE TIER",
      },
    ],
    heroImage: "/images/gulmarg-gondola.jpg",
    gallery: [
      "/images/gulmarg-gondola.jpg",
      "/images/vaishno-devi-bhawan.jpg",
      "/images/shiv-khori-cave.jpg",
      "/images/dal-lake-sunset.jpg",
      "/images/pahalgam-betaab.jpg",
    ],
    highlights: [
      "Dedicated transport from Katra Railway pickup to Srinagar Airport drop",
      "4 3-Star Category Rooms across Katra & Srinagar (family-friendly)",
      "VIP Bhawan Darshan, RFID registration & battery car coordination",
      "Daily wholesome breakfast & evening dinner included",
      "1-Hour peaceful sunset Dal Lake Shikara cruise",
      "All highway tolls, state road taxes, fuel & driver allowances included",
    ],
    inclusions: [
      "Private commercial yellow-plate mountain vehicle (Sedan / Innova / 17-Seater Coach per tier)",
      "6 Nights accommodation in clean 3-Star category rooms across Katra & Srinagar",
      "Daily morning breakfast and evening pure vegetarian dinner",
      "Katra Railway Station / Jammu pickup and Srinagar Airport drop",
      "RFID Yatra Pass registration guidance & VIP Bhawan Darshan assistance",
      "1-Hour Sunset Shikara Ride on Dal Lake, Srinagar",
      "All toll taxes, interstate permits, parking charges & driver allowances",
    ],
    exclusions: [
      "Airfare / Train tickets to Jammu or from Srinagar",
      "Helicopter tickets (Katra ⇄ Sanjichhat), Pony, Palki & Battery Car fees (guidance provided)",
      "Gulmarg Gondola Phase 1 & Phase 2 cable car tickets",
      "Lunch and personal snacks (such as Peeda Rajma Chawal en route)",
      "Personal expenses, shopping, and anything not mentioned in inclusions",
    ],
    itinerary: [
      {
        day: "01",
        title: "Katra Arrival & Welcome",
        tag: "Arrival & Yatra Prep",
        description:
          "Warm reception at Katra Railway Station by Amit Thakur's ground team. Board your dedicated vehicle and transfer to your hotel. Check-in, unwind, and receive official assistance with mandatory RFID Yatra registration and darshan scheduling.",
        highlights: ["Station Pickup", "Hotel Check-In", "RFID Card Support", "Welcome Dinner"],
      },
      {
        day: "02",
        title: "Holy Mata Vaishno Devi Darshan",
        tag: "Divine Bhawan Ascent",
        description:
          "Early morning departure towards Banganga. Ascent to the Holy Bhawan via trek, battery car, or reserved pony/palki. VIP Darshan coordination assistance for the Holy Pindies inside the sanctum sanctorum. Continue onwards via cable car ropeway to Bhairon Nath Temple, then descend back to Katra for dinner.",
        highlights: ["Holy Pindies Darshan", "Battery Car / Ropeway Guidance", "Bhairon Ghati Visit"],
      },
      {
        day: "03",
        title: "Mystic Shiv Khori & Baba Dhansar",
        tag: "Sacred Cave Excursion",
        description:
          "Scenic morning mountain drive through Reasi to the legendary natural limestone cave shrine of Shiv Khori (the Swayambhu natural Shivling). On the return journey, explore the holy emerald springs of Baba Dhansar with sacred Karua Jheel waterfalls. Return to Katra for evening rest.",
        highlights: ["Swayambhu Shivling Cave", "Baba Dhansar Springs", "Scenic Mountain Drive"],
      },
      {
        day: "04",
        title: "Chenab Expressway & Peeda Gourmet Halt",
        tag: "Transit to Kashmir Valley",
        description:
          "Board your private vehicle for an unforgettable scenic transit from Katra across the Chenab Valley and Banihal Qazigund Tunnel. Enjoy a signature gourmet halt at Peeda for famous authentic Desi Ghee Rajma Chawal with anardana chutney. Arrive in Srinagar and check into your Boulevard Road hotel.",
        highlights: ["Chenab Valley Highway", "Authentic Peeda Rajma Chawal", "Dal Lake Check-in"],
      },
      {
        day: "05",
        title: "Gulmarg Snow Paradise & Gondola",
        tag: "Alpine Adventure",
        description:
          "Ascend towards the world-famous 'Meadow of Flowers' via Tangmarg pine forests. Experience Asia's highest operating cable car (Gulmarg Gondola Phase 1 Kongdoori & Phase 2 Apharwat Peak at 13,780 ft). Enjoy family snow activities and pine forest views before returning to Srinagar.",
        highlights: ["Gulmarg Gondola Cable Car", "Apharwat Snowfields", "Tangmarg Pine Forests"],
      },
      {
        day: "06",
        title: "Mughal Heritage & Dal Lake Shikara",
        tag: "Srinagar Royalty",
        description:
          "Visit the historic Shankaracharya Temple atop Gopadari Hill for panoramic vistas of Srinagar. Explore royal terraced Mughal Gardens: Nishat Bagh (Garden of Bliss) and Shalimar Bagh (Abode of Love). Conclude with a peaceful 1-hour sunset cruise on a traditional carved wooden Shikara.",
        highlights: ["Sunset Shikara Cruise", "Nishat & Shalimar Gardens", "Shankaracharya Temple"],
      },
      {
        day: "07",
        title: "Farewell & Airport Departure",
        tag: "Depart with Blessings",
        description:
          "Savor morning Kashmiri breakfast and traditional Kehwa. Pack memories along with authentic Kashmiri saffron and walnuts. Our dedicated vehicle ensures timely, stress-free transfer to Srinagar International Airport (or return journey to Jammu Tawi).",
        highlights: ["Airport Transfer", "Punctual Drop", "Safe Return Journey"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I am interested in the Kashmir & Divine Yatra (6N/7D) package. Please share the best quote.",
  },
  {
    slug: "mata-vaishno-devi-special",
    title: "Mata Vaishno Devi Special",
    subtitle: "Express Spiritual Tour from Jammu / Katra with Holy Shiv Khori",
    category: "Pilgrimage",
    categories: ["Vaishno Devi & Katra", "VIP & Helicopter"],
    badge: "SPIRITUAL EXPRESS",
    duration: "2 Nights / 3 Days",
    route: "Jammu / Katra → Mata Vaishno Devi Bhawan → Shiv Khori",
    elevation: "5,200 FT (Bhawan Sanctum)",
    startingPrice: null,
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Customised per group size, hotel category & vehicle selection",
    heroImage: "/images/vaishno-devi-bhawan.jpg",
    gallery: [
      "/images/vaishno-devi-bhawan.jpg",
      "/images/trikuta-sunrise.jpg",
      "/images/shiv-khori-cave.jpg",
      "/images/helicopter-sanjichhat.jpg",
    ],
    highlights: [
      "Katra Railway Station or Jammu Airport pickup & drop",
      "Priority VIP Darshan & mandatory RFID registration assistance",
      "Complimentary holy Shiv Khori & Baba Dhansar day trip",
      "Dedicated commercial yellow-plate Sedan or Innova Crysta",
    ],
    inclusions: [
      "Private commercial Sedan or Innova Crysta for all transfers",
      "2 Nights stay in clean family hotel at Katra",
      "RFID Yatra Pass registration & Banganga drop/pickup",
      "Full-day Shiv Khori & Baba Dhansar excursion",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Train / Flight tickets to Jammu or Katra",
      "Helicopter / Battery Car / Pony / Palki tickets (guidance provided)",
      "Meals not specified in custom quote",
    ],
    itinerary: [
      {
        day: "01",
        title: "Jammu / Katra Arrival & RFID Registration",
        tag: "Arrival & Sanctum Prep",
        description:
          "Meet & greet at Katra Railway Station or Jammu Airport. Transfer to your Katra hotel, complete RFID Yatra card registration with our desk team, and rest before your sacred ascent.",
        highlights: ["Jammu / Katra Pickup", "RFID Registration Aid", "Hotel Rest"],
      },
      {
        day: "02",
        title: "Mata Vaishno Devi Bhawan & Bhairon Ghati",
        tag: "Sacred Darshan",
        description:
          "Early morning drop to Banganga or Katra Helipad. Complete Holy Pindies Darshan at Bhawan and visit Bhairon Nath Temple via ropeway before descending to Katra.",
        highlights: ["VIP Darshan Guidance", "Bhairon Ghati Ropeway", "Katra Return"],
      },
      {
        day: "03",
        title: "Shiv Khori Cave & Departure",
        tag: "Sacred Cave & Drop",
        description:
          "Morning excursion to the Swayambhu Shivling cave shrine at Shiv Khori and Baba Dhansar springs, followed by punctual drop at Katra Station or Jammu Airport.",
        highlights: ["Shiv Khori Darshan", "Baba Dhansar", "Punctual Departure"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! Please share the best quote for the Mata Vaishno Devi Special (2N/3D) package.",
  },
  {
    slug: "leh-ladakh-adventure",
    title: "Leh-Ladakh Adventure",
    subtitle: "High-Altitude Overland Across Khardung La, Nubra Valley & Pangong Tso",
    category: "Ladakh & Adventure",
    categories: ["Ladakh & Adventure"],
    badge: "HIGH-ALTITUDE EXPEDITION",
    duration: "6 Nights / 7 Days",
    route: "Leh → Sham Valley → Khardung La → Nubra Valley → Pangong Tso → Leh",
    elevation: "17,582 FT (Khardung La)",
    startingPrice: null,
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Tailored for private Innova Crysta or Tempo Traveller expeditions",
    heroImage: "/images/ladakh-pangong.jpg",
    gallery: [
      "/images/ladakh-pangong.jpg",
      "/images/leh-ladakh-pass.jpg",
      "/images/innova-crysta.jpg",
    ],
    highlights: [
      "Cross world-renowned high-altitude mountain passes including Khardung La",
      "Double-hump Bactrian camel safari at Hunder sand dunes, Nubra Valley",
      "Overnight lakeside camp stay near Pangong Tso",
      "Oxygen cylinder backup & high-altitude experienced mountain drivers",
    ],
    inclusions: [
      "Private high-altitude Innova Crysta / Tempo Traveller",
      "6 Nights accommodation across Leh, Nubra Valley & Pangong",
      "Inner Line Permit coordination from our Leh Desk",
      "Oxygen cylinder backup in vehicle & experienced Ladakh chauffeur",
    ],
    exclusions: [
      "Flights to/from Kushok Bakula Rimpochee Airport, Leh",
      "Camel safari, monastery entry fees & personal gear",
      "Meals not specified in final custom itinerary",
    ],
    itinerary: [
      {
        day: "01",
        title: "Leh Arrival & Mandatory Acclimatization",
        tag: "3,500M Acclimatization",
        description:
          "Airport pickup in Leh and transfer to your hotel. Complete rest for altitude acclimatization, followed by a gentle evening walk through Leh Main Bazaar.",
        highlights: ["Leh Airport Pickup", "Acclimatization Rest", "Leh Desk Briefing"],
      },
      {
        day: "02",
        title: "Sham Valley, Magnetic Hill & Sangam",
        tag: "Indus Valley",
        description:
          "Explore Hall of Fame, Spituk Monastery, Magnetic Hill, Gurudwara Pathar Sahib, and the confluence of the Indus and Zanskar rivers at Sangam.",
        highlights: ["Magnetic Hill", "Indus–Zanskar Sangam", "Pathar Sahib"],
      },
      {
        day: "03",
        title: "Leh to Nubra Valley via Khardung La",
        tag: "17,582 FT Pass",
        description:
          "Ascend the iconic Khardung La Pass into the sweeping Shyok & Nubra valleys. Visit Diskit Monastery and experience Hunder's silver sand dunes.",
        highlights: ["Khardung La Pass", "Diskit Monastery", "Hunder Sand Dunes"],
      },
      {
        day: "04",
        title: "Turtuk / Sumur & Nubra Exploration",
        tag: "Balti Heritage",
        description:
          "Optional excursion towards Turtuk — India's northernmost Balti heritage village — or explore Panamik hot springs before returning to your Nubra camp.",
        highlights: ["Nubra Valley", "Cultural Exploration", "Mountain Camp"],
      },
      {
        day: "05",
        title: "Nubra to Pangong Tso via Shyok Route",
        tag: "14,270 FT Glacial Lake",
        description:
          "Drive along the dramatic Shyok River corridor to reach the shifting cobalt-blue waters of Pangong Tso. Overnight stay in lakeside camps.",
        highlights: ["Shyok River Corridor", "Pangong Tso Sunset", "Lakeside Camp"],
      },
      {
        day: "06",
        title: "Pangong Tso to Leh via Chang La",
        tag: "Monastery Return",
        description:
          "Witness sunrise over Pangong Lake, then return to Leh via Chang La Pass with en-route visits to Thiksey Monastery and Rancho School.",
        highlights: ["Pangong Sunrise", "Chang La Pass", "Thiksey Monastery"],
      },
      {
        day: "07",
        title: "Leh Airport Departure",
        tag: "Expedition Complete",
        description:
          "Early morning transfer to Leh Airport for your onward flight with unforgettable memories of the Trans-Himalayas.",
        highlights: ["Airport Drop", "Leh Ground Support"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! Please share the best quote for the Leh-Ladakh Adventure (6N/7D) expedition.",
  },
  {
    slug: "shri-amarnath-ji-yatra",
    title: "Shri Amarnath Ji Yatra",
    subtitle: "Sacred Ice Lingam Darshan via Baltal or Pahalgam Route",
    category: "Pilgrimage",
    categories: ["Vaishno Devi & Katra", "VIP & Helicopter"],
    badge: "SACRED YATRA",
    duration: "4 Nights / 5 Days",
    route: "Srinagar → Sonamarg / Baltal or Pahalgam → Holy Cave → Srinagar",
    elevation: "12,756 FT (Holy Cave)",
    startingPrice: null,
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Seasonal Yatra package with helicopter & medical registration guidance",
    heroImage: "/images/amarnath-cave.jpg",
    gallery: [
      "/images/amarnath-cave.jpg",
      "/images/pahalgam-lidder.jpg",
      "/images/helicopter-sanjichhat.jpg",
    ],
    highlights: [
      "Helicopter ticketing & compulsory medical pass guidance",
      "Comfortable Swiss cottage camps or base-camp hotel coordination",
      "Round-trip Katra / Srinagar highway transfers in permitted fleet",
      "24/7 on-call coordinator during the entire yatra window",
    ],
    inclusions: [
      "Round-trip Srinagar / Katra private mountain transfers",
      "Base accommodation / camp coordination as per selected route",
      "Medical certificate & Yatra registration guidance",
      "24/7 ground coordinator support from Amit Thakur's team",
    ],
    exclusions: [
      "Helicopter charter tickets (subject to Shrine Board release)",
      "Pony / Palki / Porter charges on the Holy Cave track",
      "Personal winter gear and air/rail tickets",
    ],
    itinerary: [
      {
        day: "01",
        title: "Srinagar Arrival & Sonamarg / Baltal Transit",
        tag: "Base Camp Arrival",
        description:
          "Pickup from Srinagar Airport and scenic drive to Sonamarg / Baltal base camp (or Pahalgam via Chandanwari route). Briefing on yatra protocols.",
        highlights: ["Srinagar Pickup", "Base Camp Check-In", "Yatra Briefing"],
      },
      {
        day: "02",
        title: "Holy Amarnath Cave Darshan",
        tag: "Sacred Ice Lingam",
        description:
          "Early morning departure via helicopter (Neelgrath–Panjtarni) or trek route to the Holy Cave of Baba Barfani for sacred darshan.",
        highlights: ["Holy Cave Darshan", "Panjtarni Sector", "Base Return"],
      },
      {
        day: "03",
        title: "Reserve Weather Buffer / Return to Srinagar",
        tag: "Weather Buffer",
        description:
          "Buffer day for mountain weather contingencies before returning to Srinagar for a restful evening by Dal Lake.",
        highlights: ["Weather Contingency", "Srinagar Hotel", "Rest & Recovery"],
      },
      {
        day: "04",
        title: "Srinagar Local Sightseeing",
        tag: "Valley Serenity",
        description:
          "Visit Shankaracharya Temple, Mughal Gardens, and enjoy a peaceful Shikara cruise on Dal Lake.",
        highlights: ["Shankaracharya Temple", "Mughal Gardens", "Dal Lake Shikara"],
      },
      {
        day: "05",
        title: "Srinagar Departure",
        tag: "Safe Return",
        description:
          "Punctual transfer to Srinagar International Airport or onward transit to Katra.",
        highlights: ["Airport Drop", "Yatra Complete"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like to enquire about the Shri Amarnath Ji Yatra (4N/5D) package.",
  },
  {
    slug: "himachal-grand-valley",
    title: "Himachal Grand Valley Explorer",
    subtitle: "Shimla, Kullu, Manali & Solang Alpine Circuit",
    category: "Himachal & Manali",
    categories: ["Himachal & Manali", "Ladakh & Adventure", "Honeymoon & Family"],
    badge: "ALPINE ESCAPE",
    duration: "5 Nights / 6 Days",
    route: "Chandigarh / Pathankot → Shimla → Kullu → Manali → Solang Valley",
    elevation: "Up to 13,050 FT (Rohtang / Atal Tunnel)",
    startingPrice: null,
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Custom family & couple circuit with private mountain cab",
    heroImage: "/images/pahalgam-betaab.jpg",
    gallery: [
      "/images/pahalgam-betaab.jpg",
      "/images/gulmarg-apharwat.jpg",
      "/images/innova-crysta.jpg",
    ],
    highlights: [
      "Private hill-permitted Sedan or Innova Crysta throughout",
      "Shimla Ridge, Kufri pine trails & Kullu Valley transit",
      "Manali Hadimba Temple, Solang Valley & Atal Tunnel excursion",
      "Transparent all-inclusive highway tolls and parking",
    ],
    inclusions: [
      "Private AC mountain vehicle for 6 days",
      "5 Nights family hotel stays across Shimla & Manali",
      "Daily breakfast & dinner",
      "All tolls, state taxes & driver allowances",
    ],
    exclusions: [
      "Rohtang Pass special permit (subject to NGT availability)",
      "Adventure activities at Solang Valley",
      "Lunches and personal expenses",
    ],
    itinerary: [
      {
        day: "01",
        title: "Arrival & Transit to Shimla",
        tag: "Queen of Hills",
        description: "Pickup and scenic ascent through pine-clad Shivalik hills to Shimla.",
        highlights: ["Scenic Ascent", "Mall Road Evening"],
      },
      {
        day: "02",
        title: "Kufri & Shimla Heritage",
        tag: "Alpine Views",
        description: "Visit Kufri Himalayan views, Jakhoo Temple, and Christ Church on The Ridge.",
        highlights: ["Kufri", "Jakhoo Temple", "The Ridge"],
      },
      {
        day: "03",
        title: "Shimla to Manali via Kullu",
        tag: "Beas River Valley",
        description: "Drive alongside the Beas River through Sundernagar, Pandoh Dam, and Kullu.",
        highlights: ["Beas Valley", "Kullu Shawl Factories"],
      },
      {
        day: "04",
        title: "Manali Local & Hadimba Temple",
        tag: "Cedar Sanctuaries",
        description: "Explore Hadimba Devi Temple, Vashisht hot springs, and Old Manali cafes.",
        highlights: ["Hadimba Temple", "Vashisht Springs"],
      },
      {
        day: "05",
        title: "Solang Valley & Atal Tunnel",
        tag: "Snow & Peaks",
        description: "Full-day excursion to Solang Valley and the engineering marvel of Atal Tunnel.",
        highlights: ["Solang Valley", "Atal Tunnel"],
      },
      {
        day: "06",
        title: "Departure Drop",
        tag: "Safe Return",
        description: "Morning departure towards Chandigarh or Pathankot for onward travel.",
        highlights: ["Punctual Drop"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! Please share a custom quote for the Himachal Grand Valley Explorer (5N/6D) package.",
  },
  {
    slug: "vip-helicopter-attka-aarti",
    title: "VIP Helicopter & Attka Aarti Darshan",
    subtitle: "Priority Katra ⇄ Sanjichhat Aerial Darshan & Sanctum Aarti",
    category: "VIP & Helicopter",
    categories: ["Vaishno Devi & Katra", "VIP & Helicopter"],
    badge: "PRIORITY CONCIERGE",
    duration: "1 Night / 2 Days",
    route: "Jammu / Katra → Sanjichhat Helipad → Holy Bhawan → Attka Aarti",
    elevation: "5,200 FT (Bhawan Sanctum)",
    startingPrice: null,
    priceLabel: "Best Quote",
    priceUnit: "on enquiry",
    priceNote: "Tailored for elders, families & time-sensitive devotees",
    heroImage: "/images/helicopter-sanjichhat.jpg",
    gallery: [
      "/images/helicopter-sanjichhat.jpg",
      "/images/vaishno-devi-bhawan.jpg",
      "/images/trikuta-sunrise.jpg",
    ],
    highlights: [
      "Katra ⇄ Sanjichhat helicopter ticket booking guidance",
      "Morning or evening Attka Aarti darshan slot coordination",
      "Mandatory RFID Yatra Pass & senior-citizen battery car aid",
      "Direct Katra Helipad & Railway Station private Innova transfers",
    ],
    inclusions: [
      "Private Innova Crysta / Sedan transfers in Jammu & Katra",
      "1 Night comfortable 3-Star / Premium hotel stay in Katra",
      "Complete RFID, Helicopter & Attka Aarti coordination guidance",
    ],
    exclusions: [
      "Official Shrine Board helicopter & Attka Aarti ticket fees (billed at actuals)",
      "Personal expenses & travel to Jammu/Katra",
    ],
    itinerary: [
      {
        day: "01",
        title: "Katra Arrival & Attka Aarti Preparation",
        tag: "Concierge Welcome",
        description:
          "Arrival in Katra, RFID registration support, hotel check-in, and briefing on your scheduled helicopter and Attka Aarti darshan timings.",
        highlights: ["Station Pickup", "RFID Pass", "Aarti Briefing"],
      },
      {
        day: "02",
        title: "Sanjichhat Helicopter Flight & Holy Darshan",
        tag: "Aerial Yatra",
        description:
          "Drop at Katra Helipad for your 8-minute flight to Sanjichhat. Proceed to Bhawan for VIP Darshan / Attka Aarti, return by helicopter, and depart.",
        highlights: ["Helicopter Transit", "Bhawan Darshan", "Punctual Drop"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like to enquire about the VIP Helicopter & Attka Aarti Darshan package.",
  },
  {
    slug: "bhaderwah-valley-escape",
    title: "Bhaderwah Mini-Kashmir Escape",
    subtitle: "Jai Valley Meadows, Padri Pass Snowline & Chinta Pine Ridge",
    category: "Hill Stations",
    categories: ["Vaishno Devi & Katra", "Kashmir Valley", "Honeymoon & Family"],
    badge: "MINI KASHMIR",
    duration: "3 Nights / 4 Days",
    route: "Jammu / Katra → Patnitop → Bhaderwah → Jai Valley → Padri Pass",
    elevation: "Up to 10,000 FT (Padri Pass)",
    startingPrice: null,
    priceLabel: "Best Quote on enquiry",
    priceUnit: "",
    priceNote: "Custom private taxi & hillside stay tariffs shared on enquiry",
    heroImage: "/images/pahalgam-betaab.jpg",
    gallery: [
      "/images/pahalgam-betaab.jpg",
      "/images/trikuta-mist.jpg",
    ],
    highlights: [
      "Private hill-permitted cab from Jammu / Katra",
      "Jai Valley alpine meadows & crystal mountain streams",
      "Padri Pass snowline & Chinta Valley pine forest trails",
      "Ancient Vasuki Nag Temple & Gupt Ganga darshan",
    ],
    inclusions: [
      "Private mountain cab with experienced Jammu/Bhaderwah chauffeur",
      "3 Nights resort / hillside lodge accommodation",
      "Daily morning breakfast & evening dinner",
      "All tolls, interstate permits & driver allowances",
    ],
    exclusions: [
      "Train or airfare to Jammu / Katra",
      "Lunch, adventure sports & personal expenses",
    ],
    itinerary: [
      {
        day: "01",
        title: "Katra / Jammu to Bhaderwah via Batote",
        tag: "Chenab Gorge Drive",
        description:
          "Morning pickup from Katra or Jammu. Drive through Patnitop and Doda along the Chenab river valley to Bhaderwah — famously known as Chhota Kashmir.",
        highlights: ["Chenab River Views", "Hotel Check-in", "Gupt Ganga Visit"],
      },
      {
        day: "02",
        title: "Jai Valley & Chinta Pine Ridge",
        tag: "Meadows & Streams",
        description:
          "Full-day excursion into the lush green alpine bowls of Jai Valley and Chinta Valley, surrounded by towering deodar pines and glacial brooks.",
        highlights: ["Jai Valley", "Chinta Valley", "Vasuki Nag Temple"],
      },
      {
        day: "03",
        title: "Padri Pass High-Altitude Excursion",
        tag: "10,000 FT Ridge",
        description:
          "Ascend to Padri Pass on the Bhaderwah–Chamba border for sweeping snow-dusted Himalayan panoramas and meadow walks.",
        highlights: ["Padri Pass", "Panoramic Snowline", "Evening Bonfire"],
      },
      {
        day: "04",
        title: "Return to Katra / Jammu Drop",
        tag: "Departure",
        description:
          "After breakfast, descend via Patnitop with a tea halt and drop at Jammu Airport or Katra Railway Station.",
        highlights: ["Scenic Descent", "Station / Airport Drop"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like to enquire about the Bhaderwah Mini-Kashmir Escape (3N/4D) package.",
  },
  {
    slug: "patnitop-sanasar-retreat",
    title: "Patnitop & Sanasar Pine Retreat",
    subtitle: "Natha Top Snow Ridge, Sanasar Meadow & Sudh Mahadev Darshan",
    category: "Hill Stations",
    categories: ["Vaishno Devi & Katra", "Honeymoon & Family"],
    badge: "WEEKEND ESCAPE",
    duration: "2 Nights / 3 Days",
    route: "Katra / Jammu → Kud → Patnitop → Natha Top → Sanasar",
    elevation: "6,640 FT – 8,900 FT",
    startingPrice: null,
    priceLabel: "Best Quote on enquiry",
    priceUnit: "",
    priceNote: "Custom private cab & pine resort quote provided on enquiry",
    heroImage: "/images/trikuta-mist.jpg",
    gallery: [
      "/images/trikuta-mist.jpg",
      "/images/katra-foothills.jpg",
    ],
    highlights: [
      "Quick 2-hour scenic climb from Katra after Vaishno Devi Darshan",
      "Natha Top panoramic ridge & winter snowfall viewpoints",
      "Sanasar alpine cup meadow & Shankhpal temple trail",
      "Naag Mandir & Kud fresh patisa sweet halt",
    ],
    inclusions: [
      "Private AC / mountain-permitted vehicle from Katra or Jammu",
      "2 Nights pine-view hotel stay in Patnitop",
      "Daily breakfast & dinner",
      "All tolls, parking & driver allowances",
    ],
    exclusions: [
      "Paragliding, gondola / skyview ride tickets & personal expenses",
    ],
    itinerary: [
      {
        day: "01",
        title: "Katra to Patnitop & Naag Mandir",
        tag: "Pine Ridge Arrival",
        description:
          "Scenic drive from Katra to Patnitop. Check into your pine-view resort and visit the centuries-old Naag Mandir.",
        highlights: ["Kud Patisa Halt", "Naag Mandir", "Sunset Pine Walk"],
      },
      {
        day: "02",
        title: "Natha Top & Sanasar Meadow",
        tag: "Alpine Meadow",
        description:
          "Morning drive to Natha Top for Shivalik & Pir Panjal vistas, followed by a peaceful afternoon at Sanasar Meadow.",
        highlights: ["Natha Top", "Sanasar Lake & Meadow", "Optional Skyview"],
      },
      {
        day: "03",
        title: "Sudh Mahadev & Katra / Jammu Drop",
        tag: "Sacred Return",
        description:
          "Optional morning darshan at ancient Sudh Mahadev Temple before your punctual drop at Katra or Jammu.",
        highlights: ["Sudh Mahadev Darshan", "Punctual Drop"],
      },
    ],
    whatsappMsg:
      "Jai Mata Di! I would like to enquire about the Patnitop & Sanasar Pine Retreat (2N/3D) package.",
  },
  ...KASHMIR_EXCURSION_PACKAGES,
  ...CATALOG_PACKAGES,
];

export const PACKAGE_CATEGORIES = [
  "All",
  "Vaishno Devi & Katra",
  "Kashmir Valley",
  "Himachal & Manali",
  "Ladakh & Adventure",
  "Amritsar & Shakti Peeth",
  "Honeymoon & Family",
  "VIP & Helicopter",
];
