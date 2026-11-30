import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import TransitionProvider from "@/components/motion/TransitionProvider";
import CustomCursor from "@/components/motion/CustomCursor";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyConciergeBar from "@/components/layout/StickyConciergeBar";
import { SITE } from "@/data/site";

export const metadata = {
  metadataBase: new URL(SITE.siteUrl),
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  title: {
    default: "Satyam Sai Tour & Travels | Kashmir & Mata Vaishno Devi Pilgrimage Circuits",
    template: "%s | Satyam Sai Tour & Travels",
  },
  description:
    "Registered Katra Destination Management Company & ground operator under Proprietor Amit Thakur. Bespoke Mata Vaishno Devi darshans, Kashmir & Divine Yatra (6N/7D), Leh-Ladakh, and permitted mountain fleet.",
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
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#1b1c1a] antialiased selection:bg-[#dc2626]/30 selection:text-white">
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
