"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck, PlayCircle, Sparkles } from "lucide-react";
import { school } from "@/data/school";
import { ButtonLink } from "../ui/button";
import { HeroScene } from "./hero-scene";
import { Marquee } from "./marquee";

const words = school.tagline.split(" "); // "Rooted in Excellence Since 1980"
const highlight = new Set(["Excellence", "1980"]);

export function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, 80]);
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-ocean-50 via-white to-white pt-28 sm:pt-32 lg:min-h-[100svh]"
    >
      {/* soft blobs behind the glass */}
      <div className="blob -top-24 -left-24 size-[28rem] bg-ocean-200/70" />
      <div className="blob top-40 right-[-8rem] size-[30rem] bg-sunrise-200/70" />
      <div className="blob bottom-0 left-1/3 size-80 bg-gold-400/20" />

      <div className="container-x relative grid items-center gap-12 pb-10 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <motion.p
            lang="ta"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-tamil inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-ocean-800 shadow-sm ring-1 ring-ocean-100"
          >
            <Sparkles className="size-4 text-sunrise-500" />
            {school.tamilWelcome}
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold sm:text-6xl lg:text-[4.4rem]" aria-label={school.tagline}>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  aria-hidden
                  className={`mr-[0.22em] inline-block ${highlight.has(w) ? "text-gradient-sun" : ""}`}
                  initial={{ y: "110%", rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl"
          >
            {school.subline}. A caring, co-educational English-medium school in Kottaram, trusted by families since{" "}
            {school.founded}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/admissions#enquiry" size="lg" glow className="animate-[pulse-glow_2.6s_ease-in-out_infinite]">
              Enquire Now <ArrowRight />
            </ButtonLink>
            <ButtonLink href="/about" size="lg" variant="glass">
              <PlayCircle /> Discover our story
            </ButtonLink>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1 } } }}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {[
              { k: "Since", v: "1980" },
              { k: "Board", v: "ICSE · ISC" },
              { k: "Classes", v: "Nursery–12" },
            ].map((s) => (
              <motion.div
                key={s.k}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                className="rounded-2xl bg-white/70 p-3 text-center shadow-sm ring-1 ring-ocean-100 backdrop-blur"
              >
                <dt className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">{s.k}</dt>
                <dd className="mt-0.5 font-heading text-sm font-bold text-ocean-900 sm:text-base">{s.v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="animate-float">
            <HeroScene scrollY={scrollY} />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.1, type: "spring", stiffness: 140, damping: 16 }}
            className="glass absolute -bottom-6 left-2 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-6"
          >
            <span className="relative grid size-11 place-items-center rounded-xl bg-gradient-to-br from-sunrise-400 to-sunrise-600 text-white">
              <CalendarCheck className="size-5" />
              <span className="absolute -top-1 -right-1 size-3 animate-ping rounded-full bg-emerald-400" />
              <span className="absolute -top-1 -right-1 size-3 rounded-full bg-emerald-500" />
            </span>
            <span>
              <span className="block font-heading text-sm font-bold text-ocean-950">Admissions Open</span>
              <span className="block text-xs text-slate-600">Academic year {school.admissionsYear}</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, type: "spring", stiffness: 140, damping: 16 }}
            className="glass absolute -top-5 right-3 hidden rounded-2xl px-4 py-2.5 sm:block"
          >
            <span className="block font-heading text-2xl font-extrabold text-ocean-900">{school.yearsOfService}+</span>
            <span className="block text-xs text-slate-600">years in Kanyakumari</span>
          </motion.div>
        </motion.div>
      </div>

      <Marquee />
    </section>
  );
}
