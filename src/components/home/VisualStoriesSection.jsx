"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X, ArrowRight, Compass } from "lucide-react";

const STORIES = [
  {
    id: "katra-bhawan",
    tag: "CHAPTER 01 // TRIKUTA PARVAT",
    title: "Dawn Ascent to Mata Vaishno Devi",
    caption: "RFID registration, Katra–Sanjichhat helicopter guidance & Bhawan Darshan",
    detail:
      "From the moment your train arrives at Katra Railway Station, Amit Thakur's ground desk coordinates your hotel check-in, mandatory SMVDSB RFID Yatra Card, and preferred ascent—whether on foot, battery car, palki, or helicopter.",
    image: "/images/vaishno-devi-bhawan.jpg",
    link: "/services",
    linkLabel: "Explore Katra VIP Services",
  },
  {
    id: "peeda-expressway",
    tag: "CHAPTER 02 // CHENAB CORRIDOR",
    title: "Chenab Expressway & Peeda Rajma Halt",
    caption: "Scenic transit from Katra through Banihal Tunnel with authentic Desi Ghee Rajma Chawal",
    detail:
      "The drive from Katra into the Kashmir Valley is a journey in itself—crossing dramatic mountain valleys and pausing at Peeda for freshly cooked mountain Rajma Chawal with anardana chutney before entering Srinagar.",
    image: "/images/pahalgam-lidder.jpg",
    link: "/kashmir-yatra",
    linkLabel: "View 7-Day Stepper",
  },
  {
    id: "dal-lake-shikara",
    tag: "CHAPTER 03 // SRINAGAR",
    title: "Golden Hour on Dal Lake",
    caption: "1-hour handcrafted cedar Shikara cruise & Boulevard Road hospitality",
    detail:
      "Glide past floating lotus gardens and carved cedar houseboats at sunset, followed by pure vegetarian dining and warm Kashmiri Kehwa coordinated by our Boulevard Road desk.",
    image: "/images/dal-lake-shikara.jpg",
    link: "/destinations/srinagar-dal-lake",
    linkLabel: "Explore Srinagar Sanctuary",
  },
  {
    id: "sattvic-dining",
    tag: "CHAPTER 04 // HOSPITALITY",
    title: "Pure Vegetarian & Sattvic Care",
    caption: "Thoughtful family & senior-citizen meal guidance across Jammu & Kashmir",
    detail:
      "Every family and elder traveling with Satyam Sai Tour & Travels receives attentive dietary guidance—including pure vegetarian and onion/garlic-free sattvic meal coordination across Katra and Srinagar.",
    image: "/images/sattvic-thali.jpg",
    link: "/about",
    linkLabel: "Read Our Seva Pillars",
  },
];

export default function VisualStoriesSection() {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section className="py-20 lg:py-28 bg-[#f5f3ef] dark:bg-[#0d0f11] text-[#121517] dark:text-[#f5f3ef] transition-colors">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="label-caps text-[#b91c1c] dark:text-[#dc2626] mb-3">Visual Expedition Stories</p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#121517] dark:text-[#f5f3ef] tracking-tight">
              Moments Along the <span className="italic text-[#b91c1c] dark:text-[#dc2626]">Sacred Corridor</span>
            </h2>
          </div>
          <p className="text-sm text-[#44474a] dark:text-[#a9adb5] max-w-md leading-relaxed">
            Explore the signature chapters of a Satyam Sai journey—from Trikuta dawn
            clearances to Chenab mountain passes and twilight Shikara rides.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(story)}
              className="group text-left bg-white dark:bg-[#171a1e] border border-[#121517]/10 dark:border-[#262c34] hover:border-[#dc2626] dark:hover:border-[#dc2626]/60 rounded-[8px] overflow-hidden shadow-atelier transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#08090a]/25 to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 border border-[#dc2626]/30 shadow-md flex items-center justify-center text-[#dc2626] group-hover:bg-[#dc2626] group-hover:border-[#dc2626] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-2 py-0.5 rounded-[3px] bg-[#dc2626] text-white label-caps text-[9px] mb-2">
                    {story.tag}
                  </span>
                  <h3 className="font-editorial text-xl text-[#f5f3ef] leading-snug">
                    {story.title}
                  </h3>
                </div>
              </div>
              <div className="p-4 border-t border-[#121517]/8 dark:border-[#262c34]">
                <p className="text-xs text-[#44474a] dark:text-[#a9adb5] leading-relaxed">{story.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Story Dossier Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 bg-[#08090a]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="max-w-2xl w-full bg-[#171a1e] border border-[#3d444e] rounded-[8px] overflow-hidden shadow-nocturne"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={activeStory.image}
                alt={activeStory.title}
                fill
                sizes="(max-width: 768px) 100vw, 700px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0d0f11]/85 border border-white/20 text-white flex items-center justify-center hover:border-[#dc2626]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#ef4444]">
                <Compass className="w-4 h-4" />
                <span className="label-caps text-[10px]">{activeStory.tag}</span>
              </div>
              <h3 id="story-modal-title" className="font-editorial text-3xl text-[#f5f3ef]">
                {activeStory.title}
              </h3>
              <p className="text-sm sm:text-base text-[#a9adb5] leading-relaxed">
                {activeStory.detail}
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#262c34]">
                <Link
                  href={activeStory.link}
                  onClick={() => setActiveStory(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#dc2626] text-white label-caps font-semibold hover:bg-[#b91c1c] transition-colors"
                >
                  {activeStory.linkLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="label-caps text-[#a9adb5] hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
