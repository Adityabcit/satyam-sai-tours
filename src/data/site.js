export const SITE = {
  name: "Satyam Sai Tour & Travels",
  shortName: "Satyam Sai",
  tagline: "अतिथि देवो भव: • Jai Mata Di",
  subtitle: "ISO-Certified Destination Management Partner • Katra • Jammu • Kashmir • Himachal",
  certification: "ISO-Certified Destination Management & Travel Partner",
  branchNetwork: "Jammu • Srinagar • Bhaderwah • Manali • Amritsar",
  proprietor: "Amit Thakur",
  phone: "+91 96972 90062",
  phones: ["+91 96972 90062", "+91 60052 33022", "+91 70068 22285"],
  phoneRaw: "919697290062",
  telHref: "tel:+919697290062",
  email: "amitthakur693@gmail.com",
  emails: ["amitthakur693@gmail.com", "linksatyam2net@gmail.com"],
  mailtoHref: "mailto:amitthakur693@gmail.com",
  siteUrl: "https://satyamsaitours.com",
  simAdvisory:
    "Only postpaid mobile connections (or locally issued J&K prepaid SIM cards) function in Jammu & Kashmir; out-of-state prepaid SIMs do not work in the region.",
  benchmarkHotels: [
    "Hotel Vidya Residency",
    "Hotel JMK International",
    "The White Hotels",
  ],
  offices: [
    {
      id: "katra",
      label: "Station 01 // Sanctum HQ",
      title: "Registered Head Office (Katra)",
      address: "Railway Road, Katra, Jammu & Kashmir – 182320",
      landmark: "Near Katra Railway Station • 24×7 Pilgrim Desk",
      hours: "24×7 Dedicated On-Ground Protocol",
      lead: "Amit Thakur (Proprietor)",
      specialty: "Mata Vaishno Devi Helicopter, Attka Aarti, RFID & VIP Battery Car",
      image: "/images/katra-foothills.jpg",
      mapUrl: "https://maps.google.com/?q=Railway+Road+Katra+Jammu+and+Kashmir+182320",
    },
    {
      id: "srinagar",
      label: "Station 02 // Valley Concierge",
      title: "Kashmir Desk (Srinagar)",
      address: "Boulevard Road, Dal Lake, Srinagar, Kashmir – 190001",
      landmark: "Opposite Dal Lake • Shikara & Valley Dispatch",
      hours: "Daily Concierge Support",
      lead: "Srinagar Ground Team",
      specialty: "Dal Lake Houseboats, Gulmarg Gondola & Pahalgam Transfers",
      image: "/images/dal-lake-houseboat.jpg",
      mapUrl: "https://maps.google.com/?q=Boulevard+Road+Dal+Lake+Srinagar",
    },
    {
      id: "ladakh",
      label: "Station 03 // High Altitude Desk",
      title: "Ladakh & Himachal Network",
      address: "Main Bazaar Road, Leh, Ladakh – 194101 (Network: Bhaderwah • Manali • Amritsar)",
      landmark: "Central Leh & Regional Circuit Dispatch",
      hours: "Seasonal & Scheduled Expeditions",
      lead: "Regional Ground Operations",
      specialty: "Khardung La, Nubra, Pangong, Char Devi & Himachal-Amritsar",
      image: "/images/leh-ladakh-pass.jpg",
      mapUrl: "https://maps.google.com/?q=Main+Bazaar+Road+Leh+Ladakh+194101",
    },
  ],
  trustPillars: [
    {
      code: "01 // ISO-CERTIFIED DMC",
      title: "ISO-Certified Ground Partner",
      detail: "Direct local accountability from Railway Road, Katra across Jammu, Srinagar, Bhaderwah, Manali & Amritsar.",
    },
    {
      code: "02 // PERMITTED FLEET",
      title: "100% Commercial Yellow-Plate Cabs",
      detail: "Sedans, Innova Crysta, 12–26 Seater Tempo Travellers, Force Urbania & Luxury Coaches.",
    },
    {
      code: "03 // 24×7 PROTOCOL",
      title: "Direct Proprietor: Amit Thakur",
      detail: "24×7 helpline on +91 96972 90062 / +91 60052 33022 / +91 70068 22285 with station-to-station care.",
    },
    {
      code: "04 // FLEXIBLE STAYS",
      title: "Economy to 5-Star Hotels & Houseboats",
      detail: "Verified properties from ₹1,000/- economy stays to 3-Star, 4-Star & 5-Star resorts with EP/CP/MAP plans.",
    },
  ],
};

export function getWhatsAppUrl(message) {
  const defaultMsg =
    "Jai Mata Di! I would like to enquire about a tour / pilgrimage package with Satyam Sai Tour & Travels.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE.phoneRaw}?text=${text}`;
}
