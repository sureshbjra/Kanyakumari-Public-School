import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { school } from "@/data/school";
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
 * Full-bleed responsive hero spanning the ENTIRE header background on every
 * screen size — desktop, tablet, and mobile.
 * Showcases the photorealistic Kanyakumari school campus behind crisp kinetic
 * Playfair Display typography and a frosted obsidian glass facts dock.
 */
export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ocean-950 text-white lg:h-[100svh] lg:min-h-[600px] lg:max-h-[920px]">
      {/* Full-bleed photorealistic school campus background on ALL screen sizes */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <HeroSceneLazy />
      </div>

      {/* Desktop directional scrim: keeps left typography crisp, campus & sea wide open */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ocean-950/84 via-ocean-950/38 to-transparent lg:block" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ocean-950/88 via-transparent to-ocean-950/32 lg:block" />

      {/* Mobile & tablet scrim: balanced readability while keeping the full school visible */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-950/92 via-ocean-950/38 to-ocean-950/52 lg:hidden" />

      <div className="container-x relative flex flex-1 flex-col justify-end pt-24 pb-28 sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-8">
        <div className="text-shadow-hero max-w-2xl">
          {/* Glassmorphic admissions status badge */}
          <p className="rise glass-gold inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-sans text-[11px] font-semibold tracking-[0.2em] uppercase">
            <span className="relative flex size-2">
              <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-sunrise-300" />
              <span className="relative inline-flex size-2 rounded-full bg-sunrise-400" />
            </span>
            <span className="hidden sm:inline">Kanyakumari Public School · </span>Admissions {school.admissionsYear}
          </p>

          <h1 className="mt-4 text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] text-white min-[400px]:text-[2.65rem] sm:mt-5 sm:text-6xl lg:text-[4.15rem] xl:text-[4.85rem]">
            {words.map((w, i) => (
              <React.Fragment key={w.t}>
                <span className="kinetic-word">
                  <span style={{ animationDelay: `${0.14 + i * 0.11}s` }}>
                    {w.em ? (
                      <em
                        className={`font-extrabold italic ${w.line ? "draw-line" : ""} ${w.shimmer ? "kinetic-shimmer" : ""}`}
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

          <p className="rise rise-2 mt-4 max-w-lg text-[15.5px] leading-relaxed text-white/92 sm:mt-5 sm:text-lg">
            An English-medium ICSE and ISC school for boys and girls, from Nursery to Grade 12. Trusted by Kanyakumari&apos;s
            families for more than four decades.
          </p>

          <div className="rise rise-3 mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7">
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

        {/* Frosted obsidian glassmorphic facts dock */}
        <dl className="rise rise-3 glass-obsidian mt-6 grid grid-cols-2 rounded-2xl p-1.5 sm:mt-8 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={`group rounded-xl px-4 py-2.5 transition-colors duration-300 hover:bg-white/[0.06] sm:px-6 sm:py-3 ${
                i > 0 ? "lg:border-l lg:border-white/15" : ""
              } ${i % 2 === 1 ? "border-l border-white/15 lg:border-l" : ""}`}
            >
              <dt className="text-[10px] font-semibold tracking-[0.2em] text-sunrise-200/85 uppercase transition-colors group-hover:text-sunrise-200">
                {f.k}
              </dt>
              <dd className="mt-1 font-heading text-base font-semibold text-white sm:text-lg">{f.v}</dd>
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
