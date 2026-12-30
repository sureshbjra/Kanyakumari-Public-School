"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { school } from "@/data/school";
import { ButtonLink } from "../ui/button";
import { Photo } from "../ui/photo";

const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  { k: "Established", v: "1980" },
  { k: "Curriculum", v: "ICSE & ISC" },
  { k: "Classes", v: "Nursery to Grade 12" },
  { k: "Campus", v: "Kottaram, Kanyakumari" },
];

/**
 * Full-bleed cinematic hero. Depth comes from parallax: the photo moves slower
 * than the text as the page scrolls, and settles with a slow zoom on load.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 900], [0, 180]);
  const photoScale = useTransform(scrollY, [0, 900], [1, 1.08]);
  const textY = useTransform(scrollY, [0, 700], [0, -60]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const line1 = ["Rooted", "in", "excellence,"];
  const line2 = ["since", "1980."];

  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ocean-950 text-white">
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: photoY, scale: photoScale }}
        className="absolute inset-0 -z-10"
      >
        <motion.div
          className="size-full"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          <Photo
            name="kanyakumari-sunrise"
            priority
            sizes="100vw"
            className="size-full object-[50%_55%]"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950/90 via-ocean-950/55 to-ocean-950/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-950 via-ocean-950/20 to-ocean-950/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-bl from-royal-500/30 via-transparent to-transparent" />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="container-x relative flex flex-1 flex-col justify-end pt-36 pb-10 sm:pb-14"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease }}
          className="eyebrow text-sunrise-300"
        >
          Kanyakumari Public School · Admissions {school.admissionsYear}
        </motion.p>

        <h1
          className="mt-6 max-w-4xl text-[3rem] leading-[1.02] font-normal tracking-[-0.025em] text-white sm:text-7xl lg:text-[6.25rem]"
          aria-label="Rooted in excellence, since 1980."
        >
          {[line1, line2].map((line, li) => (
            <span key={li} aria-hidden className="block">
              {line.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span
                    className={`mr-[0.2em] inline-block ${w.startsWith("excellence") || w.startsWith("1980") ? "text-sunrise-300 italic" : ""}`}
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.45 + (li * 3 + i) * 0.08, duration: 1.1, ease }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1, ease }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          An English-medium ICSE and ISC school for boys and girls, from Nursery to Grade 12. Trusted by Kanyakumari&apos;s
          families for more than four decades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 1, ease }}
          className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
        >
          <ButtonLink href="/admissions#enquiry" size="lg">
            Book a Campus Visit <ArrowRight />
          </ButtonLink>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition-colors hover:text-white"
          >
            <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-sunrise-300">Discover our story</span>
          </Link>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.2, ease }}
          className="mt-14 grid grid-cols-2 border-t border-white/15 pt-6 sm:mt-20 lg:grid-cols-4"
        >
          {facts.map((f, i) => (
            <div key={f.k} className={`py-3 pr-4 ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-6" : ""} ${i % 2 === 1 ? "border-l border-white/15 pl-4 lg:pl-6" : ""}`}>
              <dt className="text-[10.5px] font-medium tracking-[0.2em] text-white/50 uppercase">{f.k}</dt>
              <dd className="mt-1.5 font-heading text-lg text-white sm:text-xl">{f.v}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#intro"
        aria-label="Scroll to the next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute right-6 bottom-8 hidden size-11 place-items-center rounded-full border border-white/25 text-white/70 transition hover:border-white hover:text-white lg:grid"
      >
        <ChevronDown className="size-4" />
      </motion.a>
    </section>
  );
}
