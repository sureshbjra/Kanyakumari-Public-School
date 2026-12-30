"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Award, Bus, Dumbbell, FlaskConical, Laptop, Library, Palette, School, ShieldCheck,
} from "lucide-react";
import { academics, about, events, facilities, notices, school, type FacilityIcon } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "../ui/reveal";
import { SpotlightCard } from "../ui/spotlight-card";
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

/* ── About: large parallax photo, floating glass badge, and story ───────── */
export function AboutSummary() {
  return (
    <section id="intro" className="relative overflow-hidden bg-ivory py-16 sm:py-24 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-3xl shadow-[0_30px_70px_-32px_rgba(10,24,56,0.45)]">
            <Photo name="classroom" sizes="(max-width:1024px) 100vw, 50vw" className="parallax-view aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]" />
          </div>

          <div className="parallax-float-card absolute -right-3 -bottom-10 hidden w-[42%] overflow-hidden rounded-2xl border-[6px] border-ivory shadow-[0_28px_56px_-24px_rgba(11,21,40,0.5)] sm:block lg:-right-10">
            <Photo name="writing-practice" sizes="20vw" className="aspect-[4/5] w-full" />
          </div>

          {/* Floating glassmorphic heritage badge */}
          <div className="parallax-float-card glass-panel absolute top-6 left-4 rounded-2xl px-5 py-4 sm:-left-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-sunrise-100 text-sunrise-700">
                <Award aria-hidden className="size-5" />
              </span>
              <div>
                <p className="font-heading text-2xl leading-none text-ocean-950">45+ yrs</p>
                <p className="mt-1 text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">Of excellence</p>
              </div>
            </div>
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
            <dl className="glass-panel mt-10 grid grid-cols-2 rounded-2xl p-2">
              {about.milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={cn(
                    "rounded-xl p-4 transition-colors duration-300 hover:bg-ocean-50/70 sm:p-5",
                    i % 2 === 1 && "border-l border-ocean-100",
                    i >= 2 && "border-t border-ocean-100",
                  )}
                >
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

/* ── Academics: glassmorphic pill tabs, photo and text ──────────────────── */
export function AcademicsPreview() {
  const [tab, setTab] = React.useState(academics.levels[0].id);
  const level = academics.levels.find((l) => l.id === tab)!;
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Academics" title={<>ICSE and ISC, <span className="text-gradient-sun">step by step</span></>} text={academics.intro} />
        <div className="mx-auto mt-14 max-w-5xl">
          <div
            role="tablist"
            aria-label="School levels"
            className="glass-panel mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]"
          >
            {academics.levels.map((l) => {
              const active = tab === l.id;
              return (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(l.id)}
                  className={cn(
                    "relative rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 active:scale-[0.97]",
                    active ? "text-white" : "text-slate-600 hover:text-ocean-950",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="acad-tab-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-ocean-950 to-royal-600 shadow-[0_8px_22px_-8px_rgba(28,67,180,0.7)]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.42, ease }}
              className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-14"
            >
              <SpotlightCard maxTilt={3} className="overflow-hidden rounded-3xl shadow-[0_26px_60px_-28px_rgba(16,38,94,0.42)]">
                <Photo name={level.photo} sizes="(max-width:768px) 100vw, 45vw" className="aspect-[4/3] w-full" />
              </SpotlightCard>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">{level.grades}</p>
                <h3 className="mt-3 text-3xl font-normal sm:text-4xl">
                  {level.label}
                  <Tbc show={"tbc" in level && !!level.tbc} />
                </h3>
                <ul className="mt-6 border-t border-ocean-100">
                  {level.points.map((p, idx) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * idx, duration: 0.35, ease }}
                      className="flex items-start gap-3 border-b border-ocean-100 py-3.5 text-[15.5px] text-slate-700"
                    >
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sunrise-500" />
                      <span>{p}</span>
                    </motion.li>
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

/* ── Facilities: interactive bento of glass-captioned photo tiles ───────── */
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
        <Stagger className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[265px] lg:grid-cols-4">
          {tiles.map((f, i) => {
            const Icon = facilityIcons[f.icon];
            const big = i === 0;
            return (
              <StaggerItem key={f.title} className={cn(big && "sm:col-span-2 sm:row-span-2")}>
                <SpotlightCard maxTilt={2.5} glowRgb="255, 224, 140" className="size-full overflow-hidden rounded-3xl">
                  <Link
                    href="/facilities"
                    className="group relative block size-full overflow-hidden rounded-3xl bg-ocean-900 focus-visible:outline-sunrise-500"
                  >
                    {f.photo && (
                      <Photo
                        name={f.photo}
                        sizes={big ? "(max-width:640px) 100vw, 50vw" : "(max-width:640px) 100vw, 25vw"}
                        className="absolute inset-0 size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />
                    )}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/28 to-transparent" />

                    {/* Top corner micro-interaction arrow */}
                    <span
                      aria-hidden
                      className="glass-dark absolute top-4 right-4 z-20 grid size-9 place-items-center rounded-full text-white opacity-80 transition-[transform,opacity,border-color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sunrise-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>

                    {/* Glassmorphic caption overlay — accessible on hover, focus-visible, and touch */}
                    <span className="glass-dark absolute inset-x-3 bottom-3 z-20 block rounded-2xl p-4 sm:inset-x-4 sm:bottom-4 sm:p-5">
                      <span className="flex items-center gap-2.5">
                        <Icon aria-hidden strokeWidth={1.6} className="size-4 text-sunrise-300" />
                        <span className={cn("block font-heading text-white", big ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>
                          {f.title}
                          <Tbc show={f.tbc} />
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-2 block max-w-sm text-[13.5px] leading-relaxed text-white/82",
                          !big &&
                            "max-h-0 overflow-hidden opacity-0 transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100 [@media(hover:none)]:max-h-24 [@media(hover:none)]:opacity-100",
                        )}
                      >
                        {f.text}
                      </span>
                    </span>
                  </Link>
                </SpotlightCard>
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
            <SpotlightCard maxTilt={2} className="group relative overflow-hidden rounded-3xl shadow-[0_28px_64px_-30px_rgba(16,38,94,0.45)]">
              <Photo name={list[0].photo} sizes="(max-width:1024px) 100vw, 58vw" className="aspect-[16/11] w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-transparent to-transparent" />
              <div className="glass-dark absolute right-4 bottom-4 left-4 rounded-2xl p-4 text-white sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-sunrise-300 uppercase">Featured · {list[0].category}</p>
                <p className="mt-1 font-heading text-xl sm:text-2xl">{list[0].title}</p>
              </div>
            </SpotlightCard>
          </Reveal>
          <div className="lg:col-span-5">
            <Stagger as="ol" className="space-y-4">
              {list.map((e) => (
                <StaggerItem as="li" key={e.title}>
                  <div className="glass-panel group rounded-2xl p-5 transition-[transform,border-color,box-shadow] duration-300 hover:translate-x-1 hover:border-sunrise-300/70 hover:shadow-[0_18px_40px_-22px_rgba(16,38,94,0.3)] sm:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[11px] font-semibold tracking-[0.22em] text-sunrise-600 uppercase">{e.category}</p>
                      <p className="text-xs text-slate-500">{e.date}</p>
                    </div>
                    <h3 className="mt-2 text-2xl font-normal text-ocean-950">
                      {e.title}
                      <Tbc show={e.tbc} />
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{e.text}</p>
                  </div>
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
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <SectionHeading
          center={false}
          eyebrow="Notice board"
          title={<>For parents and <span className="text-gradient-sun">students</span></>}
          text="The latest notices from the school office."
        />
        <Stagger as="ul" className="glass-panel rounded-3xl p-2 sm:p-4">
          {notices.map((n, i) => (
            <StaggerItem
              as="li"
              key={n.title}
              className={cn(
                "group grid grid-cols-[7.5rem_1fr] items-center gap-4 rounded-2xl px-4 py-4 transition-[background-color,transform] duration-300 hover:translate-x-1 hover:bg-ocean-50/80 sm:grid-cols-[8.5rem_1fr_auto] sm:px-5 sm:py-5",
                i > 0 && "border-t border-ocean-100/80",
              )}
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-sunrise-600 uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-sunrise-500 transition-transform duration-300 group-hover:scale-125" />
                {n.tag}
              </span>
              <span className="text-[16px] text-ocean-950">
                {n.title}
                <Tbc show={n.tbc} />
              </span>
              <span className="col-start-2 rounded-full bg-ocean-50 px-3 py-1 text-xs font-medium text-slate-600 sm:col-start-auto">
                {n.date}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ── Admissions call to action: parallax full-bleed banner ──────────────── */
export function AdmissionCTA() {
  return (
    <section className="grain surface-royal relative isolate overflow-hidden py-24 text-white sm:py-36">
      <Photo name="students-waving" alt="" sizes="100vw" className="parallax-cta absolute inset-0 -z-10 size-full opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950 via-ocean-950/85 to-[#10265e]/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/40 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sunrise-500 via-sunrise-200 to-sunrise-500" />

      <div className="container-x">
        <Reveal className="max-w-2xl text-shadow-hero">
          <p className="glass-gold inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase">
            <span className="relative flex size-2">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-sunrise-300" />
              <span className="relative inline-flex size-2 rounded-full bg-sunrise-400" />
            </span>
            Admissions {school.admissionsYear}
          </p>
          <h2 className="mt-6 text-[2.1rem] leading-[1.1] font-normal text-white min-[400px]:text-[2.4rem] sm:text-6xl">
            Come and see the school <em className="kinetic-shimmer font-normal italic">for yourself</em>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-[17px]">
            Walk the campus, meet our teachers and ask every question you have. Admissions are open from Nursery to Grade 12.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {["ICSE & ISC Board", "Nursery to Grade 12", "Since 1980"].map((chip) => (
              <span key={chip} className="glass-dark rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-white/90">
                {chip}
              </span>
            ))}
          </div>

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
