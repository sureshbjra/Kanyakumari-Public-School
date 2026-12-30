import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { school } from "@/data/school";
import { ButtonLink } from "../ui/button";
import { Photo } from "../ui/photo";
import { HeroSceneLazy } from "./hero-scene-lazy";

/** Words of the headline rise one by one; a gold line draws under "excellence". */
const words: { t: string; em?: boolean; line?: boolean; br?: boolean }[] = [
  { t: "Rooted" }, { t: "in" }, { t: "excellence,", em: true, line: true, br: true }, { t: "since" }, { t: "1980.", em: true },
];

const facts = [
  { k: "Established", v: "1980" },
  { k: "Curriculum", v: "ICSE & ISC" },
  { k: "Classes", v: "Nursery to Grade 12" },
  { k: "Campus", v: "Kottaram, Kanyakumari" },
];

/**
 * Full-bleed hero. Rendered on the server with CSS-only motion (transform
 * only), so the headline and photo paint straight away and scrolling stays smooth.
 */
export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ocean-950 text-white">
      <div aria-hidden className="parallax-hero absolute inset-x-0 -top-[16%] bottom-0 -z-10">
        <Photo name="kanyakumari-sunrise" priority sizes="100vw" className="hero-zoom size-full object-[60%_55%]" />
      </div>
      {/* Dark overlays keep the white text readable over the photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950/95 via-ocean-950/70 to-ocean-950/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-950 via-ocean-950/30 to-ocean-950/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/35 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-bl from-royal-500/25 via-transparent to-transparent" />

      <div className="container-x relative flex flex-1 flex-col justify-end pt-28 pb-24 sm:pt-36 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="text-shadow-hero lg:col-span-7">
        <p className="eyebrow rise text-sunrise-300">
          <span className="hidden sm:inline">Kanyakumari Public School · </span>Admissions {school.admissionsYear}
        </p>

        <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.08] font-normal tracking-[-0.02em] text-white min-[400px]:text-[3rem] sm:mt-6 sm:text-7xl lg:text-[5.4rem] xl:text-[6rem]">
          {words.map((w, i) => (
            <React.Fragment key={w.t}>
              <span className="kinetic-word">
                <span style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                  {w.em ? (
                    <em className={`font-normal italic ${w.line ? "draw-line" : ""}`} style={{ animationDelay: `${0.9 + i * 0.12}s` }}>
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

        <p className="rise rise-2 mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:mt-7 sm:text-xl">
          An English-medium ICSE and ISC school for boys and girls, from Nursery to Grade 12. Trusted by Kanyakumari&apos;s
          families for more than four decades.
        </p>

        <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9">
          <ButtonLink href="/admissions#enquiry" size="lg" className="w-full justify-center min-[400px]:w-auto">
            Book a Campus Visit <ArrowRight />
          </ButtonLink>
          <Link
            href="/about"
            className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white transition-colors"
          >
            <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-sunrise-300">Discover our story</span>
          </Link>
        </div>

        </div>
        <div className="rise rise-2 hidden lg:col-span-5 lg:block lg:pl-6 xl:pl-10">
          <HeroSceneLazy />
        </div>
        </div>

        <dl className="rise rise-3 mt-10 grid grid-cols-2 border-t border-white/20 pt-4 sm:mt-14 sm:rounded-2xl sm:border sm:border-white/15 sm:bg-ocean-950/45 sm:px-4 sm:pt-2 sm:pb-2 sm:shadow-[0_30px_60px_-30px_rgba(3,10,30,0.8)] md:backdrop-blur-md lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.k} className={`py-3 pr-4 ${i > 0 ? "lg:border-l lg:border-white/20 lg:pl-6" : ""} ${i % 2 === 1 ? "border-l border-white/20 pl-4 lg:pl-6" : ""}`}>
              <dt className="text-[10.5px] font-medium tracking-[0.2em] text-white/70 uppercase">{f.k}</dt>
              <dd className="mt-1.5 font-heading text-base text-white sm:text-xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#intro"
        aria-label="Scroll to the next section"
        className="absolute right-6 bottom-8 hidden size-11 place-items-center rounded-full border border-white/25 text-white/70 transition hover:border-white hover:text-white lg:grid"
      >
        <ChevronDown className="size-4" />
      </a>
    </section>
  );
}
