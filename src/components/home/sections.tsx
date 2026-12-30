"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Bell, BookOpen, Bus, CalendarDays, Dumbbell, FlaskConical, HeartHandshake, Laptop, Library, MessageSquareQuote, Palette, School, ShieldCheck,
} from "lucide-react";
import { academics, about, events, facilities, notices, school, testimonials, type FacilityIcon } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "../ui/reveal";
import { ButtonLink } from "../ui/button";
import { Tbc } from "../ui/tbc";
import { GalleryGrid } from "../gallery-grid";
import { Photo } from "../ui/photo";
import { Waves } from "../waves";
import { cn } from "@/lib/utils";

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

export function AboutSummary() {
  return (
    <section className="py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative">
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(10,28,61,0.6)]"
          >
            <Photo name="classroom" sizes="(max-width:1024px) 100vw, 50vw" className="aspect-[16/10] w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/40 to-transparent" />
          </motion.div>
          <div className="relative mx-4 -mt-20 overflow-hidden rounded-[2rem] bg-gradient-to-br from-ocean-800/95 to-ocean-600/95 p-8 text-white shadow-xl backdrop-blur sm:mx-8 sm:p-10">
            <div className="blob -top-10 -right-10 size-56 bg-sunrise-400/40" />
            <p className="relative font-heading text-6xl font-extrabold text-sunrise-300 sm:text-7xl">1980</p>
            <p className="relative mt-2 text-lg text-ocean-100">The year our first classroom opened its doors in Kanyakumari.</p>
            <ul className="relative mt-8 space-y-3">
              {about.milestones.map((m, i) => (
                <motion.li
                  key={m.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="grid h-8 min-w-16 place-items-center rounded-full bg-white/15 px-3 text-xs font-bold">{m.year}</span>
                  <span className="text-sm text-ocean-50">{m.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring" }}
            className="glass absolute -right-2 -bottom-6 rounded-2xl px-5 py-3 sm:-right-6"
          >
            <p className="font-heading text-sm font-bold text-ocean-950">Lovingly called</p>
            <p className="text-gradient-sun font-heading text-2xl font-extrabold">&ldquo;{school.alias}&rdquo;</p>
          </motion.div>
        </Reveal>
        <div>
          <SectionHeading
            center={false}
            eyebrow="About us"
            title={<>A school that has grown <span className="text-gradient-sun">with Kanyakumari</span></>}
          />
          <Reveal delay={0.1} className="mt-5 space-y-4 text-lg leading-relaxed text-slate-600">
            {about.story.slice(0, 2).map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-8">
            <ButtonLink href="/about" variant="ocean">
              Our story <ArrowRight />
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AcademicsPreview() {
  const [tab, setTab] = React.useState(academics.levels[0].id);
  const level = academics.levels.find((l) => l.id === tab)!;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sunrise-50/70 to-white py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Academics" title={<>ICSE & ISC, <span className="text-gradient-sun">step by step</span></>} text={academics.intro} />
        <div className="mx-auto mt-12 max-w-4xl">
          <div role="tablist" aria-label="School levels" className="flex gap-1 overflow-x-auto rounded-2xl bg-white p-1.5 ring-1 ring-ocean-100 [scrollbar-width:none]">
            {academics.levels.map((l) => (
              <button
                key={l.id}
                role="tab"
                aria-selected={tab === l.id}
                onClick={() => setTab(l.id)}
                className={cn("relative flex-1 rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors", tab === l.id ? "text-white" : "text-ocean-800 hover:bg-ocean-50")}
              >
                {tab === l.id && <motion.span layoutId="acad-tab" className="absolute inset-0 rounded-xl bg-gradient-to-r from-ocean-800 to-ocean-600" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="glass mt-5 grid items-center gap-6 rounded-[1.75rem] p-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:p-7"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-2xl shadow-lg"
              >
                <Photo name={level.photo} sizes="(max-width:640px) 100vw, 240px" className="aspect-[4/3] w-full sm:aspect-[4/5]" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold">
                  {level.label} <span className="text-base font-medium text-slate-500">· {level.grades}</span>
                  <Tbc show={"tbc" in level && !!level.tbc} />
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {level.points.map((p, i) => (
                    <motion.li key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i }} className="flex gap-3 text-slate-700">
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-sunrise-500" />
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 text-center">
            <ButtonLink href="/academics" variant="outline">
              Explore academics <ArrowRight />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FacilitiesPreview() {
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Facilities" title={<>Spaces that make <span className="text-gradient-sun">learning joyful</span></>} />
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f) => {
            const Icon = facilityIcons[f.icon];
            return (
              <StaggerItem key={f.title}>
                <motion.div whileHover={{ y: -6, rotateX: 4, rotateY: -4 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} className="group h-full overflow-hidden rounded-3xl bg-white ring-1 ring-ocean-100 transition-shadow [transform-style:preserve-3d] hover:shadow-[0_24px_50px_-24px_rgba(19,69,155,0.5)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ocean-700 to-ocean-500">
                    {f.photo ? (
                      <Photo name={f.photo} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="size-full transition-transform duration-700 group-hover:scale-110" />
                    ) : (
                      <Icon aria-hidden className="absolute inset-0 m-auto size-16 text-white/40" />
                    )}
                    <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-xl bg-white/90 text-ocean-700 shadow backdrop-blur transition-colors group-hover:bg-ocean-700 group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold">
                      {f.title}
                      <Tbc show={f.tbc} />
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">{f.text}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <ButtonLink href="/facilities" variant="outline">
            See all facilities <ArrowRight />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function EventsAndGallery() {
  return (
    <section className="bg-gradient-to-b from-white via-ocean-50/60 to-white py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Events & gallery" title={<>Life at <span className="text-gradient-sun">KPS</span></>} text="Annual Day, Sports Day, celebrations and everyday moments on campus." />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <StaggerItem key={e.title}>
              <article className="group h-full overflow-hidden rounded-3xl bg-white ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Photo name={e.photo} sizes="(max-width:768px) 100vw, 33vw" className="size-full transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean-800 shadow backdrop-blur">
                    <CalendarDays className="size-3.5" /> {e.date}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-sunrise-600 uppercase">{e.category}</p>
                  <h3 className="mt-0.5 font-bold">
                    {e.title}
                    <Tbc show={e.tbc} />
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{e.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12">
          <GalleryGrid limit={8} showFilters={false} />
        </div>
        <Reveal className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/gallery" variant="ocean">
            Open the gallery <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/news-events" variant="outline">
            News & events
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    if (testimonials.length < 2) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % testimonials.length), 6000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <section className="py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Parent voices" title={<>What families <span className="text-gradient-sun">tell us</span></>} />
        <Reveal className="mx-auto mt-12 max-w-3xl">
          {testimonials.length > 0 ? (
            <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
              <MessageSquareQuote className="size-10 text-sunrise-400" />
              <AnimatePresence mode="wait">
                <motion.figure key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
                  <blockquote className="mt-4 text-xl leading-relaxed text-ocean-950 sm:text-2xl">&ldquo;{testimonials[i].quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-bold text-ocean-900">{testimonials[i].name}</span>
                    <span className="text-slate-500"> · {testimonials[i].role}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
              <div className="mt-6 flex gap-2">
                {testimonials.map((_, k) => (
                  <button key={k} onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1}`} className={cn("h-2 rounded-full transition-all", k === i ? "w-8 bg-sunrise-500" : "w-2 bg-ocean-200")} />
                ))}
              </div>
            </div>
          ) : (
            <div className="glass relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
              <HeartHandshake className="mx-auto size-12 text-sunrise-500" />
              <p className="mt-4 text-xl leading-relaxed text-ocean-950 sm:text-2xl">
                Generations of Kanyakumari families have studied here. Are you a parent or former student?
              </p>
              <p className="mt-3 text-slate-600">We would love to share your story on this page.</p>
              <div className="mt-6">
                <ButtonLink href="/contact#enquiry" variant="ocean">
                  Share your story
                </ButtonLink>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function NoticeBoard() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="blob top-0 right-10 size-96 bg-sunrise-200/60" />
      <div className="blob bottom-0 left-0 size-80 bg-ocean-200/60" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <SectionHeading center={false} eyebrow="Notice board" title={<>What&apos;s <span className="text-gradient-sun">happening</span></>} text="Important notices for parents and students. Check back often." />
        <Reveal>
          <div className="glass rounded-[2rem] p-3 sm:p-4">
            <div className="flex items-center gap-2 px-3 pt-2 pb-3">
              <span className="relative grid size-9 place-items-center rounded-xl bg-ocean-800 text-white">
                <Bell className="size-4" />
                <span className="absolute -top-1 -right-1 size-2.5 animate-ping rounded-full bg-sunrise-500" />
              </span>
              <span className="font-heading font-bold text-ocean-950">Latest notices</span>
            </div>
            <ul className="space-y-2">
              {notices.map((n, i) => (
                <motion.li
                  key={n.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 rounded-2xl bg-white/80 p-4 transition hover:bg-white hover:shadow"
                >
                  <span className="rounded-lg bg-sunrise-100 px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-sunrise-700 uppercase">{n.tag}</span>
                  <span className="flex-1 text-sm font-medium text-ocean-950">
                    {n.title}
                    <Tbc show={n.tbc} />
                  </span>
                  <span className="hidden text-xs whitespace-nowrap text-slate-500 sm:block">{n.date}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AdmissionCTA() {
  return (
    <section className="px-3 py-12 sm:px-5">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sunrise-500 via-sunrise-600 to-ocean-800 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <motion.div aria-hidden className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-gold-400/50 blur-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6, repeat: Infinity }} />
          <Waves className="absolute inset-x-0 bottom-0 h-16 w-full text-white/10" />
          <p className="relative text-sm font-semibold tracking-[0.2em] text-sunrise-100 uppercase">Admissions open</p>
          <h2 className="relative mx-auto mt-3 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">Give your child a place to rise, in {school.admissionsYear}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">Nursery to Grade 12 · ICSE & ISC · English medium · Kanyakumari</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/admissions#enquiry" size="lg" variant="glass" glow>
              Admission Enquiry <ArrowRight />
            </ButtonLink>
            <ButtonLink href="/admissions" size="lg" variant="ghost" className="text-white hover:bg-white/10">
              How admission works
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ViewAllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-ocean-700 hover:text-ocean-900">
      {children} <ArrowRight className="size-4" />
    </Link>
  );
}
