import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { school, telHref } from "@/data/school";
import { EnquiryForm } from "./enquiry-form";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { Tbc } from "./ui/tbc";
import { FacebookIcon } from "./ui/icons";

export function ContactBlock({ heading = true }: { heading?: boolean }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&output=embed`;
  const items = [
    {
      icon: MapPin,
      label: "Visit us",
      body: `${school.address.street}, ${school.address.city}, ${school.address.state} ${school.address.pincode}`,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`,
    },
    { icon: Phone, label: "Call the office", body: school.phones.join("  ·  "), href: telHref(school.phones[0]) },
    { icon: Mail, label: "Email", body: school.email.value, href: `mailto:${school.email.value}`, tbc: school.email.tbc },
    { icon: Clock, label: "Office hours", body: school.officeHours },
  ];
  return (
    <section className="relative py-24">
      <div className="blob top-20 -left-20 size-80 bg-ocean-100" />
      <div className="container-x relative">
        {heading && (
          <SectionHeading
            eyebrow="Contact & location"
            title={<>We&apos;d love to <span className="text-gradient-sun">meet you</span></>}
            text="Visit the campus in Kottaram East, call the office, or send an enquiry. We reply on working days."
          />
        )}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map(({ icon: Icon, label, body, href, tbc }) => {
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sunrise-400 to-sunrise-600 text-white transition-transform group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">{label}</span>
                      <span className="mt-0.5 block text-sm font-medium break-words text-ocean-950">
                        {body}
                        <Tbc show={tbc} />
                      </span>
                    </span>
                  </>
                );
                const cls = "group flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-lg";
                return href ? (
                  <a key={label} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {inner}
                  </a>
                ) : (
                  <div key={label} className={cls}>{inner}</div>
                );
              })}
            </div>
            <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-ocean-100">
              <iframe
                title={`Map to ${school.name}`}
                src={mapSrc}
                className="h-72 w-full border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={school.facebook.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-ocean-700 hover:text-ocean-900">
              <FacebookIcon className="size-5" /> Follow {school.facebook.label} on Facebook
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
