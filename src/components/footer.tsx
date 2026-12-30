import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, school, telHref } from "@/data/school";
import { Crest, FacebookIcon } from "./ui/icons";
import { Tbc } from "./ui/tbc";
import { Waves } from "./waves";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 overflow-hidden bg-ocean-950 pb-28 text-ocean-100 md:pb-10">
      <Waves className="absolute inset-x-0 top-0 h-16 w-full -translate-y-px rotate-180 text-white" />
      <div className="blob -left-24 top-20 size-72 bg-ocean-600/30" />
      <div className="blob -right-20 bottom-0 size-72 bg-sunrise-500/20" />
      <div className="container-x relative grid gap-10 pt-28 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <Crest className="size-12" />
            <span className="font-heading text-lg font-bold leading-tight text-white">
              Kanyakumari
              <br />
              Public School
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-ocean-200">
            {school.board} · {school.classes} · {school.medium}. Serving Kanyakumari since {school.founded}.
          </p>
          <a
            href={school.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
          >
            <FacebookIcon className="size-4" /> {school.alias} on Facebook
          </a>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-sunrise-300">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sunrise-400" />
              <span>
                {school.address.street}, {school.address.city}, {school.address.state} {school.address.pincode}
              </span>
            </li>
            {school.phones.map((p) => (
              <li key={p}>
                <a href={telHref(p)} className="flex gap-3 transition hover:text-sunrise-300">
                  <Phone className="size-4 shrink-0 text-sunrise-400" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${school.email.value}`} className="flex gap-3 break-all transition hover:text-sunrise-300">
                <Mail className="size-4 shrink-0 text-sunrise-400" /> {school.email.value}
                <Tbc show={school.email.tbc} />
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="size-4 shrink-0 text-sunrise-400" /> {school.officeHours}
            </li>
          </ul>
        </div>

        <div className="glass-dark rounded-3xl p-6">
          <h3 className="font-heading text-lg font-semibold text-white">Admissions {school.admissionsYear}</h3>
          <p className="mt-2 text-sm text-ocean-200">Visit us or send an enquiry and our office will call you back.</p>
          <Link
            href="/admissions#enquiry"
            className="mt-5 inline-flex rounded-full bg-gradient-to-r from-sunrise-500 to-sunrise-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:shadow-lg"
          >
            Enquire now
          </Link>
        </div>
      </div>
      <div className="container-x relative mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ocean-300 sm:flex-row">
        <p>© {year} {school.name}, Kanyakumari. All rights reserved.</p>
        <p>Representative photos from Unsplash.</p>
        <p lang="ta" className="font-tamil">கல்வியே அழியாச் செல்வம்</p>
      </div>
    </footer>
  );
}
