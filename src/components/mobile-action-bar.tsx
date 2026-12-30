"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

/** Sticky contact bar on phones: call, WhatsApp and a campus visit. */
export function MobileActionBar() {
  const wa = whatsappHref();
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ocean-950/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch divide-x divide-white/10">
        <a href={telHref(school.mobile)} className="flex flex-1 items-center justify-center gap-2 py-3.5 text-[13px] font-medium text-white">
          <Phone className="size-4 text-sunrise-300" /> Call
        </a>
        <a
          href={wa}
          {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-[13px] font-medium text-white"
        >
          <WhatsAppIcon className="size-4 text-sunrise-300" /> WhatsApp
        </a>
        <Link href="/admissions#enquiry" className="flex flex-[1.3] items-center justify-center bg-sunrise-400 py-3.5 text-[13px] font-semibold text-ocean-950">
          Book a visit
        </Link>
      </div>
    </motion.div>
  );
}
