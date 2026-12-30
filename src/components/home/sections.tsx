"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Bus, Dumbbell, FlaskConical, Laptop, Library, Palette, School, ShieldCheck,
} from "lucide-react";
import { academics, about, events, facilities, notices, school, type FacilityIcon } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "../ui/reveal";
import { ButtonLink } from "../ui/button";
import { Tbc } from "../ui/tbc";
import { GalleryGrid } from "../gallery-grid";
import { Photo } from "../ui/photo";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export const facilityIcons: Record<FacilityIcon, React.ElementType> = {
  class: School,
  lab: FlaskConical,
  computer: Laptop,
  library: Library,
  sports: Dumbbell,
  transport: Bus,
  safety: ShieldCheck,
  arts: Palette,
};

/** Text link with a gold underline that draws on hover. */
export function ViewAllLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-[15px] font-medium transition-colors",
        light ? "text-white" : "text-ocean-950",
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute inset-x-0 -bottom-1 h-px bg-current opacity-25" />
        <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-sunrise-500 transition-transform duration-500 group-hover:scale-x-100" />
      </span>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/* ── About: large photo and text, side by side ───────────────────────────── */
export function AboutSummary() {
  return (
    <section id="intro" className="bg-ivory py-16 sm:py-24 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-2xl">
            <Photo name="classroom" sizes="(max-width:1024px) 100vw, 50vw" className="parallax-view aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]" />
          </div>
          <div className="absolute -right-3 -bottom-10 hidden w-[42%] overflow-hidden rounded-xl border-[6px] border-ivory shadow-[0_24px_48px_-24px_rgba(11,21,40,0.45)] sm:block lg:-right-10">
            <Photo name="writing-practice" sizes="20vw" className="aspect-[4/5] w-full" />
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeading
            center={false}
            eyebrow="About the school"
            title={<>A school that has grown <span className="text-gradient-sun">with Kanyakumari</span></>}
          />
          <Reveal delay={0.1} className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-600">
            {about.story.slice(0, 2).map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 border-t border-ocean-200/70">
              {about.milestones.map((m, i) => (
                <div key={m.year} className={cn("border-b border-ocean-200/70 py-5", i % 2 === 1 && "border-l pl-5")}>
                  <dt className="font-heading text-2xl text-ocean-950">{m.year}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">{m.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <ViewAllLink href="/about">Read our story</ViewAllLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Academics: underline tabs, photo and text ──────────────────────────── */
export function AcademicsPreview() {
  const [tab, setTab] = React.useState(academics.levels[0].id);
  const level = academics.levels.find((l) => l.id === tab)!;
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Academics" title={<>ICSE and ISC, <span className="text-gradient-sun">step by step</span></>} text={academics.intro} />
        <div className="mx-auto mt-14 max-w-5xl">
          <div role="tablist" aria-label="School levels" className="flex gap-6 overflow-x-auto border-b border-ocean-100 [scrollbar-width:none] sm:justify-center sm:gap-10">
            {academics.levels.map((l) => (
              <button
                key={l.id}
                role="tab"
                aria-selected={tab === l.id}
                onClick={() => setTab(l.id)}
                className={cn(
                  "relative pb-4 text-[15px] font-medium whitespace-nowrap transition-colors duration-300",
                  tab === l.id ? "text-ocean-950" : "text-slate-500 hover:text-ocean-900",
                )}
              >
                {l.label}
                {tab === l.id && (
                  <motion.span layoutId="acad-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-sunrise-500" transition={{ duration: 0.5, ease }} />
                )}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease }}
              className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-14"
            >
              <div className="overflow-hidden rounded-2xl">
                <Photo name={level.photo} sizes="(max-width:768px) 100vw, 45vw" className="aspect-[4/3] w-full" />
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">{level.grades}</p>
                <h3 className="mt-3 text-3xl font-normal sm:text-4xl">
                  {level.label}
                  <Tbc show={"tbc" in level && !!level.tbc} />
                </h3>
                <ul className="mt-6 border-t border-ocean-100">
                  {level.points.map((p) => (
                    <li key={p} className="border-b border-ocean-100 py-3.5 text-[15.5px] text-slate-700">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ViewAllLink href="/academics">Explore academics</ViewAllLink>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ── Facilities: refined bento of photo tiles ───────────────────────────── */
export function FacilitiesPreview() {
  const tiles = facilities.filter((f) => f.photo).slice(0, 5);
  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading center={false} eyebrow="Campus & facilities" title={<>Spaces made for <span className="text-gradient-sun">learning</span></>} />
          <Reveal>
            <ViewAllLink href="/facilities">All facilities</ViewAllLink>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4">
          {tiles.map((f, i) => {
            const Icon = facilityIcons[f.icon];
            const big = i === 0;
            return (
              <StaggerItem key={f.title} className={cn(big && "sm:col-span-2 sm:row-span-2")}>
                <Link
                  href="/facilities"
                  className="group relative block size-full overflow-hidden rounded-2xl bg-ocean-900"
                >
                  {f.photo && (
                    <Photo
                      name={f.photo}
                      sizes={big ? "(max-width:640px) 100vw, 50vw" : "(max-width:640px) 100vw, 25vw"}
                      className="absolute inset-0 size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  )}
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/25 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <Icon aria-hidden strokeWidth={1.4} className="size-5 text-sunrise-300" />
                    <span className={cn("mt-3 block font-heading text-white", big ? "text-3xl" : "text-xl")}>
                      {f.title}
                      <Tbc show={f.tbc} />
                    </span>
                    <span
                      className={cn(
                        "mt-1.5 block max-w-sm text-sm leading-relaxed text-white/75",
                        !big && "max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100",
                      )}
                    >
                      {f.text}
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ── Life at school: lead photo, events list, gallery ───────────────────── */
export function EventsAndGallery() {
  const list = events.slice(0, 3);
  return (
    <section className="bg-ivory py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Life at school"
          title={<>Days worth <span className="text-gradient-sun">remembering</span></>}
          text="Annual Day, Sports Day, exhibitions and the everyday moments in between."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl">
              <Photo name={list[0].photo} sizes="(max-width:1024px) 100vw, 58vw" className="aspect-[16/11] w-full" />
            </div>
          </Reveal>
          <div className="lg:col-span-5">
          <Stagger as="ol" className="border-t border-ocean-200/70">
            {list.map((e) => (
              <StaggerItem as="li" key={e.title} className="border-b border-ocean-200/70 py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">{e.category}</p>
                  <p className="text-xs text-slate-500">{e.date}</p>
                </div>
                <h3 className="mt-2 text-2xl font-normal">
                  {e.title}
                  <Tbc show={e.tbc} />
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{e.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="pt-8">
            <ViewAllLink href="/news-events">News & events</ViewAllLink>
          </Reveal>
          </div>
        </div>
        <div className="mt-20">
          <GalleryGrid limit={8} showFilters={false} />
        </div>
        <Reveal className="mt-10 flex justify-center">
          <ButtonLink href="/gallery" variant="outline">
            View the gallery <ArrowRight />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Notices ─────────────────────────────────────────────────────────────── */
export function NoticeBoard() {
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading
          center={false}
          eyebrow="Notice board"
          title={<>For parents and <span className="text-gradient-sun">students</span></>}
          text="The latest notices from the school office."
        />
        <Stagger as="ul" className="border-t border-ocean-100">
          {notices.map((n) => (
            <StaggerItem as="li" key={n.title} className="group grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-ocean-100 py-5 sm:grid-cols-[8rem_1fr_auto]">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-sunrise-600 uppercase">{n.tag}</span>
              <span className="text-[16px] text-ocean-950">
                {n.title}
                <Tbc show={n.tbc} />
              </span>
              <span className="col-start-2 text-xs text-slate-500 sm:col-start-auto">{n.date}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ── Admissions call to action: full-bleed photo ─────────────────────────── */
export function AdmissionCTA() {
  return (
    <section className="grain surface-royal relative isolate overflow-hidden py-20 text-white sm:py-36">
      <Photo name="students-waving" alt="" sizes="100vw" className="absolute inset-0 -z-10 size-full opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950 via-ocean-950/85 to-[#10265e]/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/40 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sunrise-500 via-sunrise-300 to-sunrise-500" />
      <div className="container-x">
        <Reveal className="max-w-2xl text-shadow-hero">
          <p className="eyebrow text-sunrise-300">Admissions {school.admissionsYear}</p>
          <h2 className="mt-5 text-[2.1rem] leading-[1.1] font-normal text-white min-[400px]:text-[2.4rem] sm:text-6xl">
            Come and see the school <em className="font-normal italic">for yourself</em>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-[17px]">
            Walk the campus, meet our teachers and ask every question you have. Admissions are open from Nursery to Grade 12.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/admissions#enquiry" size="lg">
              Book a Campus Visit <ArrowRight />
            </ButtonLink>
            <ViewAllLink href="/admissions" light>
              How admission works
            </ViewAllLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
