export const SITE = {
  name: "Satyam Sai Tour & Travels",
  shortName: "Satyam Sai",
  tagline: "अतिथि देवो भव: • Jai Mata Di",
  subtitle: "Katra & Kashmir • Registered Ground Operator & Pilgrimage Concierge",
  proprietor: "Amit Thakur",
  phone: "+91 96972 90062",
  phoneRaw: "919697290062",
  telHref: "tel:+919697290062",
  email: "amitthakur693@gmail.com",
  mailtoHref: "mailto:amitthakur693@gmail.com",
  siteUrl: "https://satyamsaitours.com",
  offices: [
    {
      id: "katra",
      label: "Station 01 // Sanctum HQ",
      title: "Registered Head Office (Katra)",
      address: "Railway Road, Katra, Jammu & Kashmir – 182320",
      landmark: "Near Katra Railway Station • 24/7 Pilgrim Desk",
      hours: "24/7 Pilgrim Concierge",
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
      title: "Ladakh Desk (Leh)",
      address: "Main Bazaar Road, Leh, Ladakh – 194101",
      landmark: "Central Leh • High-Altitude Expedition Support",
      hours: "Seasonal & Scheduled Expeditions",
      lead: "Ladakh Ground Team",
      specialty: "Khardung La, Nubra Valley, Pangong Tso & Permit Guidance",
      image: "/images/leh-ladakh-pass.jpg",
      mapUrl: "https://maps.google.com/?q=Main+Bazaar+Road+Leh+Ladakh+194101",
    },
  ],
  trustPillars: [
    {
      code: "01 // LOCAL DMC",
      title: "Regd. Katra Ground Operator",
      detail: "Direct local accountability from Railway Road, Katra — zero third-party middlemen.",
    },
    {
      code: "02 // PERMITTED FLEET",
      title: "100% Commercial Yellow-Plate Cabs",
      detail: "Mountain-permitted vehicles driven by experienced, route-verified chauffeurs.",
    },
    {
      code: "03 // HOST OVERSIGHT",
      title: "Direct Proprietor: Amit Thakur",
      detail: "Personal phone & WhatsApp oversight on +91 96972 90062 throughout your yatra.",
    },
    {
      code: "04 // THREE DESKS",
      title: "Katra • Srinagar • Leh",
      detail: "Coordinated on-ground presence across Jammu, Kashmir Valley, and Ladakh.",
    },
  ],
};

export function getWhatsAppUrl(message) {
  const defaultMsg =
    "Jai Mata Di! I would like to enquire about a tour / pilgrimage package with Satyam Sai Tour & Travels.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE.phoneRaw}?text=${text}`;
}
