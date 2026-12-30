import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { about, school } from "@/data/school";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Tbc } from "@/components/ui/tbc";
import { Photo } from "@/components/ui/photo";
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
      <PageHero photo="classroom" crumb="About" eyebrow="Since 1980" title="Our story, our promise" highlight="promise" text="More than four decades of teaching Kanyakumari's children with care, discipline and joy." />

      {/* History: text and milestones */}
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading center={false} eyebrow="Our history" title={<>From one promise to <span className="text-gradient-sun">generations</span></>} />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[17px] leading-relaxed text-slate-600">
              {about.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pt-24">
            <ol className="border-t border-ocean-100">
              {about.milestones.map((m) => (
                <li key={m.year} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-ocean-100 py-5 sm:grid-cols-[6rem_1fr] sm:py-6">
                  <p className="font-heading text-2xl text-ocean-950">{m.year}</p>
                  <p className="pt-1 leading-relaxed text-slate-600">{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission: photo and text */}
      <section className="bg-ivory py-16 sm:py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="overflow-hidden rounded-2xl">
            <Photo name="students-waving" sizes="(max-width:1024px) 100vw, 50vw" className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]" />
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">Our vision</p>
              <p className="mt-5 font-heading text-[1.9rem] leading-snug text-ocean-950 sm:text-[2.3rem]">{about.vision}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-14">
              <p className="eyebrow">Our mission</p>
              <ul className="mt-6 border-t border-ocean-200/70">
                {about.mission.map((m, i) => (
                  <li key={m} className="flex gap-5 border-b border-ocean-200/70 py-4 text-[16px] text-slate-700">
                    <span className="font-heading text-sunrise-600">{String(i + 1).padStart(2, "0")}</span>
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principal's message */}
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">
              Principal&apos;s message
              <Tbc show={about.principalMessage.tbc} />
            </p>
            <span aria-hidden className="mt-8 block font-heading text-7xl leading-none text-sunrise-400">&ldquo;</span>
            <div className="mt-2 space-y-5 font-heading text-[1.35rem] leading-relaxed text-ocean-950 sm:text-[1.6rem]">
              {about.principalMessage.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <div className="mt-10">
              <p className="font-medium text-ocean-950">
                {school.principal.value}
                <Tbc show={school.principal.tbc} />
              </p>
              <p className="mt-1 text-sm text-slate-500">Principal, {school.name}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ocean-100 bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Management" title="Guided by a caring management" />
          <Stagger className="mx-auto mt-8 max-w-2xl text-center">
            <StaggerItem>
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
