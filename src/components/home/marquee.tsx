"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const items = ["ICSE", "ISC", "Smart classes", "Science labs", "Library", "Sports", "Arts", "Transport"];

/**
 * Kinetic typography band: two rows of serif headlines gliding in opposite
 * directions, gently nudged by scroll position, with an accessible pause/play control.
 */
export function Marquee() {
  const [paused, setPaused] = React.useState(false);
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const driftLeft = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const driftRight = useTransform(scrollYProgress, [0, 1], [-60, 40]);

  const row = (outline: boolean) => (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 sm:gap-12">
          <span
            className={
              outline
                ? "font-heading text-3xl text-transparent italic transition-[color,-webkit-text-stroke] duration-500 [-webkit-text-stroke:1px_rgba(244,205,102,0.72)] hover:text-sunrise-300 sm:text-5xl"
                : "font-heading text-3xl text-white transition-colors duration-300 hover:text-sunrise-200 sm:text-5xl"
            }
          >
            {t}
          </span>
          <span aria-hidden className="size-2 rotate-45 bg-sunrise-400 shadow-[0_0_12px_rgba(235,184,67,0.65)]" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={ref}
      aria-label="What we offer"
      className={cn(
        "relative overflow-hidden border-y border-white/10 bg-ocean-950 py-8 sm:py-11",
        paused && "marquee-paused",
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_100%_at_50%_50%,rgba(36,83,214,0.22),transparent_70%)]" aria-hidden />

      <motion.div style={{ x: driftLeft }}>
        <div className="group flex w-max marquee-track hover:[animation-play-state:paused]">
          {row(false)}
          <div aria-hidden className="flex">{row(false)}</div>
        </div>
      </motion.div>

      <motion.div style={{ x: driftRight }} aria-hidden className="mt-4 sm:mt-6">
        <div className="flex w-max marquee-track-rev hover:[animation-play-state:paused]">
          {row(true)}
          {row(true)}
        </div>
      </motion.div>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ocean-950 to-transparent sm:w-32" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ocean-950 to-transparent sm:w-32" />

      {/* WCAG 2.2.2 Pause/Play control for moving content; label toggles without aria-pressed */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play scrolling highlights" : "Pause scrolling highlights"}
        className="glass-dark absolute right-4 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wider text-white/85 uppercase transition hover:border-sunrise-300/60 hover:text-white active:scale-[0.96] sm:right-6"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        <span>{paused ? "Play" : "Pause"}</span>
      </button>
    </section>
  );
}
