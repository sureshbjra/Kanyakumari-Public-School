import Link from "next/link";
import { Phone } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { WhatsAppIcon } from "./ui/icons";

/** Sticky contact bar on phones: call, WhatsApp and a campus visit. */
export function MobileActionBar() {
  const wa = whatsappHref();
  return (
    <div
      className="nav-solid fixed inset-x-0 bottom-0 z-40 border-t border-sunrise-400/25 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch divide-x divide-white/10">
        <a href={telHref(school.mobile)} className="flex flex-1 items-center justify-center gap-2 min-h-[52px] py-3.5 text-[14px] font-medium text-white active:bg-white/10">
          <Phone className="size-4 text-sunrise-300" /> Call
        </a>
        <a
          href={wa}
          {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex flex-1 items-center justify-center gap-2 min-h-[52px] py-3.5 text-[14px] font-medium text-white active:bg-white/10"
        >
          <WhatsAppIcon className="size-4 text-sunrise-300" /> WhatsApp
        </a>
        <Link href="/admissions#enquiry" className="flex min-h-[52px] flex-[1.3] items-center justify-center bg-gradient-to-r from-sunrise-300 to-sunrise-400 py-3.5 text-[14px] font-semibold text-ocean-950 active:brightness-95">
          Book a visit
        </Link>
      </div>
    </div>
  );
}
