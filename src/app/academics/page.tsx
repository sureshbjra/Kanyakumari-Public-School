import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { academics } from "@/data/school";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { Tbc } from "@/components/ui/tbc";
import { AcademicsPreview, AdmissionCTA } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Academics: ICSE & ISC Curriculum, Nursery to Grade 12",
  description: "ICSE up to Grade 10 and ISC for Grades 11–12 (CISCE) at Kanyakumari Public School. Early years, primary, middle school and senior secondary in English medium.",
  alternates: { canonical: canon("/academics") },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero photo="blackboard" crumb="Academics" eyebrow="CISCE · English medium" title="Learning that lasts a lifetime" highlight="lifetime" text={academics.intro} />

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="School levels" title={<>Five stages, <span className="text-gradient-sun">one journey</span></>} />
          <Stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {academics.levels.map((l, i) => (
              <StaggerItem key={l.id} className={`rounded-[1.75rem] p-7 ring-1 transition hover:-translate-y-1 hover:shadow-xl ${i === 3 || i === 4 ? "bg-gradient-to-br from-ocean-900 to-ocean-700 text-white ring-ocean-700" : "bg-white ring-ocean-100"}`}>
                <p className={`text-xs font-bold tracking-widest uppercase ${i >= 3 ? "text-sunrise-300" : "text-sunrise-600"}`}>{l.grades}</p>
                <h3 className={`mt-1 text-2xl font-bold ${i >= 3 ? "text-white" : ""}`}>
                  {l.label}
                  <Tbc show={"tbc" in l && !!l.tbc} />
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {l.points.map((p) => (
                    <li key={p} className={`flex gap-2.5 text-sm ${i >= 3 ? "text-ocean-100" : "text-slate-600"}`}>
                      <CheckCircle2 className={`mt-0.5 size-4 shrink-0 ${i >= 3 ? "text-sunrise-300" : "text-ocean-500"}`} /> {p}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <AcademicsPreview />

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Teaching approach" title={<>How we <span className="text-gradient-sun">teach</span></>} />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {academics.approach.map((a) => (
              <StaggerItem key={a.title} className="glass rounded-3xl p-6">
                <Lightbulb className="size-8 text-sunrise-500" />
                <h3 className="mt-3 text-lg font-bold">{a.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{a.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
