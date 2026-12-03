import Link from "next/link";
import { ArrowLeft, Compass, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-[#fbf9f5] px-5 py-20">
      <div className="max-w-xl w-full text-center space-y-6 border border-[#121517]/10 bg-white p-10 sm:p-14 rounded-[8px] shadow-atelier">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#f5f3ef] border border-[#dc2626]/40 text-[#b91c1c]">
          <Compass className="w-6 h-6" />
        </div>
        <p className="label-caps text-[#b91c1c]">Route 404 // Trail Not Found</p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#121517]">
          This mountain path does not exist.
        </h1>
        <p className="text-sm sm:text-base text-[#44474a] leading-relaxed">
          The page or itinerary you are looking for may have moved. Return to our
          homepage or speak directly with Amit Thakur&apos;s Katra concierge desk.
        </p>
        <ResponsiveButtonGroup className="flex flex-wrap items-center justify-center gap-3 pt-2 mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#121517] text-white label-caps hover:bg-[#1e2328] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] border border-[#25d366] text-[#121517] hover:bg-[#25d366] label-caps transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Desk
          </a>
        </ResponsiveButtonGroup>
      </div>
    </section>
  );
}
