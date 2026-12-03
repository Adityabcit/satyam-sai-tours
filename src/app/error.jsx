"use client";

import Link from "next/link";
import { RefreshCw, ArrowLeft } from "lucide-react";
import ResponsiveButtonGroup from "@/components/ui/ResponsiveButtonGroup";

export default function GlobalError({ error, reset }) {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#fbf9f5] px-5 py-20">
      <div className="max-w-lg w-full text-center space-y-5 border border-[#121517]/10 bg-white p-10 rounded-[8px] shadow-atelier">
        <p className="label-caps text-[#bc2c2c]">Dispatch Interruption</p>
        <h2 className="font-editorial text-3xl text-[#121517]">
          Something interrupted this view.
        </h2>
        <p className="text-sm text-[#44474a]">
          {error?.message || "An unexpected client error occurred while rendering this page."}
        </p>
        <ResponsiveButtonGroup className="flex flex-wrap items-center justify-center gap-3 pt-2 mx-auto">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#121517] text-white label-caps hover:bg-[#1e2328] transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] border border-[#121517]/20 text-[#121517] label-caps hover:border-[#dc2626] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Link>
        </ResponsiveButtonGroup>
      </div>
    </section>
  );
}
