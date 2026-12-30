import type { Metadata } from "next";
import { canon } from "@/lib/utils";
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

      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="School levels" title={<>Five stages, <span className="text-gradient-sun">one journey</span></>} />
          <Stagger className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {academics.levels.map((l, i) => (
              <StaggerItem key={l.id} className={`group overflow-hidden rounded-2xl border border-ocean-100 p-8 shadow-[0_12px_32px_-20px_rgba(16,38,94,0.35)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-10 ${i === 4 ? "grain surface-royal relative text-white md:col-span-2" : "relative bg-white hover:z-10 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(16,38,94,0.45)]"}`}>
                <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${i === 4 ? "text-sunrise-300" : "text-sunrise-600"}`}>{l.grades}</p>
                <h3 className={`mt-3 text-[1.6rem] font-normal ${i === 4 ? "text-white" : ""}`}>
                  {l.label}
                  <Tbc show={"tbc" in l && !!l.tbc} />
                </h3>
                <ul className="mt-6 space-y-3">
                  {l.points.map((p) => (
                    <li key={p} className={`flex gap-3 text-[15px] leading-relaxed ${i === 4 ? "text-white/75" : "text-slate-600"}`}>
                      <span className={`mt-2.5 h-px w-3 shrink-0 ${i === 4 ? "bg-sunrise-300" : "bg-sunrise-500"}`} /> {p}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <AcademicsPreview />

      <section className="bg-ivory py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Teaching approach" title={<>How we <span className="text-gradient-sun">teach</span></>} />
          <Stagger className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {academics.approach.map((a, i) => (
              <StaggerItem key={a.title} className="border-t border-sunrise-400 pt-6">
                <p className="font-heading text-sm text-sunrise-600">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-[1.35rem] font-normal">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
