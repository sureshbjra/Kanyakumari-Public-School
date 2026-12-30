"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardList, Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

export function MobileActionBar() {
  const wa = whatsappHref();
  const items = [
    { href: telHref(school.phones[0]), label: "Call", icon: <Phone className="size-5" />, cls: "text-ocean-800" },
    { href: wa, label: "WhatsApp", icon: <WhatsAppIcon className="size-5" />, cls: "text-emerald-600" },
  ];
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 26 }}
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="glass flex items-center gap-1.5 rounded-2xl p-1.5">
        {items.map((it) => (
          <motion.a
            key={it.label}
            whileTap={{ scale: 0.92 }}
            href={it.href}
            {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-semibold ${it.cls}`}
          >
            {it.icon}
            {it.label}
          </motion.a>
        ))}
        <motion.div whileTap={{ scale: 0.95 }} className="flex-[1.4]">
          <Link
            href="/admissions#enquiry"
            className="flex h-full flex-col items-center gap-0.5 rounded-xl bg-gradient-to-r from-sunrise-500 to-sunrise-600 py-2 text-[11px] font-semibold text-white shadow-lg"
          >
            <ClipboardList className="size-5" />
            Enquire
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
