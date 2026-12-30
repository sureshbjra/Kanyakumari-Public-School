"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, ChevronRight, Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

/**
 * Next-level interactive floating app dock pinned to the bottom on mobile.
 * Three tactile action buttons — Call (animated ringing badge), WhatsApp
 * (emerald badge with live online pulse), and Book Visit (elevated gleaming
 * metallic-gold CTA with periodic sheen sweep) — with spring press physics
 * and safe-area support.
 */
export function MobileActionBar() {
  const wa = whatsappHref();
  return (
    <motion.nav
      aria-label="Quick contact actions"
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 md:hidden"
      style={{ paddingBottom: "calc(0.65rem + env(safe-area-inset-bottom))" }}
    >
      <div
        className="pointer-events-auto relative grid grid-cols-[1fr_1fr_1.35fr] items-stretch gap-1.5 rounded-[22px] border border-white/20 p-1.5 shadow-[0_22px_54px_-10px_rgba(3,10,30,0.95),inset_0_1px_0_rgba(255,255,255,0.28)]"
        style={{
          background:
            "linear-gradient(180deg, rgba(16, 38, 94, 0.94) 0%, rgba(8, 19, 46, 0.97) 100%)",
          backdropFilter: "blur(20px) saturate(170%)",
          WebkitBackdropFilter: "blur(20px) saturate(170%)",
        }}
      >
        {/* Subtle golden hairline sheen across the top edge of the dock */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sunrise-300/70 to-transparent"
        />

        {/* 1. CALL — animated golden ringing badge */}
        <motion.a
          href={telHref(school.phones[0])}
          aria-label="Call school office"
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 450, damping: 22 }}
          className="group relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl bg-white/[0.06] px-1.5 py-2 text-center text-white ring-1 ring-white/10 transition-colors hover:bg-white/[0.12] active:bg-white/15"
        >
          <span className="relative grid size-7 place-items-center rounded-xl bg-gradient-to-b from-sunrise-300/30 to-sunrise-500/20 text-sunrise-200 ring-1 ring-sunrise-300/45 shadow-[0_0_16px_-4px_rgba(255,202,58,0.65)]">
            <span aria-hidden className="animate-ping-soft absolute inset-0 rounded-xl bg-sunrise-300/30" />
            <Phone aria-hidden className="animate-phone-ring relative size-3.5" strokeWidth={2.2} />
          </span>
          <span className="mt-0.5 text-[11.5px] font-bold leading-none tracking-tight text-white">Call</span>
          <span className="text-[9.5px] font-medium leading-none text-white/60">Office</span>
        </motion.a>

        {/* 2. WHATSAPP — solid emerald badge with live online pulse dot */}
        <motion.a
          href={wa}
          aria-label="Chat on WhatsApp"
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 450, damping: 22 }}
          {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#25D366]/14 px-1.5 py-2 text-center text-white ring-1 ring-[#25D366]/35 transition-colors hover:bg-[#25D366]/24 active:bg-[#25D366]/30"
        >
          <span className="relative grid size-7 place-items-center rounded-xl bg-[#25D366] text-white shadow-[0_4px_14px_-2px_rgba(37,211,102,0.7)]">
            <WhatsAppIcon className="size-4" />
            <span aria-hidden className="absolute -top-0.5 -right-0.5 flex size-2.5">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-[#86efac]" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#4ade80] ring-2 ring-[#0b1f48]" />
            </span>
          </span>
          <span className="mt-0.5 text-[11.5px] font-bold leading-none tracking-tight text-white">WhatsApp</span>
          <span className="text-[9.5px] font-medium leading-none text-[#86efac]">Chat now</span>
        </motion.a>

        {/* 3. BOOK VISIT — elevated gleaming metallic-gold focal action */}
        <motion.div whileTap={{ scale: 0.94 }} transition={{ type: "spring", stiffness: 450, damping: 22 }} className="flex">
          <Link
            href="/admissions#enquiry"
            className="group relative flex min-h-[56px] w-full items-center justify-center gap-2 overflow-hidden rounded-2xl px-3 py-2 text-ocean-950 shadow-[0_10px_28px_-4px_rgba(255,194,52,0.88),inset_0_1px_0_rgba(255,255,255,0.78)] ring-1 ring-sunrise-200"
            style={{
              background: "linear-gradient(180deg, #ffe78d 0%, #ffc837 58%, #eba215 100%)",
            }}
          >
            {/* Periodic diagonal sheen sweep */}
            <span
              aria-hidden
              className="animate-cta-sheen pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, transparent 28%, rgba(255,255,255,0.65) 50%, transparent 72%)",
              }}
            />

            <span className="relative grid size-7 shrink-0 place-items-center rounded-xl bg-ocean-950 text-sunrise-300 shadow-[0_4px_10px_-3px_rgba(10,24,56,0.55)]">
              <CalendarCheck aria-hidden className="size-3.5" strokeWidth={2.3} />
            </span>
            <span className="relative flex flex-col items-start text-left leading-tight">
              <span className="flex items-center gap-0.5 text-[12.5px] font-extrabold tracking-tight whitespace-nowrap text-ocean-950">
                Book Visit
                <ChevronRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.5} />
              </span>
              <span className="text-[9.5px] font-bold tracking-wide text-ocean-900/80 uppercase">Free Tour</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </motion.nav>
  );
}
