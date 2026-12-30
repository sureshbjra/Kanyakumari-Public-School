import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { FileCheck2, GraduationCap, Phone } from "lucide-react";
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
      <PageHero photo="students-waving" crumb="Admissions" eyebrow={`Admissions open ${school.admissionsYear}`} title="Begin your child's journey with us" highlight="journey" text="Five simple steps from your first enquiry to your child's first day at Kanyakumari Public School." />

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title={<>Admission in <span className="text-gradient-sun">five steps</span></>} />
          <div className="mt-14">
            <AdmissionTimeline />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-ocean-50/70 to-white py-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-white p-8 ring-1 ring-ocean-100">
            <GraduationCap className="size-10 text-ocean-600" />
            <h2 className="mt-4 text-2xl font-bold">Eligibility</h2>
            <div className="mt-5 divide-y divide-ocean-100 overflow-hidden rounded-2xl ring-1 ring-ocean-100">
              {admissions.eligibility.map((e) => (
                <div key={e.grade} className="grid grid-cols-[8rem_1fr] gap-4 bg-white px-4 py-3 text-sm transition hover:bg-ocean-50">
                  <span className="font-semibold text-ocean-900">{e.grade}</span>
                  <span className="text-slate-600">{e.rule}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-white p-8 ring-1 ring-ocean-100">
            <FileCheck2 className="size-10 text-sunrise-500" />
            <h2 className="mt-4 text-2xl font-bold">
              Documents to bring
              <Tbc show={admissions.documentsTbc} />
            </h2>
            <Stagger as="ul" className="mt-5 space-y-2.5">
              {admissions.documents.map((d) => (
                <StaggerItem as="li" key={d} className="flex items-center gap-3 rounded-xl bg-sunrise-50 px-4 py-3 text-sm text-ocean-950">
                  <span className="grid size-6 place-items-center rounded-full bg-sunrise-500 text-xs font-bold text-white">✓</span>
                  {d}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading center={false} eyebrow="Enquire" title={<>Have a question? <span className="text-gradient-sun">Ask us</span></>} text={`The school office is open ${school.officeHours}.`} />
            <Reveal delay={0.1} className="mt-6 space-y-3">
              {school.phones.map((p) => (
                <a key={p} href={telHref(p)} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold text-ocean-900 ring-1 ring-ocean-100 transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="grid size-10 place-items-center rounded-xl bg-ocean-800 text-white"><Phone className="size-4" /></span>
                  {p}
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
