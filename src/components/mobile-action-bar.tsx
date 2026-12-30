"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

/**
 * Ultra-interactive floating glassmorphic action dock pinned to the bottom on mobile.
 * Gives tactile one-tap access to Call, WhatsApp, and Book Visit with animated
 * micro-pulses, shimmer sweep, and safe-area support.
 */
export function MobileActionBar() {
  const wa = whatsappHref();
  return (
    <motion.nav
      aria-label="Quick contact actions"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-3 md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="glass-obsidian pointer-events-auto relative flex items-center gap-1.5 rounded-2xl p-1.5 shadow-[0_20px_50px_-10px_rgba(3,10,30,0.92),inset_0_1px_0_rgba(255,255,255,0.22)]">
        {/* Call button */}
        <a
          href={telHref(school.mobile)}
          aria-label="Call school office"
          className="group relative flex min-h-[50px] flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-white/[0.07] px-2 text-[12.5px] font-semibold text-white ring-1 ring-white/12 transition-[transform,background-color,box-shadow] duration-200 hover:bg-white/[0.14] active:scale-[0.93]"
        >
          <span className="relative grid size-6 place-items-center rounded-lg bg-sunrise-400/18 text-sunrise-300 ring-1 ring-sunrise-300/30">
            <span className="animate-ping-soft absolute inset-0 rounded-lg bg-sunrise-300/35" aria-hidden />
            <Phone aria-hidden className="relative size-3.5 transition-transform duration-300 group-active:rotate-12" />
          </span>
          <span>Call</span>
        </a>

        {/* WhatsApp button */}
        <a
          href={wa}
          aria-label="Chat on WhatsApp"
          {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group relative flex min-h-[50px] flex-[1.08] items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-[#25D366]/14 px-2 text-[12.5px] font-semibold text-white ring-1 ring-[#25D366]/40 transition-[transform,background-color,box-shadow] duration-200 hover:bg-[#25D366]/24 active:scale-[0.93]"
        >
          <span className="relative grid size-6 place-items-center rounded-lg bg-[#25D366]/25 text-[#4ade80] ring-1 ring-[#4ade80]/40">
            <WhatsAppIcon className="size-3.5" />
            <span aria-hidden className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-[#4ade80] ring-2 ring-ocean-950" />
          </span>
          <span>WhatsApp</span>
        </a>

        {/* Book Visit button — gleaming gold focal CTA */}
        <Link
          href="/admissions#enquiry"
          className="btn-shine group relative flex min-h-[50px] flex-[1.3] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-[#ffe484] via-[#ffc93c] to-[#f0aa1e] px-3 text-[13px] font-bold text-ocean-950 shadow-[0_10px_26px_-6px_rgba(255,194,52,0.85),inset_0_1px_0_rgba(255,255,255,0.65)] transition-[transform,filter] duration-200 hover:brightness-105 active:scale-[0.94]"
        >
          <CalendarCheck aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
          <span className="whitespace-nowrap">Book Visit</span>
        </Link>
      </div>
    </motion.nav>
  );
}
