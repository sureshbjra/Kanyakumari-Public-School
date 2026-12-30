import { school, telHref } from "@/data/school";
import { EnquiryForm } from "./enquiry-form";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { Tbc } from "./ui/tbc";

export function ContactBlock({ heading = true }: { heading?: boolean }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`;
  const rows: { label: string; body: React.ReactNode }[] = [
    {
      label: "Address",
      body: (
        <a href={mapLink} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-sunrise-600">
          {school.address.street}, {school.address.city}, {school.address.state} {school.address.pincode}
        </a>
      ),
    },
    {
      label: "Phone",
      body: (
        <span className="flex flex-wrap gap-x-4">
          {school.phones.map((p) => (
            <a key={p} href={telHref(p)} className="transition-colors hover:text-sunrise-600">
              {p}
            </a>
          ))}
        </span>
      ),
    },
    {
      label: "Email",
      body: (
        <a href={`mailto:${school.email.value}`} className="break-all transition-colors hover:text-sunrise-600">
          {school.email.value}
          <Tbc show={school.email.tbc} />
        </a>
      ),
    },
    { label: "Office hours", body: school.officeHours },
  ];
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        {heading && (
          <SectionHeading
            eyebrow="Contact & location"
            title={<>Plan your <span className="text-gradient-sun">visit</span></>}
            text="Call the office, send an enquiry, or drop in at our campus in Kottaram East. We reply on working days."
          />
        )}
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <dl className="border-t border-ocean-100">
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-ocean-100 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-[11px] font-semibold tracking-[0.2em] text-sunrise-600 uppercase sm:pt-1">{r.label}</dt>
                  <dd className="text-[16px] text-ocean-950">{r.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 overflow-hidden rounded-2xl border border-ocean-100">
              <iframe
                title={`Map to ${school.name}`}
                src={mapSrc}
                className="h-72 w-full border-0 grayscale-[35%] sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
