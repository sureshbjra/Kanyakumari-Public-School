"use client";

import { motion } from "framer-motion";
import {
  Award, BookOpen, Bus, FlaskConical, GraduationCap, Library, Palette, ShieldCheck, Sparkles, Trophy,
} from "lucide-react";
import { whyChoose, type BentoIcon } from "@/data/school";
import { SectionHeading } from "../ui/section-heading";
import { SpotlightCard } from "../ui/spotlight-card";
import { fadeUp, stagger } from "../ui/reveal";
import { cn } from "@/lib/utils";
import { Photo } from "../ui/photo";

const icons: Record<BentoIcon, React.ElementType> = {
  trust: Award,
  curriculum: BookOpen,
  teachers: GraduationCap,
  labs: FlaskConical,
  library: Library,
  sports: Trophy,
  culture: Palette,
  transport: Bus,
  safe: ShieldCheck,
};

const span = { lg: "sm:col-span-2 md:row-span-2", md: "md:col-span-2", sm: "" };

export function Bento() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      {/* Subtle atmospheric glow behind the bento grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,184,67,0.08),rgba(36,83,214,0.05)_50%,transparent_75%)] blur-3xl"
      />

      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            center={false}
            eyebrow="Why families choose us"
            title={<>An education that is <span className="text-gradient-sun">personal</span>, and proven</>}
          />
          <p className="max-w-md text-[17px] leading-relaxed text-slate-600 lg:justify-self-end">
            Strong academics, teachers who know every child, and a campus with room to play, perform and explore.
          </p>
        </div>

        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid auto-rows-[minmax(190px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4"
        >
          {whyChoose.map((item, i) => {
            const Icon = icons[item.icon];
            const big = item.size === "lg";
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className={cn(span[item.size], "flex")}
              >
                <SpotlightCard
                  maxTilt={big ? 2.5 : 4}
                  glowRgb={big ? "255, 214, 120" : "217, 161, 43"}
                  className={cn(
                    "group flex w-full flex-col overflow-hidden rounded-2xl p-7",
                    big
                      ? "grain surface-royal justify-between border border-white/15 text-white shadow-[0_28px_64px_-28px_rgba(10,24,56,0.75)]"
                      : "glass-panel border-ocean-100/80 hover:z-10 hover:border-sunrise-300/70 hover:shadow-[0_28px_60px_-24px_rgba(16,38,94,0.38)]",
                  )}
                >
                  {big && (
                    <>
                      <Photo
                        name="students-waving"
                        alt=""
                        sizes="(max-width:768px) 100vw, 50vw"
                        className="absolute inset-0 size-full opacity-55 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-[#10265e]/62 to-royal-500/12" />
                    </>
                  )}

                  {/* Top row: icon + subtle index */}
                  <div className="relative z-20 flex items-start justify-between gap-4">
                    {big ? (
                      <span className="glass-gold inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase">
                        <Sparkles aria-hidden className="size-3.5" />
                        Est. 1980 · CISCE
                      </span>
                    ) : (
                      <span className="grid size-12 place-items-center rounded-2xl bg-sunrise-50 text-sunrise-600 ring-1 ring-sunrise-200 transition-[background-color,color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-sunrise-400 group-hover:text-ocean-950 group-hover:shadow-[0_10px_24px_-6px_rgba(235,184,67,0.85)]">
                        <Icon aria-hidden strokeWidth={1.6} className="size-5" />
                      </span>
                    )}
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.2em]",
                        big ? "text-white/55" : "text-ocean-900/35 transition-colors group-hover:text-sunrise-600",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Body */}
                  <div className={cn("relative z-20", big ? "mt-16" : "mt-7")}>
                    {big && <Icon aria-hidden strokeWidth={1.4} className="mb-4 size-7 text-sunrise-300" />}
                    <h3 className={cn("font-normal", big ? "max-w-sm text-3xl text-white sm:text-[2.45rem] sm:leading-tight" : "text-xl text-ocean-950")}>
                      {item.title}
                    </h3>
                    <p className={cn("mt-2.5 leading-relaxed", big ? "max-w-sm text-[17px] text-white/80" : "text-[15px] text-slate-600")}>
                      {item.text}
                    </p>
                  </div>

                  {!big && (
                    <span
                      aria-hidden
                      className="absolute inset-x-7 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-sunrise-500 via-sunrise-300 to-sunrise-500 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
