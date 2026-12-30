import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nav, school, telHref } from "@/data/school";
import { Crest, FacebookIcon } from "./ui/icons";
import { Tbc } from "./ui/tbc";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain surface-royal relative overflow-hidden pb-24 text-white/75 md:pb-10">
      <div className="container-x relative pt-20 sm:pt-24">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-sunrise-300">Admissions {school.admissionsYear}</p>
            <p className="mt-5 font-heading text-[1.85rem] leading-tight text-white min-[400px]:text-[2rem] sm:text-[2.75rem]">
              The best way to know a school is to <em className="font-normal italic">visit it.</em>
            </p>
          </div>
          <Link
            href="/admissions#enquiry"
            className="group inline-flex h-12 items-center gap-2.5 self-start rounded-full bg-sunrise-400 px-7 text-[15px] font-medium text-ocean-950 transition-colors hover:bg-sunrise-300 lg:self-auto"
          >
            Book a Campus Visit <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Crest className="size-11" />
              <span className="font-heading text-lg leading-tight text-white">
                Kanyakumari
                <br />
                Public School
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              {school.board}, {school.classes}, English medium. Known to many as {school.alias}. Serving Kanyakumari since {school.founded}.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-white uppercase">Explore</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-white uppercase">Visit</h3>
            <address className="mt-5 text-sm leading-relaxed not-italic">
              {school.address.street}
              <br />
              {school.address.city}, {school.address.state} {school.address.pincode}
            </address>
            <p className="mt-4 text-sm">{school.officeHours}</p>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-white uppercase">Contact</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {school.phones.map((p) => (
                <li key={p}>
                  <a href={telHref(p)} className="transition-colors hover:text-white">
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${school.email.value}`} className="break-all transition-colors hover:text-white">
                  {school.email.value}
                  <Tbc show={school.email.tbc} />
                </a>
              </li>
              <li>
                <a
                  href={school.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <FacebookIcon className="size-4" /> Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>© {year} {school.name}, Kanyakumari. All rights reserved.</p>
          <p>Representative photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
