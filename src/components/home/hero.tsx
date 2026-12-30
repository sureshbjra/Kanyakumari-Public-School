import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { school } from "@/data/school";
import { ButtonLink } from "../ui/button";
import { Photo } from "../ui/photo";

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
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo name="kanyakumari-sunrise" priority sizes="100vw" className="hero-zoom size-full object-[60%_55%]" />
      </div>
      {/* Dark overlays keep the white text readable over the photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950/95 via-ocean-950/70 to-ocean-950/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-950 via-ocean-950/30 to-ocean-950/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/35 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-bl from-royal-500/25 via-transparent to-transparent" />

      <div className="container-x relative flex flex-1 flex-col justify-end pt-28 pb-24 text-shadow-hero sm:pt-36 sm:pb-14">
        <p className="eyebrow rise text-sunrise-300">
          <span className="hidden sm:inline">Kanyakumari Public School · </span>Admissions {school.admissionsYear}
        </p>

        <h1 className="rise rise-1 mt-5 max-w-4xl text-[2.6rem] leading-[1.05] font-normal tracking-[-0.02em] text-white min-[400px]:text-[3rem] sm:mt-6 sm:text-7xl lg:text-[6.25rem]">
          Rooted in <em className="font-normal italic">excellence,</em>
          <br />
          since <em className="font-normal italic">1980.</em>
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

        <dl className="rise rise-3 mt-10 grid grid-cols-2 border-t border-white/20 pt-4 sm:mt-20 sm:pt-6 lg:grid-cols-4">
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
