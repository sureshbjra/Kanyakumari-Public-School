import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { Check, Phone } from "lucide-react";
import { admissions, school, telHref } from "@/data/school";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Tbc } from "@/components/ui/tbc";
import { AdmissionTimeline } from "@/components/admission-timeline";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Admissions 2027–28: How to Apply, Eligibility & Documents",
  description: "Admissions open 2027–28 at Kanyakumari Public School, ICSE & ISC, Nursery to Grade 12. Steps to apply, eligibility, documents and the online enquiry form.",
  alternates: { canonical: canon("/admissions") },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero photo="students-waving" crumb="Admissions" eyebrow={`Admissions open ${school.admissionsYear}`} title="Begin your child's journey with us" highlight="journey" text="Five clear steps, from your first call to your child's first day." />

      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title={<>Admission in <span className="text-gradient-sun">five steps</span></>} />
          <div className="mt-14">
            <AdmissionTimeline />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24 lg:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Eligibility</p>
            <h2 className="mt-5 text-[2rem] font-normal sm:text-[2.4rem]">Who can apply</h2>
            <dl className="mt-8 border-t border-ocean-200/70">
              {admissions.eligibility.map((e) => (
                <div key={e.grade} className="grid grid-cols-1 gap-1 border-b border-ocean-200/70 py-4 text-[15px] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className="font-medium text-ocean-950">{e.grade}</dt>
                  <dd className="text-slate-600">{e.rule}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Documents</p>
            <h2 className="mt-5 text-[2rem] font-normal sm:text-[2.4rem]">
              What to bring
              <Tbc show={admissions.documentsTbc} />
            </h2>
            <Stagger as="ul" className="mt-8 border-t border-ocean-200/70">
              {admissions.documents.map((d) => (
                <StaggerItem as="li" key={d} className="flex items-center gap-4 border-b border-ocean-200/70 py-4 text-[15px] text-ocean-950">
                  <Check className="size-4 shrink-0 text-sunrise-600" strokeWidth={2} />
                  {d}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <SectionHeading center={false} eyebrow="Visit or enquire" title={<>Questions? <span className="text-gradient-sun">Talk to us</span></>} text={`The school office is open ${school.officeHours}. Call, or leave your details and we will call you back.`} />
            <Reveal delay={0.1} className="mt-8 border-t border-ocean-100">
              {school.phones.map((p) => (
                <a key={p} href={telHref(p)} className="group flex items-center justify-between border-b border-ocean-100 py-5 font-heading text-xl text-ocean-950">
                  {p}
                  <Phone className="size-4 text-sunrise-600 transition-transform duration-500 group-hover:-rotate-12" />
                </a>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
