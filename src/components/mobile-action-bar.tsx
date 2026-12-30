"use client";

import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

/**
 * Interactive floating glassmorphic action dock pinned to the bottom on mobile.
 * Gives one-tap access to Call, WhatsApp, and Book Visit with tactile press
 * micro-interactions and safe-area support.
 */
export function MobileActionBar() {
  const wa = whatsappHref();
  return (
    <nav
      aria-label="Quick contact actions"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-3 md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="glass-obsidian pointer-events-auto flex items-center gap-2 rounded-2xl p-1.5 shadow-[0_18px_44px_-12px_rgba(3,10,30,0.9),inset_0_1px_0_rgba(255,255,255,0.2)]">
        <a
          href={telHref(school.mobile)}
          aria-label="Call school office"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] px-2 text-[13px] font-semibold text-white ring-1 ring-white/10 transition-[transform,background-color,box-shadow] duration-200 hover:bg-white/[0.12] active:scale-[0.94] active:bg-white/15"
        >
          <Phone aria-hidden className="size-4 text-sunrise-300" />
          <span>Call</span>
        </a>

        <a
          href={wa}
          aria-label="Chat on WhatsApp"
          {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/14 px-2 text-[13px] font-semibold text-white ring-1 ring-[#25D366]/35 transition-[transform,background-color,box-shadow] duration-200 hover:bg-[#25D366]/24 active:scale-[0.94] active:bg-[#25D366]/30"
        >
          <WhatsAppIcon className="size-4 text-[#4ade80]" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/admissions#enquiry"
          className="btn-shine flex min-h-[48px] flex-[1.28] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-[#ffe078] to-[#f4b626] px-3 text-[13px] font-bold text-ocean-950 shadow-[0_8px_22px_-8px_rgba(255,194,52,0.85)] transition-[transform,filter] duration-200 hover:brightness-105 active:scale-[0.95]"
        >
          <CalendarCheck aria-hidden className="size-4 shrink-0" />
          <span className="whitespace-nowrap">Book Visit</span>
        </Link>
      </div>
    </nav>
  );
}
