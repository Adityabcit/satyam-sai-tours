import { Bodoni_Moda, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/components/motion/TransitionProvider";
import CustomCursor from "@/components/motion/CustomCursor";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyConciergeBar from "@/components/layout/StickyConciergeBar";
import { SITE } from "@/data/site";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: "Satyam Sai Tour & Travels | Kashmir & Mata Vaishno Devi Pilgrimage Circuits",
    template: "%s | Satyam Sai Tour & Travels",
  },
  description:
    "Registered Katra Destination Management Company & ground operator under Proprietor Amit Thakur. Bespoke Mata Vaishno Devi darshans, Kashmir & Divine Yatra (6N/7D from ₹11,999/-), Leh-Ladakh, and permitted mountain fleet.",
  keywords: [
    "Satyam Sai Tour and Travels",
    "Katra tour operator",
    "Mata Vaishno Devi package",
    "Kashmir and Divine Yatra",
    "Katra taxi service",
    "Amit Thakur Katra",
    "Shiv Khori tour",
    "Leh Ladakh tour package",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: "Satyam Sai Tour & Travels | Kashmir & Vaishno Devi Pilgrimage Circuits",
    description:
      "Bespoke pilgrimage & luxury Himalayan circuits from Railway Road, Katra. Direct local ground operator with commercial yellow-plate fleet.",
    images: [
      {
        url: "/images/gulmarg-gondola.jpg",
        width: 1200,
        height: 630,
        alt: "Satyam Sai Tour & Travels — Kashmir & Vaishno Devi",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE.name,
    description:
      "Registered Katra Destination Management Company & commercial yellow-plate ground operator for Mata Vaishno Devi, Kashmir Valley, and Leh-Ladakh.",
    url: SITE.siteUrl,
    telephone: SITE.phone,
    email: SITE.email,
    founder: {
      "@type": "Person",
      name: SITE.proprietor,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Railway Road",
      addressLocality: "Katra",
      addressRegion: "Jammu & Kashmir",
      postalCode: "182320",
      addressCountry: "IN",
    },
    areaServed: ["Katra", "Jammu", "Srinagar", "Gulmarg", "Pahalgam", "Leh", "Ladakh"],
  };

  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${manrope.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#1b1c1a] antialiased selection:bg-[#c5a880]/30 selection:text-[#121517]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <TransitionProvider>
            <CustomCursor />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <StickyConciergeBar />
          </TransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
