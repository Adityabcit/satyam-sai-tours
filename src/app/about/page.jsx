import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, ShieldCheck, Compass, HeartHandshake, Utensils } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/data/site";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrubText from "@/components/motion/ScrubText";
import Reveal from "@/components/motion/Reveal";

export const metadata = {
  title: "About Us — Heritage & Katra Ground Dossier",
  description:
    "Meet Amit Thakur, Proprietor of Satyam Sai Tour & Travels (Railway Road, Katra). Direct local DMC for Mata Vaishno Devi, Kashmir Valley, and Leh-Ladakh.",
};

const PILLARS = [
  {
    code: "PILLAR // 01",
    icon: HeartHandshake,
    title: "Sacred Devotion & Seva",
    desc: "We treat yatra logistics not as transactional transport, but as humble seva for Mata Vaishno Devi and Shri Amarnath Ji pilgrims—especially families traveling with elders.",
  },
  {
    code: "PILLAR // 02",
    icon: ShieldCheck,
    title: "Mountain Safety First",
    desc: "100% commercial yellow-plate permitted vehicles driven by route-experienced mountain chauffeurs familiar with Trikuta, Banihal, Gulmarg, and Ladakh passes.",
  },
  {
    code: "PILLAR // 03",
    icon: Compass,
    title: "Transparent All-Inclusive Tariffs",
    desc: "Every quote clearly outlines state road taxes, mountain tolls, parking, and driver allowances—zero surprise checkpoint surcharges.",
  },
  {
    code: "PILLAR // 04",
    icon: Utensils,
    title: "Pure Vegetarian & Sattvic Care",
    desc: "Thoughtful guidance for pure vegetarian and onion/garlic-free sattvic dining across partner stays in Katra and Srinagar.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#fbf9f5]">
      {/* Heritage Hero */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="label-caps text-[#b91c1c]">
                Himalayan Heritage &amp; Sanctum Provenance
              </p>
              <SplitHeading
                as="h1"
                text="Rooted in the Holy Soil of Katra & Kashmir."
                highlightWord="Katra"
                className="font-editorial text-4xl sm:text-6xl text-[#121517] leading-[1.08] tracking-tight"
              />
              <p className="text-base sm:text-lg text-[#44474a] leading-relaxed">
                Founded in the sacred foothills of the Trikuta Mountains on Railway Road,
                Katra, <strong className="text-[#121517]">Satyam Sai Tour &amp; Travels</strong>{" "}
                was built on a simple principle: <em>Atithi Devo Bhava</em>—to render
                sacred Himalayan yatras effortless, dignified, and unhurried for every
                family and devotee.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppUrl("Jai Mata Di! I would like to consult Amit Thakur for an upcoming yatra.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#121517] hover:bg-[#1e2328] text-white border-b-2 border-[#dc2626] label-caps font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  Consult Amit Thakur
                </a>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] border border-[#121517]/20 hover:border-[#dc2626] text-[#121517] label-caps transition-colors"
                >
                  Explore Packages
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-[8px] overflow-hidden border border-[#121517]/10 shadow-atelier">
                <Image
                  src="/images/trikuta-sunrise.jpg"
                  alt="Trikuta Mountains above Katra at sunrise"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-[#f5f3ef]">
                  <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#dc2626] text-white shadow-[0_4px_14px_rgba(220,38,38,0.35)] label-caps text-[10px]">
                    Registered Head Office
                  </span>
                  <p className="font-editorial text-xl mt-2">
                    Railway Road, Katra (J&amp;K) – 182320
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proprietor Pledge */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#121517]/10 rounded-[8px] p-6 sm:p-10 lg:p-12 shadow-atelier">
            <div className="lg:col-span-4 space-y-4">
              <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden border border-[#dc2626]/40">
                <Image
                  src="/images/amit-thakur.jpg"
                  alt="Amit Thakur — Proprietor, Satyam Sai Tour & Travels"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#121517]">{SITE.proprietor}</p>
                <p className="label-caps text-[10px] text-[#b91c1c]">
                  Proprietor &amp; Chief Mountain Host
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="label-caps text-[#b91c1c]">Proprietor&apos;s Personal Pledge</p>
              <ScrubText
                text="“Every elder and family who arrives in Katra is our honored guest.”"
                className="font-editorial text-3xl sm:text-4xl text-[#121517] leading-snug"
              />
              <p className="text-base text-[#44474a] leading-relaxed">
                Visiting Mata Vaishno Devi, Holy Shiv Khori, or the Kashmir Valley is
                often a once-in-a-lifetime family pilgrimage. When families travel with
                elderly parents and children, they deserve direct local accountability—not
                anonymous call centers or third-party aggregators.
              </p>
              <p className="text-base text-[#44474a] leading-relaxed">
                From Railway Road in Katra to Boulevard Road on Dal Lake and Main Bazaar
                in Leh, every guest carries my direct phone number ({SITE.phone}) for
                transparent coordination from arrival to departure.
              </p>
              <div className="pt-4 border-t border-[#121517]/10 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.telHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#121517] text-white label-caps text-[10px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#dc2626]" />
                  Direct Line: {SITE.phone}
                </a>
                <span className="label-caps text-[10px] text-[#75777a]">
                  Zero Outsourcing • Direct Local Ground Desk
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Guiding Pillars */}
      <section className="py-16 lg:py-20 bg-[#f5f3ef] border-y border-[#121517]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 space-y-10">
          <div>
            <p className="label-caps text-[#b91c1c] mb-2">Ethos &amp; Operational Tenets</p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517]">
              Four Guiding Pillars of Our Seva
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.code}
                  className="p-6 rounded-[8px] bg-white border border-[#121517]/10 shadow-atelier space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="label-caps text-[10px] text-[#b91c1c]">{p.code}</span>
                    <Icon className="w-5 h-5 text-[#b91c1c]" />
                  </div>
                  <h3 className="font-editorial text-2xl text-[#121517]">{p.title}</h3>
                  <p className="text-sm text-[#44474a] leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Living Spirit of Katra & Kashmir Gallery */}
      <section className="py-16 lg:py-24 bg-[#fbf9f5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="label-caps text-[#b91c1c]">On-Ground Presence</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#121517]">
                Three Regional Desks Across Jammu, Kashmir &amp; Ladakh
              </h2>
              <p className="text-sm sm:text-base text-[#44474a] leading-relaxed">
                Our ground teams monitor highway weather, helicopter operations, and
                sanctum schedules daily so your family travels with calm confidence.
              </p>
              <div className="space-y-3 pt-2">
                {SITE.offices.map((o) => (
                  <div key={o.id} className="p-4 rounded-[6px] bg-white border border-[#121517]/10">
                    <p className="font-semibold text-sm text-[#121517]">{o.title}</p>
                    <p className="text-xs text-[#44474a] mt-0.5">{o.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {[
                { src: "/images/innova-crysta.jpg", alt: "Toyota Innova Crysta mountain fleet" },
                { src: "/images/dal-lake-shikara.jpg", alt: "Dal Lake Shikara in Srinagar" },
                { src: "/images/helicopter-sanjichhat.jpg", alt: "Katra Sanjichhat helicopter" },
                { src: "/images/sattvic-thali.jpg", alt: "Pure vegetarian sattvic meal" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] rounded-[8px] overflow-hidden border border-[#121517]/10"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
