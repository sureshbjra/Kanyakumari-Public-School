import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { Compass, Eye, Quote, Target, Users } from "lucide-react";
import { about, school } from "@/data/school";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Tbc } from "@/components/ui/tbc";
import { AdmissionCTA } from "@/components/home/sections";
import { Journey } from "@/components/home/journey";

export const metadata: Metadata = {
  title: "About Us: History, Vision & Principal's Message",
  description: "The story of Kanyakumari Public School (Kaypeeyes) since 1980: our vision, mission, principal's message and management, in Kottaram East, Kanyakumari.",
  alternates: { canonical: canon("/about") },
};

export default function AboutPage() {
  return (
    <>
      <PageHero photo="classroom" crumb="About" eyebrow="Since 1980" title="Our story, our promise" highlight="promise" text="Over four decades of educating Kanyakumari's children with care, discipline and joy." />

      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading center={false} eyebrow="Our history" title={<>From one promise to <span className="text-gradient-sun">generations</span></>} />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              {about.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ol className="relative space-y-6 border-l-2 border-dashed border-sunrise-300 pl-8">
              {about.milestones.map((m) => (
                <li key={m.year} className="relative">
                  <span className="absolute top-1 -left-[2.65rem] grid size-6 place-items-center rounded-full bg-sunrise-500 ring-4 ring-sunrise-100" />
                  <p className="font-heading text-2xl font-extrabold text-ocean-900">{m.year}</p>
                  <p className="text-slate-600">{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-gradient-to-b from-ocean-50/80 to-white py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-gradient-to-br from-ocean-900 to-ocean-700 p-8 text-white sm:p-10">
            <Eye className="size-10 text-sunrise-300" />
            <h2 className="mt-4 text-3xl font-bold text-white">Our vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-ocean-100">{about.vision}</p>
          </Reveal>
          <Reveal delay={0.1} className="glass rounded-[2rem] p-8 sm:p-10">
            <Target className="size-10 text-sunrise-500" />
            <h2 className="mt-4 text-3xl font-bold">Our mission</h2>
            <ul className="mt-4 space-y-3">
              {about.mission.map((m) => (
                <li key={m} className="flex gap-3 text-slate-700">
                  <Compass className="mt-0.5 size-5 shrink-0 text-ocean-500" /> {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <Reveal className="glass relative mx-auto max-w-4xl overflow-hidden rounded-[2.25rem] p-8 sm:p-12">
            <div className="blob -top-16 -right-16 size-64 bg-sunrise-200" />
            <Quote className="relative size-12 text-sunrise-400" />
            <h2 className="relative mt-4 text-3xl font-bold">
              Principal&apos;s message
              <Tbc show={about.principalMessage.tbc} />
            </h2>
            <div className="relative mt-5 space-y-4 text-lg leading-relaxed text-slate-700">
              {about.principalMessage.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="relative mt-8 flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-ocean-700 to-ocean-500 font-heading text-lg font-bold text-white">
                {school.principal.value.replace(/^(Mrs?|Ms|Dr)\.?\s*/, "").split(" ").map((s) => s[0]).join("")}
              </span>
              <div>
                <p className="font-heading font-bold text-ocean-950">
                  {school.principal.value}
                  <Tbc show={school.principal.tbc} />
                </p>
                <p className="text-sm text-slate-500">Principal, {school.name}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <SectionHeading eyebrow="Management" title="Guided by a caring management" />
          <Stagger className="mx-auto mt-10 max-w-3xl">
            <StaggerItem className="flex items-start gap-4 rounded-3xl bg-white p-6 ring-1 ring-ocean-100">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ocean-50 text-ocean-700"><Users className="size-6" /></span>
              <p className="text-slate-600">
                {about.management.value} will appear here.
                <Tbc show={about.management.tbc} />
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <Journey />
      <AdmissionCTA />
    </>
  );
}
