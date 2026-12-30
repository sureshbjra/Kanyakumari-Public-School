import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { school } from "@/data/school";
import { basePath } from "@/lib/utils";
import { ButtonLink } from "../ui/button";
import { HeroSceneLazy } from "./hero-scene-lazy";

/** Words of the headline rise one by one; a glowing gold line draws under "excellence". */
const words: { t: string; em?: boolean; line?: boolean; shimmer?: boolean; br?: boolean }[] = [
  { t: "Rooted" },
  { t: "in" },
  { t: "excellence,", em: true, line: true, shimmer: true, br: true },
  { t: "since" },
  { t: "1980.", em: true, shimmer: true },
];

const facts = [
  { k: "Established", v: "1980" },
  { k: "Curriculum", v: "ICSE & ISC" },
  { k: "Classes", v: "Nursery to Grade 12" },
  { k: "Campus", v: "Kottaram, Kanyakumari" },
];

/**
 * Unified 3D Kanyakumari School Hero:
 * - Desktop: Full-bleed custom 3D Kanyakumari school campus & sunrise scene
 *   with mouse depth parallax, crisp text on the twilight left side, and zero
 *   blocking cards covering the campus or monuments.
 * - Mobile: Full uncropped 16:10 framed 3D school showcase card right beneath
 *   the CTAs so the entire school campus, students, Vivekananda Rock Memorial,
 *   and Thiruvalluvar Statue shine clearly with no awkward edge cropping.
 */
export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ocean-950 text-white">
      {/* Desktop full-bleed 3D Kanyakumari school scene */}
      <div aria-hidden className="absolute inset-0 -z-20 hidden lg:block">
        <HeroSceneLazy />
      </div>

      {/* Mobile atmospheric navy-to-gold sky gradient */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 lg:hidden"
        style={{
          background:
            "radial-gradient(85% 55% at 50% 62%, rgba(255, 198, 72, 0.22) 0%, rgba(24, 58, 146, 0.45) 45%, transparent 78%), linear-gradient(175deg, #07122c 0%, #0e2458 55%, #091839 100%)",
        }}
      />

      {/* Gentle left-side scrim on desktop keeps headline crisp while campus stays vivid */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ocean-950/80 via-ocean-950/32 to-transparent lg:block" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ocean-950/90 via-transparent to-ocean-950/35 lg:block" />

      <div className="container-x relative flex flex-1 flex-col justify-center pt-24 pb-24 sm:pt-32 sm:pb-16 lg:justify-end lg:pt-36 lg:pb-12">
        <div className="text-shadow-hero max-w-2xl">
          {/* Glassmorphic admissions status badge */}
          <p className="rise glass-gold inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase">
            <span className="relative flex size-2">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-sunrise-300" />
              <span className="relative inline-flex size-2 rounded-full bg-sunrise-400" />
            </span>
            <span className="hidden sm:inline">Kanyakumari Public School · </span>Admissions {school.admissionsYear}
          </p>

          <h1 className="mt-5 text-[2.45rem] leading-[1.08] font-medium tracking-[-0.02em] text-white min-[400px]:text-[2.85rem] sm:mt-6 sm:text-6xl lg:text-[5rem] xl:text-[5.65rem]">
            {words.map((w, i) => (
              <React.Fragment key={w.t}>
                <span className="kinetic-word">
                  <span style={{ animationDelay: `${0.14 + i * 0.11}s` }}>
                    {w.em ? (
                      <em
                        className={`font-semibold italic ${w.line ? "draw-line" : ""} ${w.shimmer ? "kinetic-shimmer" : ""}`}
                        style={{ animationDelay: `${0.85 + i * 0.12}s` }}
                      >
                        {w.t}
                      </em>
                    ) : (
                      w.t
                    )}
                  </span>
                </span>
                {w.br ? <br /> : " "}
              </React.Fragment>
            ))}
          </h1>

          <p className="rise rise-2 mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/92 sm:mt-6 sm:text-lg lg:text-xl">
            An English-medium ICSE and ISC school for boys and girls, from Nursery to Grade 12. Trusted by Kanyakumari&apos;s
            families for more than four decades.
          </p>

          <div className="rise rise-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
            <ButtonLink href="/admissions#enquiry" size="lg" className="w-full justify-center min-[400px]:w-auto">
              Book a Campus Visit <ArrowRight />
            </ButtonLink>
            <Link
              href="/about"
              className="group glass-dark inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium text-white transition-[background-color,border-color,transform] duration-300 hover:border-sunrise-300/60 hover:bg-white/15 active:scale-[0.97] min-[400px]:w-auto"
            >
              <span>Discover our story</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Mobile & Tablet: Uncropped 3D Kanyakumari School showcase frame */}
        <div className="rise rise-2 relative mt-8 lg:hidden">
          <div className="animate-float-a relative overflow-hidden rounded-[22px] border border-white/25 bg-ocean-950 shadow-[0_32px_64px_-22px_rgba(3,10,30,0.9),0_0_40px_-10px_rgba(255,202,58,0.28)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${basePath}/photos/kanyakumari-school-hero.jpg`}
              alt="Kanyakumari Public School campus at dawn with students walking toward the veranda, overlooking Vivekananda Rock Memorial and Thiruvalluvar Statue"
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-transparent to-transparent" />
            <div className="glass-obsidian absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-white">
              <div className="flex items-center gap-2">
                <Sparkles aria-hidden className="size-3.5 shrink-0 text-sunrise-300" />
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
                  ICSE · ISC Campus · Est. 1980
                </span>
              </div>
              <span className="text-[11px] text-sunrise-200">Kanyakumari</span>
            </div>
          </div>
        </div>

        {/* Frosted obsidian glassmorphic facts dock */}
        <dl className="rise rise-3 glass-obsidian mt-8 grid grid-cols-2 rounded-2xl p-2 sm:mt-12 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={`group rounded-xl px-4 py-3.5 transition-colors duration-300 hover:bg-white/[0.06] sm:px-6 ${
                i > 0 ? "lg:border-l lg:border-white/15" : ""
              } ${i % 2 === 1 ? "border-l border-white/15 lg:border-l" : ""}`}
            >
              <dt className="text-[10.5px] font-semibold tracking-[0.2em] text-sunrise-200/85 uppercase transition-colors group-hover:text-sunrise-200">
                {f.k}
              </dt>
              <dd className="mt-1.5 font-heading text-base font-medium text-white sm:text-xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#intro"
        aria-label="Scroll to the next section"
        className="animate-scroll-bob glass-dark absolute right-6 bottom-8 hidden size-11 place-items-center rounded-full text-white/80 transition hover:border-sunrise-300 hover:text-white lg:grid"
      >
        <ChevronDown className="size-4" />
      </a>
    </section>
  );
}
